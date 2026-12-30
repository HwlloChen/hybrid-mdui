# 按钮组件 Button

按钮主要用于执行一些操作，例如发送邮件、分享文档或点赞评论等。

## 使用方法 {#usage}

按需导入组件：

```js
import 'mdui/components/button.js';
```

按需导入组件的 TypeScript 类型：

```ts
import type { Button } from 'mdui/components/button.js';
```

使用示例：

```html,example,playgroundId=197
<mdui-button>Button</mdui-button>
```

## 示例 {#examples}

### 样式 {#example-variant}

使用 `variant` 属性设置按钮的样式。

```html,example,expandable,playgroundId=198
<mdui-button variant="elevated">Elevated</mdui-button>
<mdui-button variant="filled">Filled</mdui-button>
<mdui-button variant="tonal">Tonal</mdui-button>
<mdui-button variant="outlined">Outlined</mdui-button>
<mdui-button variant="text">Text</mdui-button>
```

### 尺寸与形状 {#size-shape}

`size` 可选 `extra-small`、`small`（默认）、`medium`、`large`、`extra-large`，分别对应 32、40、56、96、136 的高度。`shape` 可设为 `round`（默认）或 `square`。按住上方示例中的按钮可对比圆角变化。`elevated` 和 `text` 保持原有圆角，其他样式的圆角会收紧。可选按钮仍会在选中时切换形状。

```html,example,expandable
<mdui-button size="extra-small" icon="add">XS</mdui-button>
<mdui-button size="small" icon="add">S</mdui-button>
<mdui-button size="medium" icon="add">M</mdui-button>
<mdui-button size="large" icon="add">L</mdui-button>
<mdui-button size="extra-large" icon="add">XL</mdui-button>
```

### 切换按钮 {#toggle}

添加 `selectable` 让按钮在点击后保持选中状态。用 `selected` 读写状态，使用 `selected-icon` 属性或同名插槽替换左侧图标。

```html,example,expandable
<mdui-button selectable icon="add" selected-icon="check">Follow</mdui-button>
<mdui-button selectable selected shape="square" variant="tonal" icon="bookmark_border" selected-icon="bookmark">Save</mdui-button>
<mdui-button selectable variant="outlined" icon="favorite_border">Like
  <mdui-icon slot="selected-icon" name="favorite"></mdui-icon>
</mdui-button>
```

选中状态变化时触发 `change`，原生按钮同步更新 `aria-pressed`。可用 `--button-height`、`--icon-size` 和 `--shape-corner` 自定义高度、图标和圆角。

并列操作可使用[按钮组](/zh-cn/docs/2/components/button-group)，主操作带附加菜单可使用[分裂按钮](/zh-cn/docs/2/components/split-button)。

### 全宽 {#example-full-width}

添加 `full-width` 属性可以使按钮占据父元素的全部宽度。

```html,example,expandable,playgroundId=199
<mdui-button full-width>Button</mdui-button>
```

### 图标 {#example-icon}

设置 `icon`、`end-icon` 属性，可以分别在按钮左侧、右侧添加 Material Icons 图标。也可以通过 `icon`、`end-icon` slot 在按钮左侧、右侧添加元素。

```html,example,expandable,playgroundId=200
<mdui-button icon="search" end-icon="arrow_forward">Icon</mdui-button>
<mdui-button>
  Slot
  <mdui-icon slot="icon" name="downloading"></mdui-icon>
  <mdui-icon slot="end-icon" name="attach_file"></mdui-icon>
</mdui-button>
```

### 链接 {#example-link}

设置 `href` 属性，可以使按钮变为链接，此时还可以使用这些和链接相关的属性：`download`、`target`、`rel`。

```html,example,expandable,playgroundId=201
<mdui-button href="https://www.mdui.org" target="_blank">Link</mdui-button>
```

### 禁用及 loading 状态 {#example-disabled}

添加 `disabled` 属性可以禁用按钮；添加 `loading` 属性可以为按钮添加加载中状态。

hybrid-mdui 按照 [Material 3 的按钮进度指引](https://m3.material.io/components/progress-indicators/guidelines)，使用隐藏轨道的细线[环形进度条](/zh-cn/docs/2/components/circular-progress)，指示器颜色跟随按钮内容。

```html,example,expandable,playgroundId=202
<mdui-button disabled>Disabled</mdui-button>
<mdui-button loading>Loading</mdui-button>
<mdui-button loading disabled>Loading & Disabled</mdui-button>
```

## 设计与实现来源 {#sources}

尺寸、形状和切换配色参考 Google 与 AndroidX。hybrid-mdui 复用 MDUI 的按钮、涟漪和图标按钮选择逻辑，通过 Lit 和 Less 实现。

hybrid-mdui 的 `elevated` 和 `text` 沿用 [MDUI 2 按钮](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/button) 按下时保持圆角的行为。

[Google Material 3 · buttons](https://m3.material.io/components/buttons/guidelines) · [AndroidX Button.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Button.kt) · [AndroidX ToggleButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ToggleButton.kt) · [floor/material · Web](https://next.md3.io/components/button/)
