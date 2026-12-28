import { argbFromHex } from './mcu/utils/string_utils.js';

// MCU 的 8 位输入格式是 AARRGGBB，生成配色时忽略透明度。
export const parseColor = (hex: string): number => {
  if (
    typeof hex !== 'string' ||
    !/^#?(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(hex)
  ) {
    throw new TypeError('Expected a hexadecimal color');
  }
  return argbFromHex(hex);
};
