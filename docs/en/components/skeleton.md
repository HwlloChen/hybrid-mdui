# Skeleton Component

Skeletons reserve space for avatars, headings and lists while content loads. For tasks with measurable progress, use [Linear Progress](/en/docs/2/components/linear-progress).

## Usage {#usage}

```js
import 'mdui/components/skeleton.js';
```

```ts
import type { Skeleton } from 'mdui/components/skeleton.js';
```

Wrap the content in `mdui-skeleton`. With `shape="auto"`, each direct child gets a placeholder matching its size and corner radius. Toggle the switch and notice how the card keeps its height.

```html,example,expandable
<mdui-card variant="outlined" style="padding: 20px; width: min(100%, 360px)">
  <mdui-skeleton style="display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 8px 16px; text-align: start">
    <mdui-avatar style="grid-row: span 2">L</mdui-avatar>
    <strong style="width: fit-content; border-radius: 4px">Lin Xiao</strong>
    <span style="border-radius: 4px">Shared a new travel album</span>
  </mdui-skeleton>
</mdui-card>
<div style="margin-top: 16px">
  <label style="display: inline-flex; align-items: center; gap: 8px"><mdui-switch></mdui-switch> Loaded</label>
</div>

<script>
  const toggle = document.querySelector('mdui-switch');
  const skeleton = document.querySelector('mdui-skeleton');
  toggle.addEventListener('change', () => {
    skeleton.loaded = toggle.checked;
  });
</script>
```

## Shapes and motion {#appearance}

An empty skeleton fills a line and is `1em` high by default. Set its dimensions with CSS. Use `circular` for equal-width and equal-height avatars, `rounded` for corners set by `--shape-corner`, and `square` for sharp corners.

```html,example
<div style="display: flex; align-items: center; gap: 16px">
  <mdui-skeleton shape="circular" style="width: 56px; height: 56px"></mdui-skeleton>
  <div style="flex: 1; display: grid; gap: 10px">
    <mdui-skeleton shape="rounded" animation="pulse"></mdui-skeleton>
    <mdui-skeleton shape="square" animation="none" style="width: 65%"></mdui-skeleton>
  </div>
</div>
```

Choose `wave` (default), `pulse` or `none` with `animation`. Customize the fill with `--skeleton-color` and the wave with `--highlight-color`.

## Loading and accessibility {#accessibility}

Slotted content keeps its space but cannot be clicked or focused while loading. Set `loaded` to `true` when data arrives. Keep `aria-busy` on the surrounding region in sync. Placeholders stay still with reduced motion or forced colors.

## Design and implementation {#sources}

Shapes, motion and content placeholders follow [matraic/m3e Skeleton](https://matraic.github.io/m3e/#/components/skeleton.html) [source](https://github.com/matraic/m3e/blob/c4546d7386c5db939e0573f9b8e422189ca72bad/packages/web/src/skeleton/SkeletonElement.ts) (MIT). hybrid-mdui implements the behavior using Lit slots, resize observation and MDUI design tokens, and adds standalone placeholders.
