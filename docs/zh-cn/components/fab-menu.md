# 浮动操作按钮菜单组件 FabMenu

点击 FAB 展开 2 至 6 个相关操作。为按钮上方留出空间，最常用的操作放在第一项，离按钮最近。

## 使用方法 {#usage}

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

- 默认插槽放置 `mdui-button`，在各按钮上监听 `click`。通过 `icon` 插槽替换默认加号，`open-label` 和 `close-label` 设置无障碍名称。
- `variant` 支持 `primary`（默认）、`secondary` 和 `tertiary`。`size` 可设为 `normal`（默认）、`medium` 和 `large`。菜单展开后触发按钮统一缩为 56。用 `alignment` 选择 `end`（默认）或 `start` 对齐。
- `open` 控制展开，`disabled` 禁用菜单。状态变化触发 `open` 或 `close`。上下方向键移动焦点，Home 和 End 跳至顶部和底部。选择操作、按 Escape 或点击外部可关闭菜单。
- `--gap` 调节操作间距，`--z-index` 调节展开层级。CSS 部件为 `trigger` 和 `items`。

## 设计与实现来源 {#sources}

布局、配色和展开顺序参考 Google 与 AndroidX。hybrid-mdui 复用 MDUI FAB 和按钮，自行实现键盘导航与焦点恢复。

[Google Material 3 · fab-menu](https://m3.material.io/components/fab-menu/guidelines) · [AndroidX FloatingActionButtonMenu.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButtonMenu.kt) · [floor/material · Web](https://next.md3.io/components/fab-menu/)
