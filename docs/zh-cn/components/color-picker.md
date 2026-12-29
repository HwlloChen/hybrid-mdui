# 颜色选择器组件 ColorPicker

颜色选择器用于选择不透明的 sRGB 颜色。点击按钮，选色面板会在按钮附近展开。你可以拖动选色区域、调节色相，或直接输入十六进制颜色值。

## 使用方法 {#usage}

按需导入组件：

```js
import 'mdui/components/color-picker.js';
```

按需导入组件的 TypeScript 类型：

```ts
import type { ColorPicker } from 'mdui/components/color-picker.js';
```

以下示例在选色时实时更新图标颜色。也可以在[动态配色](/zh-cn/docs/2/styles/dynamic-color#preview)中试用。

```html,example
<mdui-color-picker label="图标颜色" value="#6750a4"></mdui-color-picker>
<mdui-icon name="favorite" style="color: #6750a4"></mdui-icon>

<script>
  const picker = document.querySelector('mdui-color-picker');
  const icon = document.querySelector('mdui-icon');
  picker.addEventListener('input', () => {
    icon.style.color = picker.value;
  });
</script>
```

## 选择颜色 {#controls}

在选色区域向右拖动增加饱和度，向上拖动增加明度。下方的彩色滑块控制色相。也可以在 HEX 输入框中输入六位十六进制颜色，可省略 `#`。离开输入框时，不完整或无效的输入会恢复为上一次有效的颜色。

点击 HEX 输入框右侧的复制按钮，可复制当前有效的 `#rrggbb` 颜色值。复制成功后按钮会短暂显示对勾，面板保持展开。如果浏览器不允许写入剪贴板，输入框会自动选中颜色值，方便手动复制。

使用 Tab 键切换控件。在选色区域使用左右方向键调整饱和度，上下方向键调整明度，每次调整 1 个百分点，按住 Shift 时每次调整 10 个百分点。在复制按钮上按 Enter 或空格可复制颜色。在输入框中按 Enter、按 Escape 或点击面板外部可关闭面板并保留当前颜色。

## 属性 {#properties}

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string` | `#000000` | 当前颜色，读取时返回小写的 `#rrggbb`。不支持透明度。 |
| `label` | `string` | `''` | 按钮上颜色值前的文字。 |
| `open` | `boolean` | `false` | 是否展开面板。 |
| `disabled` | `boolean` | `false` | 禁用选择器并关闭面板。 |

## 事件 {#events}

- `input` 在用户操作使颜色值发生变化时实时触发。可通过组件的 `value` 读取新颜色。
- `change` 在面板关闭时触发，仅当最终颜色与打开面板时不同时触发一次。

## CSS Parts {#css-parts}

可通过 `::part()` 设置触发按钮 `trigger`、面板 `panel`、选色区域 `plane`、色相滑块 `hue`、HEX 输入框 `hex` 和复制按钮 `copy-button` 的样式。

hybrid-mdui 使用 `--panel-width`、`--plane-height` 和 `--shape-corner` 设置面板宽度、选色区域高度与面板圆角。选色区域默认高 9.375rem（150px），独立页面和 iframe 中使用相同的默认值。

## 功能来源 {#sources}

复用 [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components) 的[下拉组件](/zh-cn/docs/2/components/dropdown)定位面板，使用[按钮](/zh-cn/docs/2/components/button)、[滑块](/zh-cn/docs/2/components/slider)和[文本框](/zh-cn/docs/2/components/text-field)构建界面。hybrid-mdui 自行实现 HSV 与 sRGB 的转换、二维选色、键盘操作和颜色事件。

复制功能使用 MDUI 2 文本框的 `end-icon` 插槽和[图标按钮](/zh-cn/docs/2/components/button-icon)。图标来自 [Material Design Icons SVG 0.14.15](https://www.npmjs.com/package/@material-design-icons/svg/v/0.14.15)，由仓库的共享图标脚本生成。hybrid-mdui 通过浏览器的 [Clipboard API](https://developer.mozilla.org/zh-CN/docs/Web/API/Clipboard/writeText) 实现复制，并在写入失败时调用文本框的 `select()`。
