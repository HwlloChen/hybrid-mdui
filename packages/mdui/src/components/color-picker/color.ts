// sRGB 与 HSV 互转。色相用角度，饱和度和明度用 0 到 1 的比例。
export interface Hsv {
  hue: number;
  saturation: number;
  brightness: number;
}

export const fromHex = (hex: string, previous: Hsv): Hsv => {
  const [red, green, blue] = [1, 3, 5].map(
    (i) => parseInt(hex.slice(i, i + 2), 16) / 255,
  );
  const max = Math.max(red, green, blue);
  const delta = max - Math.min(red, green, blue);
  // 灰色不确定色相，黑色不确定饱和度。保留上一次的位置，便于继续拖动。
  let hue = previous.hue;
  if (delta) {
    const sector =
      max === red
        ? (green - blue) / delta
        : max === green
          ? (blue - red) / delta + 2
          : (red - green) / delta + 4;
    hue = (sector * 60 + 360) % 360;
  }
  return {
    hue,
    saturation: max ? delta / max : previous.saturation,
    brightness: max,
  };
};

export const toHex = ({ hue, saturation, brightness }: Hsv): string => {
  const channel = (offset: number): string => {
    const k = (offset + hue / 60) % 6;
    const scale = Math.max(0, Math.min(k, 4 - k, 1));
    return Math.round(255 * brightness * (1 - saturation * scale))
      .toString(16)
      .padStart(2, '0');
  };
  return '#' + channel(5) + channel(3) + channel(1);
};
