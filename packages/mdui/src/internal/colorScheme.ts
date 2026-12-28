import { getDocument } from 'ssr-window';
import { $ } from '@mdui/jq/$.js';
import { unique } from '@mdui/jq/functions/unique.js';
import '@mdui/jq/methods/addClass.js';
import '@mdui/jq/methods/get.js';
import '@mdui/jq/methods/removeClass.js';
import { toKebabCase } from '@mdui/jq/shared/helper.js';
import { parseColor } from './colorSource.js';
import {
  Blend,
  Hct,
  MaterialDynamicColors,
  SchemeCmf,
  SchemeContent,
  SchemeExpressive,
  SchemeFidelity,
  SchemeFruitSalad,
  SchemeMonochrome,
  SchemeNeutral,
  SchemeRainbow,
  SchemeTonalSpot,
  SchemeVibrant,
  blueFromArgb,
  greenFromArgb,
  redFromArgb,
} from './mcu/index.js';
import type { DynamicScheme } from './mcu/index.js';
import type { JQ } from '@mdui/jq/shared/core.js';

const variants = {
  'tonal-spot': SchemeTonalSpot,
  expressive: SchemeExpressive,
  vibrant: SchemeVibrant,
  neutral: SchemeNeutral,
  monochrome: SchemeMonochrome,
  fidelity: SchemeFidelity,
  content: SchemeContent,
  rainbow: SchemeRainbow,
  'fruit-salad': SchemeFruitSalad,
  cmf: SchemeCmf,
};

export interface CustomColor {
  name: string;
  value: string;
  /** 是否与种子色协调色相，默认为 true */
  blend?: boolean;
}

export interface ColorSchemeOptions {
  target?: string | HTMLElement | JQ<HTMLElement>;
  customColors?: CustomColor[];
  variant?: keyof typeof variants;
  specVersion?: DynamicScheme['specVersion'];
  platform?: DynamicScheme['platform'];
  contrastLevel?: number;
  secondaryColor?: string;
}

// allColors 不含 surfaceVariant、阴影、遮罩、表面着色和色板关键色。
const colors = new MaterialDynamicColors();
const roles = [
  ...colors.allColors,
  colors.surfaceVariant(),
  colors.shadow(),
  colors.scrim(),
  colors.surfaceTint(),
  colors.primaryPaletteKeyColor(),
  colors.secondaryPaletteKeyColor(),
  colors.tertiaryPaletteKeyColor(),
  colors.neutralPaletteKeyColor(),
  colors.neutralVariantPaletteKeyColor(),
  colors.errorPaletteKeyColor(),
];

const prefix = 'mdui-custom-color-scheme-'; // 类名前缀
let themeIndex = 0;

const rgbFromArgb = (source: number): string => {
  const red = redFromArgb(source);
  const green = greenFromArgb(source);
  const blue = blueFromArgb(source);

  return [red, green, blue].join(', ');
};

/**
 * 移除指定元素上的配色方案
 * @param target
 */
export const remove = (
  target: string | HTMLElement | JQ<HTMLElement>,
): void => {
  const $target = $(target);

  // 找出指定元素上所有的配色方案 CSS class
  let classNames = $target
    .get()
    .map((element) => Array.from(element.classList))
    .flat();
  classNames = unique(classNames).filter((className) =>
    className.startsWith(prefix),
  );

  if (!classNames.length) return;

  // 移除 CSS class
  $target.removeClass(classNames.join(' '));

  // 找出没有被其他元素使用的 CSS class
  const unusedClassNames = classNames.filter(
    (className) => $(`.${className}`).length === 0,
  );

  // 移除对应的 <style> 元素
  for (const id of unusedClassNames) {
    getDocument().getElementById(id)?.remove();
  }
};

