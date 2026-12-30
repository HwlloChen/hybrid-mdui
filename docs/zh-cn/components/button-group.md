# 按钮组组件 ButtonGroup

将相关操作放在一起。标准组按下时扩宽当前按钮，连接式组通过圆角变化区分选中项。

## 使用方法 {#usage}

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

### 单选与必选 {#single}

使用 `variant="connected"` 连接相邻边缘。`required` 防止重复点击清空选择。

```html,example,expandable
<mdui-button-group variant="connected" selects="single" required value="week" aria-label="Calendar">
  <mdui-button value="day" selected-icon="check">Day</mdui-button>
  <mdui-button value="week" selected-icon="check">Week</mdui-button>
  <mdui-button value="month" selected-icon="check">Month</mdui-button>
</mdui-button-group>
```

### 多选 {#multiple}

多选时通过 JavaScript 设置数组。左右方向键移动焦点，Home 和 End 跳至首尾。按空格或回车执行操作。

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

- 默认插槽接收 `mdui-button` 和 `mdui-button-icon`。在子按钮上设置 `size`、`variant` 等样式。
- 连接式组中的 `elevated` 和 `text` 按钮按下时保持圆角。
- `variant` 默认为 `standard`，也可以设为 `connected`。标准组按下项增宽约 15%，相邻项分摊变化。
- 省略 `selects` 时按钮各自独立。单选 `single` 的 `value` 为字符串，多选 `multiple` 为字符串数组。每项必须设置唯一且非空的 `value`。设置 `required` 且没有初始值时，默认选择首个可用项。
- 用户改变选择时，组触发一次 `change`。使用 `--gap`、`--inner-corner` 调整间距、连接处圆角。

## 设计与实现来源 {#sources}

按压圆角的例外沿用 hybrid-mdui 的[按钮规则](/zh-cn/docs/2/components/button#size-shape)。

按压比例与连接圆角参考 Google 和 AndroidX。hybrid-mdui 沿用 MDUI 分段按钮的选择接口，自行实现插槽管理与键盘操作。

[Google Material 3 · button-groups](https://m3.material.io/components/button-groups/guidelines) · [AndroidX ButtonGroup.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ButtonGroup.kt) · [floor/material · Web](https://next.md3.io/components/button-group/)
