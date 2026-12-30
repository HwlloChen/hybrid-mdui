# Button Group Component

Group related actions. Standard groups widen the pressed button. Connected groups use changing corners to indicate selection.

## Usage {#usage}

```js
import 'mdui/components/button-group.js';
```


```html,example,expandable
<mdui-button-group>
  <mdui-button variant="tonal" icon="reply">Reply</mdui-button>
  <mdui-button variant="tonal" icon="forward">Forward</mdui-button>
  <mdui-button-icon variant="tonal" icon="archive" aria-label="Archive"></mdui-button-icon>
</mdui-button-group>
```

### Required single selection {#single}

Set `variant="connected"` to join adjacent edges. With `required`, clicking the active item again keeps it selected.

```html,example,expandable
<mdui-button-group variant="connected" selects="single" required value="week" aria-label="Calendar">
  <mdui-button value="day" selected-icon="check">Day</mdui-button>
  <mdui-button value="week" selected-icon="check">Week</mdui-button>
  <mdui-button value="month" selected-icon="check">Month</mdui-button>
</mdui-button-group>
```

### Multiple selection {#multiple}

For multiple selection, set an array in JavaScript. Use Left and Right to move focus, Home or End to jump, and Space or Enter to activate.

```html,example,expandable
<mdui-button-group id="format" variant="connected" selects="multiple" aria-label="Format">
  <mdui-button-icon variant="tonal" icon="format_bold" value="b" aria-label="Bold"></mdui-button-icon>
  <mdui-button-icon variant="tonal" icon="format_italic" value="i" aria-label="Italic"></mdui-button-icon>
  <mdui-button-icon variant="tonal" icon="format_underlined" value="u" aria-label="Underline"></mdui-button-icon>
</mdui-button-group>
<script>
  document.querySelector('#format').value = ['b', 'i'];
</script>
```

## API {#api}

- Place `mdui-button` and `mdui-button-icon` in the default slot. Set `size` and `variant` on individual buttons.
- In connected groups, `elevated` and `text` buttons keep their corners on press.
- Group `variant` is `standard` (default) or `connected`. The pressed standard button grows by about 15% while its neighbors shrink.
- Omit `selects` for independent actions. Use a string `value` for `single` and a string array for `multiple`. Give each item a unique nonempty `value`. With `required` and no initial value, the first available item is selected.
- The group emits one `change` per user selection change. Set `--gap` and `--inner-corner` for spacing and inner corners.

## Design and implementation {#sources}

The exceptions for pressed corners follow the [hybrid-mdui button rules](/en/docs/2/components/button#size-shape).

Press expansion and connected corners follow Google and AndroidX. hybrid-mdui implements slot management and keyboard handling using MDUI’s segmented selection conventions.

[Google Material 3 · button-groups](https://m3.material.io/components/button-groups/guidelines) · [AndroidX ButtonGroup.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ButtonGroup.kt) · [floor/material · Web](https://next.md3.io/components/button-group/)
