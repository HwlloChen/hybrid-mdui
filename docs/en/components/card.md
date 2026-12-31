# Card Component

Cards are versatile components that hold content and actions for a single subject.

## Usage {#usage}

Import the component:

```js
import 'mdui/components/card.js';
```

Import the TypeScript type:

```ts
import type { Card } from 'mdui/components/card.js';
```

Example:

```html,example,playgroundId=211
<mdui-card style="width: 200px;height: 124px">Card</mdui-card>
```

## Examples {#examples}

### Variant {#example-variant}

The `variant` attribute determines the card's appearance.

```html,example,expandable,playgroundId=212
<mdui-card variant="elevated" style="width: 200px;height: 124px"></mdui-card>
<mdui-card variant="filled" style="width: 200px;height: 124px"></mdui-card>
<mdui-card variant="outlined" style="width: 200px;height: 124px"></mdui-card>
```

### Clickable {#example-clickable}

Add the `clickable` attribute to make the card interactive. This adds hover and click ripple effects.

```html,example,expandable,playgroundId=213
<mdui-card clickable style="width: 200px;height: 124px"></mdui-card>
```

### Link {#example-link}

Use the `href` attribute to turn the card into a link. The `download`, `target`, and `rel` attributes are available for link-related functionality.

```html,example,expandable,playgroundId=214
<mdui-card href="https://www.mdui.org" target="_blank" style="width: 200px;height: 124px"></mdui-card>
```

### Disabled State {#example-disabled}

Use the `disabled` attribute to disable the card.

```html,example,expandable,playgroundId=215
<mdui-card disabled style="width: 200px;height: 124px"></mdui-card>
```

### Media, heading and actions {#content}

Use `padded` for standard body spacing. The default slot still supports custom layouts. Slots named `headline` and `subhead` override the corresponding attributes. The `actions` slot sits outside the main link for independent controls.

```html,example,expandable
<mdui-card padded headline="Weekend hike" subhead="Saturday · 08:30" style="width: min(100%, 340px)">
  <div slot="media" style="height: 112px; display: grid; place-items: center; background: rgb(var(--mdui-color-tertiary-container)); color: rgb(var(--mdui-color-on-tertiary-container))">
    <mdui-icon name="landscape" style="font-size: 64px"></mdui-icon>
  </div>
  <mdui-avatar slot="avatar">M</mdui-avatar>
  Start at the lake and follow the ridge for 6 km.
  <mdui-button slot="actions" variant="tonal">Join</mdui-button>
</mdui-card>
<script>
  const join = document.querySelector('mdui-button');
  join.onclick = () => {
    join.textContent = 'Joined';
    join.disabled = true;
  };
</script>
```

### Selection {#selection}

With `selectable`, clicking the card or pressing Enter or Space toggles `selected` and fires `change`. Actions operate independently. An `href` takes precedence over selection.

```html,example,expandable
<mdui-card variant="outlined" selectable selected headline="Weekend events">
  <mdui-icon slot="avatar" name="check_circle"></mdui-icon>
</mdui-card>
<script>
  const card = document.querySelector('mdui-card');
  card.addEventListener('change', () => {
    card.querySelector('mdui-icon').name = card.selected ? 'check_circle' : 'radio_button_unchecked';
  });
</script>
```

## Design and implementation {#sources}

- The original [MDUI 2 Card](https://github.com/zdhxiong/mdui/blob/v2/packages/mdui/src/components/card/index.ts) variants, links and ripples are preserved. Container colors, shape and state elevations follow [Google Material Design 3 Cards](https://m3.material.io/components/cards/guidelines) and [AndroidX Compose Material 3 Card.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Card.kt).
- Content layout draws on [floor/material Card 4b6ed23](https://github.com/floor/material/tree/4b6ed23811ae5abc367683202294ab828a206c2e/src/components/card). hybrid-mdui implements the slots, optional padding and selection behavior.
