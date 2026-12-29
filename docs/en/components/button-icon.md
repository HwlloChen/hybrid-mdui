# Icon Button Component

Icon buttons are used to perform small actions with a single click.

## Usage {#usage}

Import the component:

```js
import 'mdui/components/button-icon.js';
```

Import the TypeScript type:

```ts
import type { ButtonIcon } from 'mdui/components/button-icon.js';
```

Example:

```html,example,playgroundId=203
<mdui-button-icon icon="search"></mdui-button-icon>
```

## Examples {#examples}

### Icon {#example-icon}

Use the `icon` attribute to specify the Material Icon name. Alternatively, you can use the default slot to specify the icon element.

```html,example,expandable,playgroundId=204
<mdui-button-icon icon="search"></mdui-button-icon>
<mdui-button-icon>
  <mdui-icon name="search"></mdui-icon>
</mdui-button-icon>
```

### Variant {#example-variant}

The `variant` attribute determines the appearance of the icon button.

```html,example,expandable,playgroundId=205
<mdui-button-icon variant="standard" icon="search"></mdui-button-icon>
<mdui-button-icon variant="filled" icon="search"></mdui-button-icon>
<mdui-button-icon variant="tonal" icon="search"></mdui-button-icon>
<mdui-button-icon variant="outlined" icon="search"></mdui-button-icon>
```

### Size and shape {#size-shape}

Set `size` to `extra-small`, `small` (default), `medium`, `large` or `extra-large` for heights of 32, 40, 56, 96 and 136. Choose `shape="round"` (default) or `shape="square"`. Corners tighten on press and switch shape on selection.

Use `width="narrow"`, `default` or `wide` to vary width independently. Provide an accessible name with `aria-label`.

```html,example,expandable
<mdui-button-icon size="medium" width="narrow" variant="tonal" icon="skip_previous" aria-label="Previous"></mdui-button-icon>
<mdui-button-icon size="medium" width="wide" variant="filled" shape="square" selectable icon="play_arrow" selected-icon="pause" aria-label="Play"></mdui-button-icon>
<mdui-button-icon size="medium" variant="tonal" icon="skip_next" aria-label="Next"></mdui-button-icon>
```

Selection changes emit `change` and update `aria-pressed` on the native button. Use `--button-height`, `--icon-size` and `--shape-corner` to customize height, icon size and corners.

### Selectable {#example-selectable}

Add the `selectable` attribute to make the icon button selectable.

```html,example,expandable,playgroundId=206
<mdui-button-icon selectable icon="favorite_border"></mdui-button-icon>
```

Use the `selected-icon` attribute to specify the Material Icon name for the selected state. Alternatively, use the `selected-icon` slot to specify the selected state icon element.

```html,example,expandable,playgroundId=207
<mdui-button-icon selectable icon="favorite_border" selected-icon="favorite"></mdui-button-icon>
<mdui-button-icon selectable icon="favorite_border">
  <mdui-icon slot="selected-icon" name="favorite"></mdui-icon>
</mdui-button-icon>
```

The `selected` property is `true` when the icon button is selected. Add the `selected` attribute to set the icon button to the selected state by default.

```html,example,expandable,playgroundId=208
<mdui-button-icon selectable selected icon="favorite_border" selected-icon="favorite"></mdui-button-icon>
```

### Link {#example-link}

Use the `href` attribute to turn the icon button into a link. The `download`, `target`, and `rel` attributes are available for link-related functionality.

```html,example,expandable,playgroundId=209
<mdui-button-icon icon="search" href="https://www.mdui.org" target="_blank"></mdui-button-icon>
```

### Disabled and Loading State {#example-disabled}

Use the `disabled` attribute to disable the icon button. The `loading` attribute shows the loading state.

```html,example,expandable,playgroundId=210
<mdui-button-icon disabled icon="search" variant="tonal"></mdui-button-icon>
<mdui-button-icon loading icon="search" variant="tonal"></mdui-button-icon>
<mdui-button-icon loading disabled icon="search" variant="tonal"></mdui-button-icon>
```

## Design and implementation {#sources}

Sizes, shapes and toggle colors follow Google and AndroidX. hybrid-mdui builds on MDUI buttons, ripples and icon button selection using Lit and Less.

[Google Material 3 · icon-buttons](https://m3.material.io/components/icon-buttons/guidelines) · [AndroidX IconButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/IconButton.kt) · [floor/material · Web](https://next.md3.io/components/button-icon/)
