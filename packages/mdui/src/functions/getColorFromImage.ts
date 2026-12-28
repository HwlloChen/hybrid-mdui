import { $ } from '@mdui/jq/$.js';
import { parseColor } from '../internal/colorSource.js';
import {
  QuantizerCelebi,
  Score,
  argbFromRgb,
  hexFromArgb,
} from '../internal/mcu/index.js';
import type { JQ } from '@mdui/jq/shared/core.js';

type ImageSource = string | HTMLImageElement | JQ<HTMLImageElement>;

export interface ImageColorOptions {
  /** 最多返回的候选色数量 */
  desired: number;
  /** 等比缩小图片时保留的最大像素数，默认不缩小 */
  maxPixels?: number;
  /** 是否过滤低彩度和占比过小的颜色 */
  filter?: boolean;
  /** 无合适颜色时的回退色 */
  fallbackColor?: string;
}

/** 提取最适合生成动态配色的十六进制种子色。 */
export function getColorFromImage(image: ImageSource): Promise<string>;
/** 使用 MCU 的 Celebi 量化和 Score 排序，返回最多 desired 个候选种子色。 */
export function getColorFromImage(
  image: ImageSource,
  options: ImageColorOptions,
): Promise<string[]>;
export async function getColorFromImage(
  image: ImageSource,
  options?: ImageColorOptions,
): Promise<string | string[]> {
  const {
    desired = 4,
    filter = true,
    maxPixels,
    fallbackColor = '#4285f4',
  } = options ?? {};
  if (!Number.isInteger(desired) || desired < 1) {
    throw new RangeError('desired must be a positive integer');
  }
  if (
    maxPixels !== undefined &&
    (!Number.isSafeInteger(maxPixels) || maxPixels < 1)
  ) {
    throw new RangeError('maxPixels must be a positive integer');
  }
  const fallbackColorARGB = parseColor(fallbackColor);
  const element = $(image)[0] as HTMLImageElement;
  if (!element || element.tagName !== 'IMG') {
    throw new TypeError('Expected an image element');
  }

  // 不覆盖调用方的 onload、onerror。按原图像素读取，保留 data-area 裁剪支持。
  await element.decode();
  const area = element.dataset.area;
  const [x, y, width, height] =
    area && /^\d+(\s*,\s*\d+){3}$/.test(area)
      ? area.split(',').map(Number)
      : [0, 0, element.naturalWidth, element.naturalHeight];
  const w = Math.min(width, element.naturalWidth - x);
  const h = Math.min(height, element.naturalHeight - y);
  if (w <= 0 || h <= 0) {
    throw new RangeError('Image area must intersect the image');
  }
  // 极窄的图像至少占一行或一列，也要遵守采样上限。
  const scale = maxPixels
    ? Math.min(1, Math.sqrt(maxPixels / (w * h)), maxPixels / Math.max(w, h))
    : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(w * scale));
  canvas.height = Math.max(1, Math.floor(h * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not get canvas context');
  context.drawImage(element, x, y, w, h, 0, 0, canvas.width, canvas.height);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const pixels: number[] = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] === 255) {
      pixels.push(argbFromRgb(data[i], data[i + 1], data[i + 2]));
    }
  }

  const population = pixels.length
    ? QuantizerCelebi.quantize(pixels, 128)
    : new Map<number, number>();
  const ranked = Score.score(population, {
    desired,
    filter,
    fallbackColorARGB,
  }).map(hexFromArgb);
  return options ? ranked : ranked[0];
}
