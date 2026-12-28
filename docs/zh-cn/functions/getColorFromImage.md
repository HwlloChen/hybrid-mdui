# getColorFromImage 函数

`getColorFromImage` 函数用于从指定图片中提取主色调。获取主色调后，你可以使用 [`setColorScheme`](/zh-cn/docs/2/functions/setColorScheme) 函数来设置配色方案，从而实现[动态配色](/zh-cn/docs/2/styles/dynamic-color)功能。

图片量化与排序使用 Google Material Color Utilities，候选色接口和采样上限由 hybrid-mdui 实现。 [功能来源](/zh-cn/docs/2/styles/dynamic-color#sources)

## 使用方法 {#usage}

按需导入函数：

```js
import { getColorFromImage } from 'mdui/functions/getColorFromImage.js';
```

使用示例：

```js
const image = new Image();
image.src = 'demo.png';

getColorFromImage(image).then((color) => {
  console.log(color);
});
```

## API {#api}

<pre><code class="nohighlight">getColorFromImage(image: string | HTMLImageElement | <a href="/zh-cn/docs/2/functions/jq">JQ</a>&lt;HTMLImageElement&gt;): Promise&lt;string&gt;</code></pre>

函数接收一个 `<img>` 元素的 CSS 选择器、或 `HTMLImageElement` 对象，或包含 `<img>` 元素的 [JQ 对象](/zh-cn/docs/2/functions/jq) 作为参数。

返回值为 Promise，Promise 的值为图片主色调的十六进制颜色值（如 `#ff0000`）。

### 提取多个候选色 {#candidates}

不传选项时仍返回单个十六进制字符串。传入 `ImageColorOptions` 时返回 `Promise<string[]>`，按适合作为主题种子色的程度排序。Celebi 最多量化出 128 种颜色，Score 综合彩度、占比与色相间距选择候选色。

- `desired` 必填，正整数。指定候选色数量上限，实际数量可能更少。
- `filter` 默认为 `true`，过滤低彩度或占比很小的颜色。
- `fallbackColor` 默认为 `#4285f4`，在没有合适颜色时使用。
- `maxPixels` 可选，正整数。限制大图的采样像素数，默认按原图取色。

函数只统计完全不透明的像素。可用 `data-area="x,y,width,height"` 指定原图中的矩形区域。跨域图片需在设置 `src` 前设置 `crossOrigin`，且图片服务器须允许跨域读取。

```js
import { getColorFromImage, setColorScheme } from 'mdui';

const [seed, secondaryColor] = await getColorFromImage('#wallpaper', {
  desired: 2,
  maxPixels: 65536,
});
setColorScheme(seed, { variant: 'cmf', secondaryColor });
```
