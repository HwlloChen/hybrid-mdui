# FAB Menu Component

Open the FAB to reveal 2–6 related actions. Leave space above the trigger. Put the most frequent action first, closest to the FAB.

## Usage {#usage}

```js
import 'mdui/components/fab-menu.js';
```


```html,example,expandable
<div style="display:flex;align-items:flex-end;justify-content:flex-end;height:260px">
  <mdui-fab-menu size="medium" variant="tertiary" open-label="Create" close-label="Close">
    <mdui-button icon="edit">New note</mdui-button>
    <mdui-button icon="photo_camera">Photo</mdui-button>
    <mdui-button icon="mic">Recording</mdui-button>
  </mdui-fab-menu>
</div>
```

## API {#api}

- Put `mdui-button` elements in the default slot and handle each button’s `click`. Replace the plus via the `icon` slot. Set accessible names with `open-label` and `close-label`.
- `variant` accepts `primary` (default), `secondary` and `tertiary`. Use `normal` (default), `medium` or `large` for `size`. All open triggers measure 56. Set `alignment` to `end` (default) or `start`.
- Control expansion with `open` and disable with `disabled`. State changes emit `open` or `close`. Use Up and Down to move focus, Home and End for the top and bottom. Select an action, press Escape or click outside to close.
- Use `--gap` for item spacing and `--z-index` for stacking. CSS parts are `trigger` and `items`.

## Design and implementation {#sources}

Layout, color and opening order follow Google and AndroidX. hybrid-mdui uses MDUI FAB and button components and implements keyboard navigation and focus restoration.

[Google Material 3 · fab-menu](https://m3.material.io/components/fab-menu/guidelines) · [AndroidX FloatingActionButtonMenu.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButtonMenu.kt) · [floor/material · Web](https://next.md3.io/components/fab-menu/)
