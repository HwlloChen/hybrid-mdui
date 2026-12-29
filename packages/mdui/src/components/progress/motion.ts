import { getEasing } from '@mdui/shared/helpers/motion.js';

// 用绝对时间采样，丢帧不会改变周期。所有进度均用 0～1 表示。
export const clamp = (n: number): number => Math.min(1, Math.max(0, n));

const cubic = (t: number, a: number, b: number): number =>
  t * (3 * (1 - t) * ((1 - t) * a + t * b) + t * t);

// 反解三次贝塞尔曲线的横坐标，和 CSS cubic-bezier 使用相同的时间轴。
function easing(x1: number, y1: number, x2: number, y2: number) {
  if (x1 === y1 && x2 === y2) return clamp;
  return (x: number): number => {
    if (x <= 0 || x >= 1) return clamp(x);
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 15; i++) {
      const t = (lo + hi) / 2;
      if (cubic(t, x1, x2) < x) lo = t;
      else hi = t;
    }
    return cubic((lo + hi) / 2, y1, y2);
  };
}

// 仅在连接时解析 MDUI 动效令牌，逐帧绘制时不读取计算样式。
export function progressEasing(
  element: HTMLElement,
  name: Parameters<typeof getEasing>[1],
) {
  const curve = getEasing(element, name).match(/^cubic-bezier\((.+)\)$/);
  const values = curve?.[1].split(',').map(Number);
  return values?.length === 4 && values.every(Number.isFinite)
    ? easing(values[0], values[1], values[2], values[3])
    : clamp;
}

// 线性进度条的时间参数参考 AndroidX Compose Material 3 ProgressIndicator.kt。
export function linearSegments(
  time: number,
  accelerate: (t: number) => number,
): [number, number][] {
  const t = time % 1750;
  // 两段分别移动 850ms 和 1000ms，按空间从左到右排列。
  return [
    [accelerate((t - 900) / 850), accelerate((t - 650) / 850)],
    [accelerate((t - 250) / 1000), accelerate(t / 1000)],
  ];
}

// 对应 MDUI 2 circular-progress/style.less 的外圈、内层和左右半圆关键帧。
// 外圈的旋转与内层的伸缩独立计时，不能在内层重复时重置外圈。
export function circularMotion(
  time: number,
  standard: (t: number) => number,
  linear: (t: number) => number,
) {
  const rotation = 360 * linear((time % 1568) / 1568);
  const phase = ((time % 5332) / 1333) * 2;
  const step = Math.floor(phase);
  const eased = standard(phase - step);

  // 每半周期内层前进 135°，半弧在 5° 和 140° 之间交替伸缩。
  // 两者使用相同的缓动，叠加后弧头先向前延伸，随后弧尾追上。
  const center = 135 * (step + eased);
  const halfArc = 5 + 135 * (step % 2 === 0 ? eased : 1 - eased);
  return {
    rotation,
    start: (center - halfArc) / 360,
    end: (center + halfArc) / 360,
  };
}
