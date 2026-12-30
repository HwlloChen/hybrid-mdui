# 分裂按钮组件 SplitButton

主按钮直接执行常用操作，箭头打开相关操作菜单。试试分别点击两侧。

## 使用方法 {#usage}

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

### 样式和大小 {#size}

聚焦箭头后按向下键打开菜单，按 Escape 关闭。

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

- 默认插槽为主操作文本。`icon` 设置主图标，`menu` 插槽接收一个 `mdui-menu`，`menu-label` 设置箭头的无障碍名称。
- `elevated` 两侧的内圆角在悬停和按下时保持不变，展开菜单时仍会变化。
- `variant` 支持 `filled`（默认）、`tonal`、`outlined` 和 `elevated`。`size` 与普通按钮相同，默认为 `small`。设置 `disabled` 或 `loading` 会停用两侧。
- 监听 `action` 处理主操作。通过 `open` 控制菜单，监听 `open` 和 `close` 事件跟踪状态。
- 用 `--gap` 和 `--inner-corner` 调整间距及内侧圆角。CSS 部件为 `leading` 和 `trailing`。

## 设计与实现来源 {#sources}

按压圆角的例外沿用 hybrid-mdui 的[按钮规则](/zh-cn/docs/2/components/button#size-shape)。

比例、内侧圆角和箭头旋转参考 Google 与 AndroidX。hybrid-mdui 组合 MDUI 按钮、图标按钮、下拉组件和菜单，独立分发主操作事件。

[Google Material 3 · split-button](https://m3.material.io/components/split-button/guidelines) · [AndroidX SplitButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SplitButton.kt) · [floor/material · Web](https://next.md3.io/components/split-button/)
