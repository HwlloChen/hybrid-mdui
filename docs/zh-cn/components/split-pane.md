# 分割面板组件 SplitPane

分割面板让用户在两个区域之间分配空间，适合文件浏览器、编辑器和详情页。

## 使用方法 {#usage}

```js
import 'mdui/components/split-pane.js';
```

```ts
import type { SplitPane } from 'mdui/components/split-pane.js';
```

把内容放入 `start` 和 `end` 插槽。`value` 表示起始面板占可用空间的百分比，不含分隔条。拖动手柄调整比例，或聚焦手柄后用方向键调整。

```html,example
<mdui-split-pane value="35" min="20" max="80" step="5" label="目录宽度" style="height: 180px">
  <mdui-card slot="start" variant="filled">目录</mdui-card>
  <mdui-card slot="end" variant="outlined">文档</mdui-card>
</mdui-split-pane>

<style>
  mdui-card { display: grid; place-items: center; height: 100%; overflow-wrap: anywhere; }
</style>
```

## 吸附位置和事件 {#detents}

`detents` 接受空格分隔的百分数或像素值，例如 `120px 50% 75`。拖动时连续调整，松开后吸附到最近的位置。双击手柄或按 Enter、空格键前往下一位置。添加 `wrap-detents` 可从末尾回到开头。

```html,example,expandable
<mdui-split-pane label="预览宽度" detents="0 25 50 75 100" wrap-detents style="height: 144px">
  <mdui-card variant="filled" slot="start">预览</mdui-card>
  <mdui-card variant="outlined" slot="end">源码</mdui-card>
</mdui-split-pane>
<div style="display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 16px">
  <mdui-button variant="text" id="collapse">收起</mdui-button>
  <mdui-button variant="tonal" id="reset">平分</mdui-button>
  <mdui-button variant="text" id="expand">展开</mdui-button>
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

用户调整时可在 `beforeinput` 中检查 `event.detail.value` 并调用 `preventDefault()` 阻止变更。`input` 实时报告变化，结束调整且值有变化时触发 `change`。直接赋值和方法调用不会触发这些用户事件。

## 自适应方向和嵌套 {#orientation}

`horizontal` 默认左右排列，`vertical` 上下排列。`auto` 在组件宽度小于 MDUI 的 `sm` 断点（默认 600px）时上下排列。为上下布局指定可用高度。隐藏或移除一侧的所有内容后，另一侧占满空间。

```html,example,expandable
<mdui-split-pane orientation="auto" label="文件区大小" value="30" min="20" max="60" style="height: 320px">
  <mdui-card slot="start" variant="filled">文件</mdui-card>
  <mdui-split-pane slot="end" orientation="vertical" label="编辑区高度" min="25" max="75">
    <mdui-card slot="start" variant="outlined">编辑器</mdui-card>
    <mdui-card slot="end" variant="filled">终端</mdui-card>
  </mdui-split-pane>
</mdui-split-pane>

<style>
  mdui-card { display: grid; place-items: center; height: 100%; }
</style>
```

## 键盘与无障碍 {#keyboard}

用 `label` 描述分隔条控制的区域。方向键按 `step` 或吸附位置移动，水平方向遵循 RTL。Home 和 End 跳至首尾，Page Up 和 Page Down 在没有吸附点时每次至少移动 10 个百分点。设置 `disabled` 后手柄不可操作。

## 设计与实现来源 {#sources}

交互和手柄设计移植改编自 [matraic/m3e Split Pane](https://matraic.github.io/m3e/#/components/split-pane.html)（[源码](https://github.com/matraic/m3e/blob/c4546d7386c5db939e0573f9b8e422189ca72bad/packages/web/src/split-pane/SplitPaneElement.ts)，[MIT](https://github.com/matraic/m3e/blob/c4546d7386c5db939e0573f9b8e422189ca72bad/LICENSE)）。hybrid-mdui 使用 Lit、Pointer Events 和 MDUI 设计令牌重写，自动方向依据容器宽度，吸附点按扣除分隔条的空间计算。
