# 卡片组件 Card

卡片是一个多功能组件，用于承载与单一主题相关的内容和操作。

## 使用方法 {#usage}

按需导入组件：

```js
import 'mdui/components/card.js';
```

按需导入组件的 TypeScript 类型：

```ts
import type { Card } from 'mdui/components/card.js';
```

使用示例：

```html,example,playgroundId=211
<mdui-card style="width: 200px;height: 124px">Card</mdui-card>
```

## 示例 {#examples}

### 形状 {#example-variant}

使用 `variant` 属性设置卡片的形状。

```html,example,expandable,playgroundId=212
<mdui-card variant="elevated" style="width: 200px;height: 124px"></mdui-card>
<mdui-card variant="filled" style="width: 200px;height: 124px"></mdui-card>
<mdui-card variant="outlined" style="width: 200px;height: 124px"></mdui-card>
```

### 可点击 {#example-clickable}

添加 `clickable` 属性可以使卡片可点击，此时会添加鼠标悬浮效果和点击涟漪效果。

```html,example,expandable,playgroundId=213
<mdui-card clickable style="width: 200px;height: 124px"></mdui-card>
```

### 链接 {#example-link}

添加 `href` 属性，可以使卡片变为链接，此时还可以使用这些和链接相关的属性：`download`、`target`、`rel`。

```html,example,expandable,playgroundId=214
<mdui-card href="https://www.mdui.org" target="_blank" style="width: 200px;height: 124px"></mdui-card>
```

### 禁用状态 {#example-disabled}

添加 `disabled` 属性可以禁用卡片。

```html,example,expandable,playgroundId=215
<mdui-card disabled style="width: 200px;height: 124px"></mdui-card>
```

### 媒体、标题和操作 {#content}

`padded` 为正文添加标准内边距，原有的默认插槽仍可自由布局。`headline` 和 `subhead` 可以用同名插槽替换。`actions` 位于主链接之外，适合放置独立操作。

```html,example,expandable
<mdui-card padded headline="周末徒步" subhead="周六 · 08:30" style="width: min(100%, 340px)">
  <div slot="media" style="height: 112px; display: grid; place-items: center; background: rgb(var(--mdui-color-tertiary-container)); color: rgb(var(--mdui-color-on-tertiary-container))">
    <mdui-icon name="landscape" style="font-size: 64px"></mdui-icon>
  </div>
  <mdui-avatar slot="avatar">M</mdui-avatar>
  从湖边出发，沿山脊步行 6 公里。
  <mdui-button slot="actions" variant="tonal">报名</mdui-button>
</mdui-card>
<script>
  const join = document.querySelector('mdui-button');
  join.onclick = () => {
    join.textContent = '已报名';
    join.disabled = true;
  };
</script>
```

### 可选中 {#selection}

使用 `selectable` 时，点击卡片或按 Enter、空格键切换 `selected`，并触发 `change`。底部操作独立响应。设置 `href` 时链接优先。

```html,example,expandable
<mdui-card variant="outlined" selectable selected headline="周末活动">
  <mdui-icon slot="avatar" name="check_circle"></mdui-icon>
</mdui-card>
<script>
  const card = document.querySelector('mdui-card');
  card.addEventListener('change', () => {
    card.querySelector('mdui-icon').name = card.selected ? 'check_circle' : 'radio_button_unchecked';
  });
</script>
```

## 设计与实现来源 {#sources}

- 保留 [MDUI 2 Card](https://github.com/zdhxiong/mdui/blob/v2/packages/mdui/src/components/card/index.ts) 的三种外观、链接和涟漪。容器颜色、圆角和交互阴影参考 [Google Material Design 3 Cards](https://m3.material.io/components/cards/guidelines) 及 [AndroidX Compose Material 3 Card.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Card.kt)。
- 内容分区参考 [floor/material Card 4b6ed23](https://github.com/floor/material/tree/4b6ed23811ae5abc367683202294ab828a206c2e/src/components/card)。插槽布局、内边距开关和可选中交互由 hybrid-mdui 实现。
