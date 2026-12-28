# 动态配色

mdui 提供了动态配色功能。只需提供一个颜色值，mdui 就能自动生成一套完整的配色方案。此外，mdui 还支持从指定的壁纸中提取主色调，并据此生成配色方案。

## 试用动态配色 {#preview}

点击种子色按钮，在弹出的[颜色选择器](/zh-cn/docs/2/components/color-picker)中选色，或通过「选择图片」在本地取色。用分段按钮切换手机和手表，拖动滑块调整对比度，即可比较浅色和深色效果。再次点击已选的方案或平台会保留当前选择。选择 CMF 或手表的 Content 方案时，可以指定第二个种子色。

<hybrid-color-preview></hybrid-color-preview>

[AndroidX](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/androidMain/kotlin/androidx/compose/material3/DynamicTonalPalette.android.kt) 可以读取系统动态色。网页由传入的种子色生成配色，无法直接读取 Android 壁纸或系统配色。

查看[方案与规范版本](/zh-cn/docs/2/functions/setColorScheme#variants)及[功能来源](#sources)。

一套配色方案实际上是一组 CSS 自定义属性。mdui 组件中的颜色值都引用了这一组 CSS 自定义属性，因此可以一次性更新所有组件的配色方案。完整的 CSS 自定义属性列表请参见 [设计令牌 - 颜色](/zh-cn/docs/2/styles/design-tokens#color)。

## 生成配色方案 {#color-scheme}

你可以使用 [`setColorScheme`](/zh-cn/docs/2/functions/setColorScheme) 函数来生成配色方案。该函数接受一个十六进制颜色值作为参数，生成一套配色方案，并将页面的 `<html>` 元素设置为该配色方案。例如：

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// 根据 #0061a4 生成一套配色方案，并将 <html> 设置为该配色方案
setColorScheme('#0061a4');
```

你还可以在第二个参数中指定 `target` 属性，用于指明在哪个元素上设置配色方案。例如：

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// 根据 #0061a4 生成一套配色方案，并将 .foo 元素设置为该配色方案
setColorScheme('#0061a4', {
  target: document.querySelector('.foo'),
});
```

默认生成的配色方案包含 [设计令牌 - 颜色](/zh-cn/docs/2/styles/design-tokens#color) 中所列出的颜色。你可以在第二个参数中指定 `customColors` 属性，mdui 会根据你给出的自定义颜色名和颜色值生成一组自定义颜色组。例如：

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// 根据 #0061a4 生成一套配色方案，并修改了原有的 error 颜色组的值，并添加了一组新的 music 颜色组
setColorScheme('#0061a4', {
  customColors: [
    {
      name: 'error',
      value: '#69F0AE',
    },
    {
      name: 'music',
      value: '#FFC107',
    },
  ],
});
```

一组自定义颜色组包含四个 CSS 自定义属性：

- `--mdui-color-{name}`
- `--mdui-color-on-{name}`
- `--mdui-color-{name}-container`
- `--mdui-color-on-{name}-container`

其中的 `{name}` 为你传入的 `customColors` 中的 `name` 字段名，即自定义颜色名。

自定义颜色名可以是默认配色方案中的已有颜色名，如 `primary`、`secondary`、`tertiary`、`error` 这些都是默认配色方案中已包含的。如果你指定了这些值作为自定义颜色名，则生成的配色方案中对应的四个 CSS 自定义属性，将用你指定的颜色值来生成。例如上面示例中指定了名为 `error` 的自定义颜色名，因为 `error` 是默认配色方案中已有的颜色名，且其对应的 CSS 自定义属性被 mdui 组件用于表示错误状态，因为现在颜色值被设置为一个绿色的值，所以 mdui 组件中的错误状态也将变为绿色。

自定义颜色名也可以是新增的，例如上面示例中的 `music`，是默认配色方案中不存在的，则生成的配色方案将额外包含四个 CSS 自定义属性。可以在你自己的样式中引用这些 CSS 自定义属性：

```html
<style>
  .music {
    background-color: rgb(var(--mdui-color-music));
    color: rgb(var(--mdui-color-on-music));
  }

  .music-container {
    background-color: rgb(var(--mdui-color-music-container));
    color: rgb(var(--mdui-color-on-music-container));
  }
</style>

<div class="music">Music</div>
<div class="music-container">Music Container</div>
```

你还可以使用 [`removeColorScheme`](/zh-cn/docs/2/functions/removeColorScheme) 函数来移除通过上述方法生成的配色方案。你可以传入参数来指定移除哪个元素上的配色方案，默认情况下，它会移除 `<html>` 上的配色方案。

## 从壁纸中提取颜色 {#from-wallpaper}

mdui 提供了 [`getColorFromImage`](/zh-cn/docs/2/functions/getColorFromImage) 函数，用于从一个给定的 `Image` 实例中提取主色调。该函数返回一个 Promise，resolve 的值即为提取的十六进制颜色值。

你可以使用从该函数获得的颜色值，然后调用上述文档中介绍的 [`setColorScheme`](/zh-cn/docs/2/functions/setColorScheme) 函数来设置配色方案。例如：

```js
import { getColorFromImage } from 'mdui/functions/getColorFromImage.js';
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

const image = new Image();
image.src = 'image1.png';

getColorFromImage(image).then((color) => setColorScheme(color));
```

## 功能来源 {#sources}

直接使用的算法来自 [Google Material Color Utilities](https://github.com/material-foundation/material-color-utilities/tree/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript) ([`e7dd2e6`](https://github.com/material-foundation/material-color-utilities/commit/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1), [Apache-2.0](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/LICENSE))。

| 功能 | 来源与使用方式 |
| --- | --- |
| 方案、明暗模式、对比度和版本回退 | Google MCU · [DynamicScheme](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/dynamic_scheme.ts), [2025](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/color_spec_2025.ts) |
| CMF 双种子色 | Google MCU · [SchemeCmf](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/scheme/scheme_cmf.ts), [2026](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/color_spec_2026.ts) |
| 手表 Content 第二种子色 | Google MCU · [SchemeContent](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/scheme/scheme_content.ts) |
| 颜色角色、固定色和色板关键色 | Google MCU · [MaterialDynamicColors](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/material_dynamic_colors.ts) |
| 自定义颜色的色相协调 | Google MCU · [Blend.harmonize](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/blend/blend.ts) |
| 图片量化与候选色排序 | Google MCU · [QuantizerCelebi](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/quantize/quantizer_celebi.ts), [Score](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/score/score.ts) |
| 颜色角色的命名及使用 | 参考 AndroidX Compose Material 3 · [ColorScheme](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ColorScheme.kt), [DynamicTonalPalette](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/androidMain/kotlin/androidx/compose/material3/DynamicTonalPalette.android.kt) |
| 原有函数签名、作用域和 CSS 变量约定 | 沿用[MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/functions) |
| 多候选色 API、采样上限、嵌套主题切换与交互预览 | hybrid-mdui 自行实现 |
| 体验页控件 | 复用 MDUI 2 的 [选择框](/zh-cn/docs/2/components/select)、[分段按钮](/zh-cn/docs/2/components/segmented-button)、[滑块](/zh-cn/docs/2/components/slider)、[按钮](/zh-cn/docs/2/components/button)和 hybrid-mdui 的[颜色选择器](/zh-cn/docs/2/components/color-picker)。保留当前选项的逻辑由 hybrid-mdui 在体验页实现，文件选择由浏览器提供。 |
