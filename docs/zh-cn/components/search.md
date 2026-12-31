# 搜索组件 Search

搜索栏聚焦后展开建议或自定义结果。试试输入「湖」或用方向键选择目的地。

## 使用方法 {#usage}

```js
import 'mdui/components/search.js';
```

```ts
import type { Search, SearchSuggestion } from 'mdui/components/search.js';
```

```html,example,expandable
<mdui-search placeholder="搜索目的地" empty-text="没有匹配的目的地"></mdui-search>
<p><output></output></p>

<script>
  const search = document.querySelector('mdui-search');
  const output = document.querySelector('output');
  search.suggestions = [
    { text: '西湖', supportingText: '杭州', group: '最近搜索', icon: 'history' },
    { text: '千岛湖', group: '推荐', icon: 'place' },
    { text: '黄山', group: '推荐', icon: 'place' }
  ];
  search.addEventListener('suggestion-select', (event) => {
    output.value = event.detail.suggestion.text;
  });
  search.addEventListener('submit', (event) => {
    output.value = event.detail.value;
  });
  search.addEventListener('clear', () => { output.value = ''; });
</script>
```

通过 JavaScript 设置 `suggestions`，可以混用字符串和对象。`text` 是显示文本，`value` 是选中后填入的值，省略时使用 `text`。`icon` 使用 MDUI 图标名。相邻且 `group` 相同的建议共用一个小标题。

↑ 和 ↓ 移动高亮。按 Enter 选择高亮项，未高亮时提交非空查询。输入法组词期间不会提交。按 Esc 或返回按钮收起。调用 `event.preventDefault()` 可在 `submit` 后保持展开。设置 `name` 后，表单会包含当前值。

## 布局 {#layouts}

默认的 `variant="contained"` 让搜索栏与结果区各自保持圆角。`divided` 在同一容器内用分隔线区分两者。`view-mode="auto"` 在小屏上全屏显示，在较宽的屏幕上停靠。也可指定 `docked` 或 `fullscreen`。示例中的全屏范围是预览窗口。

```html,example,expandable
<mdui-search variant="divided" view-mode="fullscreen" placeholder="搜索文件">
  <mdui-avatar slot="actions">M</mdui-avatar>
</mdui-search>
<script>
  document.querySelector('mdui-search').suggestions = ['Notes.md', 'Travel.pdf', 'Lake.jpg'];
</script>
```

## 自定义结果 {#results}

默认按 `text`、`supportingText` 和 `value` 进行不区分大小写的子串匹配。使用服务端结果时，设置 `filter="false"`，在 `input` 后用新数组替换 `suggestions`。省略 `suggestions` 时，默认插槽由应用自行渲染和处理交互。

```html,example,expandable
<mdui-search view-mode="docked" placeholder="搜索或选择标签">
  <mdui-list>
    <mdui-list-item icon="star">收藏</mdui-list-item>
    <mdui-list-item icon="schedule">最近</mdui-list-item>
  </mdui-list>
</mdui-search>
<script>
  const search = document.querySelector('mdui-search');
  search.querySelectorAll('mdui-list-item').forEach((item) => {
    item.onclick = () => {
      search.value = item.textContent;
      search.collapse();
    };
  });
</script>
```

## 设计与实现来源 {#sources}

- 外观与布局参考 [Google Material Design 3 Search](https://m3.material.io/components/search/guidelines) 及 AndroidX Compose Material 3 的 Expressive 搜索实现 [SearchBar.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SearchBar.kt)。
- 交互、两种变体和建议项结构移植改编自 [next.md3.io Search](https://next.md3.io/components/search/) · [floor/material 4b6ed23](https://github.com/floor/material/tree/4b6ed23811ae5abc367683202294ab828a206c2e/src/components/search)（MIT，许可见 `LICENSE.floor`）。hybrid-mdui 使用 Lit、MDUI 列表及图标按钮实现 Web Component，并增加本地筛选、表单关联和插槽。
