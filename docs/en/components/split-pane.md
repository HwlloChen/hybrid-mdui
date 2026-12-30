# Split Pane Component

Split panes let users divide space between two regions in a file browser, editor or detail view.

## Usage {#usage}

```js
import 'mdui/components/split-pane.js';
```

```ts
import type { SplitPane } from 'mdui/components/split-pane.js';
```

Place content in the `start` and `end` slots. `value` is the start pane’s percentage of the space left after subtracting the separator. Drag the handle or focus it and use the arrow keys.

```html,example
<mdui-split-pane value="35" min="20" max="80" step="5" label="Contents width" style="height: 180px">
  <mdui-card slot="start" variant="filled">Contents</mdui-card>
  <mdui-card slot="end" variant="outlined">Document</mdui-card>
</mdui-split-pane>

<style>
  mdui-card { display: grid; place-items: center; height: 100%; overflow-wrap: anywhere; }
</style>
```

## Snap points and events {#detents}

Set `detents` to space-separated percentages or pixel lengths such as `120px 50% 75`. Drag freely and release to snap to the nearest point. Double-click the handle or press Enter or Space to advance. Add `wrap-detents` to cycle back to the first point.

```html,example,expandable
<mdui-split-pane label="Preview width" detents="0 25 50 75 100" wrap-detents style="height: 144px">
  <mdui-card variant="filled" slot="start">Preview</mdui-card>
  <mdui-card variant="outlined" slot="end">Source</mdui-card>
</mdui-split-pane>
<div style="display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 16px">
  <mdui-button variant="text" id="collapse">Collapse</mdui-button>
  <mdui-button variant="tonal" id="reset">Equal</mdui-button>
  <mdui-button variant="text" id="expand">Expand</mdui-button>
  <output>50%</output>
</div>

<style>
  mdui-card { display: grid; place-items: center; height: 100%; overflow-wrap: anywhere; }
</style>
<script>
  const pane = document.querySelector('mdui-split-pane');
  const show = () => {
    document.querySelector('output').value = Math.round(pane.value) + '%';
  };
  pane.addEventListener('input', show);
  document.querySelector('#collapse').onclick = () => { pane.collapse(); show(); };
  document.querySelector('#reset').onclick = () => { pane.snapToValue(50); show(); };
  document.querySelector('#expand').onclick = () => { pane.expand(); show(); };
</script>
```

Inspect `event.detail.value` in `beforeinput` and call `preventDefault()` to veto a user adjustment. `input` reports live changes. `change` fires when the interaction ends with a different value. Programmatic changes do not emit these events.

## Responsive orientation and nesting {#orientation}

Use `horizontal` (default) for side-by-side panes and `vertical` for stacked panes. `auto` stacks panes below the MDUI `sm` breakpoint (600px by default) based on the component width. Give stacked panes a definite height. Hiding or removing all elements on one side lets the other fill the space.

```html,example,expandable
<mdui-split-pane orientation="auto" label="Files size" value="30" min="20" max="60" style="height: 320px">
  <mdui-card slot="start" variant="filled">Files</mdui-card>
  <mdui-split-pane slot="end" orientation="vertical" label="Editor height" min="25" max="75">
    <mdui-card slot="start" variant="outlined">Editor</mdui-card>
    <mdui-card slot="end" variant="filled">Terminal</mdui-card>
  </mdui-split-pane>
</mdui-split-pane>

<style>
  mdui-card { display: grid; place-items: center; height: 100%; }
</style>
```

## Keyboard and accessibility {#keyboard}

Set `label` to identify the controlled region. Arrow keys move by `step` or between snap points, respecting RTL in horizontal layouts. Home and End jump to the first and last positions. Page Up and Page Down move by at least ten percentage points without snap points. `disabled` locks the handle.

## Design and implementation {#sources}

Interaction and handle design adapted from [matraic/m3e Split Pane](https://matraic.github.io/m3e/#/components/split-pane.html) ([source](https://github.com/matraic/m3e/blob/c4546d7386c5db939e0573f9b8e422189ca72bad/packages/web/src/split-pane/SplitPaneElement.ts), [MIT](https://github.com/matraic/m3e/blob/c4546d7386c5db939e0573f9b8e422189ca72bad/LICENSE)). hybrid-mdui uses Lit, Pointer Events and MDUI design tokens. Automatic orientation follows container width and snap points exclude the separator.
