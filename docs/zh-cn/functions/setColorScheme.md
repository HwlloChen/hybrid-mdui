# setColorScheme 函数

`setColorScheme` 函数用于根据提供的十六进制颜色值，设置配色方案。

配色方案的设置会影响到页面中的所有 mdui 组件。详见 [动态配色](/zh-cn/docs/2/styles/dynamic-color)。

方案和对比度使用 Google Material Color Utilities，作用域和 CSS 变量沿用 MDUI 2。 [功能来源](/zh-cn/docs/2/styles/dynamic-color#sources)

## 使用方法 {#usage}

按需导入函数：

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';
```

使用示例：

```js
setColorScheme('#ff0000');
```

## API {#api}

<pre><code class="nohighlight">setColorScheme(color: string, options?: <a href="#api-options">ColorSchemeOptions</a>): void;</code></pre>

### ColorSchemeOptions {#api-options}

<table>
  <thead>
    <tr>
      <th>属性名</th>
      <th>类型</th>
      <th>默认值</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-target">
      <td><a href="#options-target"><code>target</code></a></td>
      <td><code>string | HTMLElement | <a href="/zh-cn/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;</code></td>
      <td><code>document.documentElement</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>要设置配色方案的元素。值可以是 CSS 选择器、DOM 元素、或 <a href="/zh-cn/docs/2/functions/jq">JQ 对象</a>。若设置了该参数，则配色方案仅在指定元素内生效。</p>
        <p>默认为 <code>document.documentElement</code>，即 <code>&lt;html&gt;</code> 元素，在整个页面生效。</p>
      </td>
    </tr>
    <tr id="options-variant">
      <td><a href="#options-variant"><code>variant</code></a></td>
      <td><code>string</code></td>
      <td><code>'tonal-spot'</code></td>
    </tr>
    <tr>
      <td colspan="3">配色方案。可选值与规范版本见下表。</td>
    </tr>
    <tr id="options-specVersion">
      <td><a href="#options-specVersion"><code>specVersion</code></a></td>
      <td><code>'2021' | '2025' | '2026'</code></td>
      <td><code>'2026'</code></td>
    </tr>
    <tr>
      <td colspan="3">请求的规范版本，实际使用该方案和平台支持的版本。</td>
    </tr>
    <tr id="options-platform">
      <td><a href="#options-platform"><code>platform</code></a></td>
      <td><code>'phone' | 'watch'</code></td>
      <td><code>'phone'</code></td>
    </tr>
    <tr>
      <td colspan="3">使用手机或手表的配色规则。</td>
    </tr>
    <tr id="options-contrastLevel">
      <td><a href="#options-contrastLevel"><code>contrastLevel</code></a></td>
      <td><code>number</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td colspan="3">连续对比度。-1 最低，0 标准，0.5 中等增强，1 最高。超出范围会抛出 RangeError。</td>
    </tr>
    <tr id="options-secondaryColor">
      <td><a href="#options-secondaryColor"><code>secondaryColor</code></a></td>
      <td><code>string</code></td>
      <td><code>-</code></td>
    </tr>
    <tr>
      <td colspan="3">仅用于 cmf 或 watch 平台的 content，影响第三色板。其他组合会抛出 RangeError。</td>
    </tr>
    <tr id="options-customColors">
      <td><a href="#options-customColors"><code>customColors</code></a></td>
      <td><code><a href="#api-custom-color">CustomColor</a>[]</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">自定义颜色数组。使用方法请参见 <a href="/zh-cn/docs/2/styles/dynamic-color#color-scheme">动态配色</a> 章节。</td>
    </tr>
  </tbody>
</table>

### 方案与规范版本 {#variants}

| variant | 默认生效的规范 |
| --- | --- |
| `tonal-spot`、`expressive`、`vibrant`、`neutral` | 2025 |
| `cmf` | 仅 2026，指定其他版本会报错 |
| `content` | 手机 2021，手表 2025 |
| `monochrome`、`fidelity`、`rainbow`、`fruit-salad` | 2021 |

`expressive` 是一种配色方案。Material 3 Expressive 的动态配色规范也适用于其他方案。除 CMF 外，显式传入 `'2021'` 可使用旧版动态配色规则。旧项目不传选项时仍可直接调用，颜色值会随算法升级而改变。

种子色支持 RGB、RRGGBB、AARRGGBB，可省略 `#`。透明度会被忽略。

### CustomColor {#api-custom-color}

<table>
  <thead>
    <tr>
      <th>属性名</th>
      <th>类型</th>
      <th>默认值</th>
    </tr>
  </thead>
  <tbody>
    <tr id="custom-color-name">
      <td><a href="#custom-color-name"><code>name</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">自定义颜色名。</td>
    </tr>
    <tr id="custom-color-value">
      <td><a href="#custom-color-value"><code>value</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">自定义十六进制颜色值，如 <code>#f82506</code>。</td>
    </tr>
    <tr id="custom-color-blend">
      <td><a href="#custom-color-blend"><code>blend</code></a></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td colspan="3">默认先与主种子色协调色相。设为 false 时直接将 value 作为自定义组的种子色，仍应用所选方案和对比度。</td>
    </tr>
  </tbody>
</table>