/** 由 MCU 决定每个方案和平台实际支持的规范版本。 */
export const setFromSource = (
  source: number,
  {
    target,
    customColors = [],
    variant = 'tonal-spot',
    platform = 'phone',
    specVersion = '2026',
    contrastLevel = 0,
    secondaryColor,
  }: ColorSchemeOptions = {},
): void => {
  if (!Object.prototype.hasOwnProperty.call(variants, variant)) {
    throw new RangeError('Unknown color scheme variant');
  }
  if (
    !['2021', '2025', '2026'].includes(specVersion) ||
    !['phone', 'watch'].includes(platform)
  ) {
    throw new RangeError('Unknown color spec version or platform');
  }
  if (!Number.isFinite(contrastLevel) || Math.abs(contrastLevel) > 1) {
    throw new RangeError('contrastLevel must be between -1 and 1');
  }
  const seeds = [Hct.fromInt(source)];
  if (secondaryColor !== undefined) {
    if (variant !== 'cmf' && !(variant === 'content' && platform === 'watch')) {
      throw new RangeError('secondaryColor requires cmf or watch content');
    }
    seeds.push(Hct.fromInt(parseColor(secondaryColor)));
  }

  const custom = customColors.map(({ name, value, blend = true }) => {
    const key = toKebabCase(name);
    if (!/^[\p{L}\p{N}_-]+$/u.test(key)) {
      throw new TypeError('Invalid custom color name');
    }
    const argb = parseColor(value);
    return {
      key,
      seed: Hct.fromInt(blend ? Blend.harmonize(argb, source) : argb),
    };
  });
  const Scheme = variants[variant];
  const generate = (dark: boolean) => {
    const scheme = new Scheme(
      seeds,
      dark,
      contrastLevel,
      specVersion,
      platform,
    );
    const tokens = new Map<string, number>();
    for (const role of roles) {
      tokens.set(role.name.replace(/_/g, '-'), scheme.getArgb(role));
    }
    tokens.set('surface-tint-color', scheme.surfaceTint);
    for (const { key, seed } of custom) {
      const group = new Scheme(
        seed,
        dark,
        contrastLevel,
        specVersion,
        platform,
      );
      tokens.set(key, group.primary);
      tokens.set(`on-${key}`, group.onPrimary);
      tokens.set(`${key}-container`, group.primaryContainer);
      tokens.set(`on-${key}-container`, group.onPrimaryContainer);
    }
    return tokens;
  };

  const document = getDocument();
  const $target = $(target ?? document.documentElement);
  if (!$target.length) return;

  const light = generate(false);
  const dark = generate(true);
  const className = prefix + `${source}-${themeIndex++}`;
  const declarations: string[] = [];
  const aliases: string[] = [];
  light.forEach((value, key) => {
    const name = `--mdui-color-${key}`;
    declarations.push(
      `${name}-light:${rgbFromArgb(value)};`,
      `${name}-dark:${rgbFromArgb(dark.get(key)!)};`,
    );
    // initial 触发 var() 的回退值，空值隐藏另一组颜色。嵌套主题取最近的模式。
    aliases.push(
      `${name}:var(--mdui-use-light,var(${name}-light)) var(--mdui-use-dark,var(${name}-dark));`,
    );
  });
  const style = document.createElement('style');
  style.id = className;
  style.textContent = `
:root, .mdui-theme-light, .mdui-theme-auto {
  --mdui-use-light: initial;
  --mdui-use-dark: ;
}
.mdui-theme-dark {
  --mdui-use-light: ;
  --mdui-use-dark: initial;
}
@media (prefers-color-scheme: dark) {
  .mdui-theme-auto {
    --mdui-use-light: ;
    --mdui-use-dark: initial;
  }
}
.${className} {
  ${declarations.join('')}
  color: rgb(var(--mdui-color-on-background));
  background-color: rgb(var(--mdui-color-background));
}
.${className}, .${className} :is(.mdui-theme-light, .mdui-theme-dark, .mdui-theme-auto) {
  ${aliases.join('')}
}`;
  remove($target);
  document.head.appendChild(style);
  $target.addClass(className);
};
