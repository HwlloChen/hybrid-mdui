# 浮动操作按钮组件 Fab

浮动操作按钮（FAB）用于突出显示页面上的主要操作，它将关键操作置于易于访问的位置。

## 使用方法 {#usage}

按需导入组件：

```js
import 'mdui/components/fab.js';
```

按需导入组件的 TypeScript 类型：

```ts
import type { Fab } from 'mdui/components/fab.js';
```

使用示例：

```html,example,playgroundId=262
<mdui-fab icon="edit"></mdui-fab>
```

## 示例 {#examples}

### 图标 {#example-icon}

使用 `icon` 属性指定 Material Icons 图标名称。也可以通过 `icon` slot 指定图标元素。

```html,example,expandable,playgroundId=263
<mdui-fab icon="edit"></mdui-fab>
<mdui-fab>
  <mdui-icon slot="icon" name="edit"></mdui-icon>
</mdui-fab>
```

### 展开状态 {#example-extended}

添加 `extended` 属性可以将 FAB 设置为展开状态，此时 default slot 中的文本将显示出来。

```html,example,expandable,playgroundId=264
<mdui-fab extended icon="edit">Compose</mdui-fab>
```

### 样式 {#example-variant}

使用 `variant` 属性可以设置 FAB 的配色。

```html,example,expandable,playgroundId=265
<mdui-fab variant="primary" icon="edit"></mdui-fab>
<mdui-fab variant="surface" icon="edit"></mdui-fab>
<mdui-fab variant="secondary" icon="edit"></mdui-fab>
<mdui-fab variant="tertiary" icon="edit"></mdui-fab>
```

### 大小 {#example-size}

使用 `size` 属性可以设置 FAB 的大小。

```html,example,expandable,playgroundId=266
<mdui-fab size="small" icon="edit"></mdui-fab>
<mdui-fab size="normal" icon="edit"></mdui-fab>
<mdui-fab size="medium" icon="edit"></mdui-fab>
<mdui-fab size="large" icon="edit"></mdui-fab>
```

### 链接 {#example-link}

添加 `href` 属性，可以使 FAB 具有链接功能，此时还可以使用与链接相关的属性：`download`、`target`、`rel`。

```html,example,expandable,playgroundId=267
<mdui-fab icon="edit" href="https://www.mdui.org" target="_blank"></mdui-fab>
```

### 禁用及加载中状态 {#example-disabled}

添加 `disabled` 属性可以禁用 FAB；添加 `loading` 属性可以为 FAB 添加加载中状态。

```html,example,expandable,playgroundId=268
<mdui-fab disabled icon="edit"></mdui-fab>
<mdui-fab loading icon="edit"></mdui-fab>
<mdui-fab loading disabled icon="edit"></mdui-fab>
```

### 展开尺寸与配色 {#expressive}

MD3 Expressive 的三档高度 56、80 和 96 分别对应 `normal`（默认）、`medium` 和 `large`。保留原 MDUI 的 `small`（40）以兼容旧页面。展开后文字、图标及间距随尺寸调整。

```html,example,expandable
<mdui-fab extended icon="edit">Compose</mdui-fab>
<mdui-fab extended size="medium" variant="secondary" prominent icon="edit">Compose</mdui-fab>
<mdui-fab extended size="large" variant="tertiary" lowered icon-position="end" icon="edit">Compose</mdui-fab>
```

开启 `prominent` 可将 primary、secondary、tertiary 的容器色换为实色。`lowered` 降低阴影，`icon-position` 可设为 `start`（默认）或 `end`。通过 `--icon-size` 和 `--shape-corner-medium` 调整图标及中号圆角。多个相关操作可使用 [FAB 菜单](/zh-cn/docs/2/components/fab-menu)。

## 设计与实现来源 {#sources}

尺寸、排版与颜色参考 Google 和 AndroidX。hybrid-mdui 在 MDUI 的 FAB 上实现自适应展开布局和末尾图标。

[Google Material 3 · floating-action-button](https://m3.material.io/components/floating-action-button/guidelines) · [Google Material 3 · extended-fab](https://m3.material.io/components/extended-fab/guidelines) · [AndroidX FloatingActionButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButton.kt) · [floor/material · Web](https://next.md3.io/components/fab/)
