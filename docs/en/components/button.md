# Button Component

Buttons are interactive components that let users perform actions such as sending emails, sharing documents, or expressing preferences.

## Usage {#usage}

Import the component:

```js
import 'mdui/components/button.js';
```

Import the TypeScript type:

```ts
import type { Button } from 'mdui/components/button.js';
```

Example:

```html,example,playgroundId=197
<mdui-button>Button</mdui-button>
```

## Examples {#examples}

### Variant {#example-variant}

The `variant` attribute determines the button's appearance.

```html,example,expandable,playgroundId=198
<mdui-button variant="elevated">Elevated</mdui-button>
<mdui-button variant="filled">Filled</mdui-button>
<mdui-button variant="tonal">Tonal</mdui-button>
<mdui-button variant="outlined">Outlined</mdui-button>
<mdui-button variant="text">Text</mdui-button>
```

### Size and shape {#size-shape}

Set `size` to `extra-small`, `small` (default), `medium`, `large` or `extra-large` for heights of 32, 40, 56, 96 and 136. Choose `shape="round"` (default) or `shape="square"`. Press and hold the buttons above to compare their corners. `elevated` and `text` keep their corner radii. Other variants tighten their corners on press. Selecting a toggle button still switches its shape.

```html,example,expandable
<mdui-button size="extra-small" icon="add">XS</mdui-button>
<mdui-button size="small" icon="add">S</mdui-button>
<mdui-button size="medium" icon="add">M</mdui-button>
<mdui-button size="large" icon="add">L</mdui-button>
<mdui-button size="extra-large" icon="add">XL</mdui-button>
```

### Toggle buttons {#toggle}

Add `selectable` to toggle a persistent selection. Read or set `selected` and use the `selected-icon` attribute or slot to replace the leading icon.

```html,example,expandable
<mdui-button selectable icon="add" selected-icon="check">Follow</mdui-button>
<mdui-button selectable selected shape="square" variant="tonal" icon="bookmark_border" selected-icon="bookmark">Save</mdui-button>
<mdui-button selectable variant="outlined" icon="favorite_border">Like
  <mdui-icon slot="selected-icon" name="favorite"></mdui-icon>
</mdui-button>
```

Selection changes emit `change` and update `aria-pressed` on the native button. Use `--button-height`, `--icon-size` and `--shape-corner` to customize height, icon size and corners.

Use a [button group](/en/docs/2/components/button-group) for related actions or a [split button](/en/docs/2/components/split-button) for a primary action with a menu.

### Full Width {#example-full-width}

Add the `full-width` attribute to make the button span the entire width of its container.

```html,example,expandable,playgroundId=199
<mdui-button full-width>Button</mdui-button>
```

### Icons {#example-icon}

Use the `icon` and `end-icon` attributes to add Material Icons to the left and right sides of the button, respectively. Alternatively, use the `icon` and `end-icon` slots to add custom elements to the button's sides.

```html,example,expandable,playgroundId=200
<mdui-button icon="search" end-icon="arrow_forward">Icon</mdui-button>
<mdui-button>
  Slot
  <mdui-icon slot="icon" name="downloading"></mdui-icon>
  <mdui-icon slot="end-icon" name="attach_file"></mdui-icon>
</mdui-button>
```

### Link {#example-link}

Use the `href` attribute to turn the button into a link. The `download`, `target`, and `rel` attributes are available for link-related functionality.

```html,example,expandable,playgroundId=201
<mdui-button href="https://www.mdui.org" target="_blank">Link</mdui-button>
```

### Disabled and Loading States {#example-disabled}

Use the `disabled` attribute to disable the button. The `loading` attribute displays a loading state.

Following [Material 3 guidance](https://m3.material.io/components/progress-indicators/guidelines), hybrid-mdui uses a thin [circular progress indicator](/en/docs/2/components/circular-progress) with a transparent track in the button’s content color.

```html,example,expandable,playgroundId=202
<mdui-button disabled>Disabled</mdui-button>
<mdui-button loading>Loading</mdui-button>
<mdui-button loading disabled>Loading & Disabled</mdui-button>
```

## Design and implementation {#sources}

Sizes, shapes and toggle colors follow Google and AndroidX. hybrid-mdui builds on MDUI buttons, ripples and icon button selection using Lit and Less.

For `elevated` and `text`, hybrid-mdui preserves the corner radii on press as in [MDUI 2 buttons](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/button).

[Google Material 3 · buttons](https://m3.material.io/components/buttons/guidelines) · [AndroidX Button.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Button.kt) · [AndroidX ToggleButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ToggleButton.kt) · [floor/material · Web](https://next.md3.io/components/button/)
