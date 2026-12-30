# Split Button Component

The primary button runs a frequent action. The arrow opens a menu of related actions. Try both halves.

## Usage {#usage}

```js
import 'mdui/components/split-button.js';
```


```html,example,expandable
<mdui-split-button icon="send" menu-label="More send options">
  Send
  <mdui-menu slot="menu">
    <mdui-menu-item>Schedule send</mdui-menu-item>
    <mdui-menu-item>Save draft</mdui-menu-item>
  </mdui-menu>
</mdui-split-button>
<p role="status"></p>
<script>
  const split = document.querySelector('mdui-split-button');
  const status = document.querySelector('[role="status"]');
  split.addEventListener('action', () => status.textContent = 'Sent');
  split.querySelector('mdui-menu').addEventListener('click', (event) => {
    if (event.target.matches('mdui-menu-item')) status.textContent = event.target.textContent;
  });
</script>
```

### Variant and size {#size}

Focus the arrow and press Down to open the menu. Press Escape to close it.

```html,example,expandable
<mdui-split-button size="medium" variant="tonal" icon="download" menu-label="File type">
  Export
  <mdui-menu slot="menu">
    <mdui-menu-item>PDF</mdui-menu-item>
    <mdui-menu-item>CSV</mdui-menu-item>
  </mdui-menu>
</mdui-split-button>
```

## API {#api}

- The default slot provides the primary label. Set `icon` for its icon. Supply one `mdui-menu` in the `menu` slot and name the arrow with `menu-label`.
- With `elevated`, the inner corners stay fixed on hover and press. Opening the menu still changes the trailing button’s shape.
- `variant` accepts `filled` (default), `tonal`, `outlined` or `elevated`. The five button sizes apply with `small` as default. Both `disabled` and `loading` disable both halves.
- Listen for `action` for the main operation. Control the menu with `open` and listen for `open` and `close` events.
- Set `--gap` and `--inner-corner` for spacing and inner corners. CSS parts are `leading` and `trailing`.

## Design and implementation {#sources}

The exceptions for pressed corners follow the [hybrid-mdui button rules](/en/docs/2/components/button#size-shape).

Proportions, inner corners and arrow rotation follow Google and AndroidX. hybrid-mdui combines MDUI buttons, an icon button, dropdown and menu with a separate primary action event.

[Google Material 3 · split-button](https://m3.material.io/components/split-button/guidelines) · [AndroidX SplitButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SplitButton.kt) · [floor/material · Web](https://next.md3.io/components/split-button/)
