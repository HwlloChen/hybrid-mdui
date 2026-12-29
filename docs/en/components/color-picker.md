# Color Picker Component

Use the color picker to choose an opaque sRGB color. Click the button to open a panel next to it. Drag across the color area, adjust the hue, or enter a hex value.

## Usage {#usage}

Import the component:

```js
import 'mdui/components/color-picker.js';
```

Import the TypeScript type:

```ts
import type { ColorPicker } from 'mdui/components/color-picker.js';
```

The icon changes color as you select a color. You can also try the picker in the [dynamic color demo](/en/docs/2/styles/dynamic-color#preview).

```html,example
<mdui-color-picker label="Icon color" value="#6750a4"></mdui-color-picker>
<mdui-icon name="favorite" style="color: #6750a4"></mdui-icon>

<script>
  const picker = document.querySelector('mdui-color-picker');
  const icon = document.querySelector('mdui-icon');
  picker.addEventListener('input', () => {
    icon.style.color = picker.value;
  });
</script>
```

## Selecting a color {#controls}

Drag right to increase saturation or up to increase brightness. Use the rainbow slider to adjust hue. The HEX field accepts six hexadecimal digits with an optional leading `#`. Incomplete or invalid entries revert to the last valid color when the field loses focus.

Click the button on the right of the HEX field to copy the current valid `#rrggbb` value. A check mark briefly confirms success. The panel stays open. If the browser blocks clipboard access, the picker selects the value for manual copying.

Press Tab to move between controls. In the color area, use the left and right arrows to adjust saturation and the up and down arrows to adjust brightness. Each press moves one percentage point, or ten with Shift held down. Press Enter or Space on the copy button to copy the color. To close the panel and keep the current color, press Enter in the field, press Escape, or click outside the panel.

## Properties {#properties}

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `#000000` | The current color, returned as lowercase `#rrggbb`. Alpha is unsupported. |
| `label` | `string` | `''` | Text before the color value on the button. |
| `open` | `boolean` | `false` | Whether the panel is open. |
| `disabled` | `boolean` | `false` | Disables the picker and closes the panel. |

## Events {#events}

- `input` fires whenever the user changes the color. Read the new color from the picker's `value`.
- `change` fires once when the panel closes if the final color differs from the color when the panel opened.

## CSS Parts {#css-parts}

Use `::part()` to style the button (`trigger`), panel (`panel`), color area (`plane`), hue slider (`hue`), HEX field (`hex`), and copy button (`copy-button`).

The hybrid-mdui uses `--panel-width`, `--plane-height`, and `--shape-corner` for panel width, color area height, and panel corners. The color area defaults to 9.375rem (150px) in standalone pages and iframes.

## Implementation sources {#sources}

The picker uses the [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components) [Dropdown](/en/docs/2/components/dropdown) to position the panel, along with [Button](/en/docs/2/components/button), [Slider](/en/docs/2/components/slider), and [Text Field](/en/docs/2/components/text-field). hybrid-mdui implements HSV and sRGB conversion, the two-dimensional color area, keyboard controls, and color events.

The copy action uses the MDUI 2 text field’s `end-icon` slot and [Icon Button](/en/docs/2/components/button-icon). The shared icon generator uses [Material Design Icons SVG 0.14.15](https://www.npmjs.com/package/@material-design-icons/svg/v/0.14.15). hybrid-mdui uses the browser’s [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText) and calls the field’s `select()` method if the write fails.
