# Dynamic Color

mdui supports dynamic theming. Given a color value, mdui generates a complete color scheme. It can also extract the dominant color from a wallpaper and build a color scheme from it.

## Try dynamic color {#preview}

Use the [color picker](/en/docs/2/components/color-picker) to choose a seed color or select an image to extract colors locally. Switch between phone and watch with the segmented buttons and drag the contrast slider to compare light and dark themes. Selecting the active variant or platform again keeps it selected. CMF and watch Content accept a second seed.

<hybrid-color-preview></hybrid-color-preview>

[AndroidX](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/androidMain/kotlin/androidx/compose/material3/DynamicTonalPalette.android.kt) can access system color resources. Web pages derive colors from the supplied seeds and cannot read the Android wallpaper or system palette directly.

See [variants and versions](/en/docs/2/functions/setColorScheme#variants) and [implementation sources](#sources).

A color scheme in mdui is a set of CSS custom properties. mdui components reference these properties for their color values, enabling you to update the entire color scheme simultaneously. Refer to [Design Tokens - Color](/en/docs/2/styles/design-tokens#color) for a complete list of CSS custom properties.

## Generating a Color Scheme {#color-scheme}

The [`setColorScheme`](/en/docs/2/functions/setColorScheme) function generates a color scheme. It accepts a hexadecimal color value, generates a color scheme based on it, and applies it to the `<html>` element of the page. For example:

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// Generate a color scheme based on #0061a4 and set the <html> element to that color scheme
setColorScheme('#0061a4');
```

You can specify the `target` property in the second parameter to apply the color scheme to a specific element. For example:

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// Generate a color scheme based on #0061a4 and apply it to the .foo element
setColorScheme('#0061a4', {
  target: document.querySelector('.foo'),
});
```

By default, the generated color scheme includes the colors listed in [Design Tokens - Color](/en/docs/2/styles/design-tokens#color). You can include custom color groups by specifying the `customColors` property in the second parameter. Provide your custom color names and values as shown:

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// Generate a color scheme based on #0061a4, modify the value of the existing error color group, and add a new music color group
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

A custom color group includes four CSS custom properties:

- `--mdui-color-{name}`
- `--mdui-color-on-{name}`
- `--mdui-color-{name}-container`
- `--mdui-color-on-{name}-container`

Here, `{name}` is the custom color `name` you provided in the `customColors` field.

Custom color names can be existing color names from the default color scheme, such as `primary`, `secondary`, `tertiary`, and `error` — these are all included in the default color scheme. If you specify these values as custom color names, the corresponding four CSS custom properties in the generated color scheme will use the color values you specified. For example, in the above example, the custom color name `error` is specified, and since `error` is an existing color name in the default color scheme, its corresponding CSS custom properties are used by mdui components to represent error states. Now, because the color value is set to a green color, the error state in mdui components will also become green.

Custom color names can also be new ones, such as `music` in the example above, which does not exist in the default color scheme. In this case, the generated color scheme includes four additional CSS custom properties, which you can reference in your own styles:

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

You can also use the [`removeColorScheme`](/en/docs/2/functions/removeColorScheme) function to remove a color scheme. Specify a parameter to remove the color scheme from a specific element. By default, it removes the color scheme from the `<html>` element.

## Extracting Colors from Wallpaper {#from-wallpaper}

The [`getColorFromImage`](/en/docs/2/functions/getColorFromImage) function extracts the dominant color from an image. It returns a Promise that resolves to the extracted hexadecimal color value.

You can use this color value with the [`setColorScheme`](/en/docs/2/functions/setColorScheme) function to set the color scheme. For example:

```js
import { getColorFromImage } from 'mdui/functions/getColorFromImage.js';
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

const image = new Image();
image.src = 'image1.png';

getColorFromImage(image).then((color) => setColorScheme(color));
```

## Implementation sources {#sources}

Algorithms compiled directly from [Google Material Color Utilities](https://github.com/material-foundation/material-color-utilities/tree/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript) ([`e7dd2e6`](https://github.com/material-foundation/material-color-utilities/commit/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1), [Apache-2.0](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/LICENSE)).

| Feature | Source and use |
| --- | --- |
| Variants, modes, contrast and version selection | Google MCU · [DynamicScheme](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/dynamic_scheme.ts), [2025](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/color_spec_2025.ts) |
| Two-seed CMF | Google MCU · [SchemeCmf](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/scheme/scheme_cmf.ts), [2026](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/color_spec_2026.ts) |
| Second seed on watch Content | Google MCU · [SchemeContent](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/scheme/scheme_content.ts) |
| Color roles, fixed colors and palette keys | Google MCU · [MaterialDynamicColors](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/material_dynamic_colors.ts) |
| Custom color harmonization | Google MCU · [Blend.harmonize](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/blend/blend.ts) |
| Image quantization and ranking | Google MCU · [QuantizerCelebi](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/quantize/quantizer_celebi.ts), [Score](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/score/score.ts) |
| Color role naming and usage | Reference only · AndroidX Compose Material 3 · [ColorScheme](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ColorScheme.kt), [DynamicTonalPalette](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/androidMain/kotlin/androidx/compose/material3/DynamicTonalPalette.android.kt) |
| Existing calls, scope and CSS variable conventions | Retained from [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/functions) |
| Multi-seed API, sampling limit, nested theme switching and live preview | Implemented in hybrid-mdui |
| Preview controls | MDUI 2 [Select](/en/docs/2/components/select), [Segmented buttons](/en/docs/2/components/segmented-button), [Slider](/en/docs/2/components/slider), [Buttons](/en/docs/2/components/button) and the hybrid-mdui [Color Picker](/en/docs/2/components/color-picker). The demo keeps the active selection and uses the browser file picker. |
