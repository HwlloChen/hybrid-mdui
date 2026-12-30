# 骨架屏组件 Skeleton

骨架屏在内容加载时预留位置，适合头像、标题和列表。已知任务进度时，可改用[线性进度条](/zh-cn/docs/2/components/linear-progress)。

## 使用方法 {#usage}

```js
import 'mdui/components/skeleton.js';
```

```ts
import type { Skeleton } from 'mdui/components/skeleton.js';
```

用 `mdui-skeleton` 包裹内容。默认的 `shape="auto"` 为每个直接子元素绘制一个同样大小、同样圆角的占位面。打开下方开关，观察内容出现时卡片的高度。

```html,example,expandable
<mdui-card variant="outlined" style="padding: 20px; width: min(100%, 360px)">
  <mdui-skeleton style="display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 8px 16px; text-align: start">
    <mdui-avatar style="grid-row: span 2">L</mdui-avatar>
    <strong style="width: fit-content; border-radius: 4px">林晓</strong>
    <span style="border-radius: 4px">分享了新的旅行相册</span>
  </mdui-skeleton>
</mdui-card>
<div style="margin-top: 16px">
  <label style="display: inline-flex; align-items: center; gap: 8px"><mdui-switch></mdui-switch> 加载完成</label>
</div>

<script>
  const toggle = document.querySelector('mdui-switch');
  const skeleton = document.querySelector('mdui-skeleton');
  toggle.addEventListener('change', () => {
    skeleton.loaded = toggle.checked;
  });
</script>
```

## 形状与动效 {#appearance}

也可以单独使用空的骨架屏，默认占满一行，高度为 `1em`。用 CSS 指定尺寸。`circular` 适合宽高相等的头像，`rounded` 使用 `--shape-corner`，`square` 使用直角。

```html,example
<div style="display: flex; align-items: center; gap: 16px">
  <mdui-skeleton shape="circular" style="width: 56px; height: 56px"></mdui-skeleton>
  <div style="flex: 1; display: grid; gap: 10px">
    <mdui-skeleton shape="rounded" animation="pulse"></mdui-skeleton>
    <mdui-skeleton shape="square" animation="none" style="width: 65%"></mdui-skeleton>
  </div>
</div>
```

`animation` 支持 `wave`（默认扫光）、`pulse`（呼吸）和 `none`（静止）。可通过 `--skeleton-color` 和 `--highlight-color` 设置背景色和扫光颜色。

## 加载状态与无障碍 {#accessibility}

加载期间，插槽内容占据原有空间，无法点击或聚焦。数据就绪后将 `loaded` 设为 `true`。建议在外层内容区域同步设置 `aria-busy`。开启减少动态效果或强制颜色时，占位面静止。

## 设计与实现来源 {#sources}

形状、动效和内容占位参考 [matraic/m3e Skeleton](https://matraic.github.io/m3e/#/components/skeleton.html)的[源码](https://github.com/matraic/m3e/blob/c4546d7386c5db939e0573f9b8e422189ca72bad/packages/web/src/skeleton/SkeletonElement.ts)（MIT）。hybrid-mdui 使用 Lit 插槽、尺寸观察和 MDUI 设计令牌自行实现，并增加独立空占位用法。
