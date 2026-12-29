// 参考 AndroidX MaterialShapes 的轮廓特征，以极坐标函数近似七个形状。
// 各形状沿同一组射线取样，形变时相同角度的点一一对应，避免路径扭转。
const turn = 2 * Math.PI;
const samples = 180;
const rays = Array.from({ length: samples }, (_, i) => {
  const angle = (i * turn) / samples;
  return { angle, x: Math.cos(angle), y: Math.sin(angle) };
});

function polygon(angle: number, sides: number): number {
  const half = Math.PI / sides;
  const a = ((angle + turn + Math.PI / 2) % (2 * half)) - half;
  return Math.cos(half) / Math.cos(a);
}

function pill(angle: number): number {
  const x = Math.abs(Math.cos(angle));
  const y = Math.abs(Math.sin(angle));
  return 0.62 * x < 0.38 * y
    ? 0.62 / y
    : 0.38 * x + Math.sqrt(0.62 ** 2 - (0.38 * y) ** 2);
}

const profiles = [
  (a: number) =>
    0.83 + (0.17 * Math.asin(0.96 * Math.cos(10 * a))) / Math.asin(0.96),
  (a: number) => 0.93 + 0.07 * Math.cos(9 * (a + Math.PI / 2)),
  (a: number) => polygon(a, 5),
  (a: number) => pill(a + Math.PI / 4),
  (a: number) => 0.9 + 0.1 * Math.cos(8 * a),
  (a: number) => 0.84 - 0.16 * Math.cos(4 * a),
  (a: number) =>
    1 / Math.hypot(Math.cos(a + Math.PI / 4), Math.sin(a + Math.PI / 4) / 0.64),
];

// 圆角与归一化只在初始化时计算一次。
const shapes = profiles.map((profile, index) => {
  const radii = rays.map(({ angle }) => profile(angle));
  const span = index === 2 ? 6 : 1;
  const rounded = radii.map((_, i) => {
    let sum = 0;
    for (let j = -span; j <= span; j++)
      sum += radii[(i + j + samples) % samples];
    return sum / (2 * span + 1);
  });
  const max = Math.max(...rounded);
  return rounded.map((r) => r / max);
});

// 阻尼比 0.6、刚度 200 的单位质量弹簧。在接近目标后平滑收敛到下一段的起点。
function spring(ms: number): number {
  const t = (ms * Math.sqrt(200)) / 1000;
  const decay = Math.exp(-0.6 * t) * Math.min(1, (650 - ms) / 100);
  return 1 - decay * (Math.cos(0.8 * t) + 0.75 * Math.sin(0.8 * t));
}

export function loadingShape(time: number, progress?: number) {
  const loop = progress === undefined;
  const step = Math.floor(time / 650);
  const fraction = progress ?? spring(time % 650);
  const from = shapes[step % shapes.length];
  const to = shapes[loop ? (step + 1) % shapes.length : 0];
  const rotation = loop
    ? (360 * (time % 4666)) / 4666 + 90 * ((step % 4) + 1 + fraction)
    : -180 * fraction;
  let d = '';
  for (let i = 0; i < samples; i++) {
    const radius =
      19 * ((loop ? from[i] : 1) * (1 - fraction) + to[i] * fraction);
    const { x, y } = rays[i];
    d += `${i ? 'L' : 'M'}${(radius * x).toFixed(3)} ${(radius * y).toFixed(3)}`;
  }
  return { d: d + 'Z', rotation };
}
