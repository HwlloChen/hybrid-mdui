import { setFromSource } from '../internal/colorScheme.js';
import { parseColor } from '../internal/colorSource.js';
import type { ColorSchemeOptions } from '../internal/colorScheme.js';

export type {
  ColorSchemeOptions,
  CustomColor,
} from '../internal/colorScheme.js';

/**
 * 在指定元素上设置 Material Design 3 动态配色方案。
 * @param hex 十六进制种子色，如 #f82506
 * @param options 配色选项
 * @param options.target CSS 选择器、DOM 元素或 JQ 对象。默认为文档根元素
 * @param options.variant 配色方案，默认为 tonal-spot
 * @param options.specVersion 请求的颜色规范版本，默认使用该方案支持的最新规范
 * @param options.platform 目标平台，默认为 phone
 * @param options.contrastLevel 对比度，范围为 -1 到 1，默认为 0
 * @param options.secondaryColor CMF 或手表 Content 方案的第二个种子色
 * @param options.customColors 自定义颜色数组
 */
export const setColorScheme = (
  hex: string,
  options?: ColorSchemeOptions,
): void => {
  setFromSource(parseColor(hex), options);
};
