# getColorFromImage Function

The `getColorFromImage` function extracts the dominant color from an image. You can use the extracted color with the [`setColorScheme`](/en/docs/2/functions/setColorScheme) function to create [dynamic color](/en/docs/2/styles/dynamic-color) schemes.

Google Material Color Utilities handles quantization and ranking. The candidate API and sampling limit are implemented in hybrid-mdui. [Implementation sources](/en/docs/2/styles/dynamic-color#sources)

## Usage {#usage}

Import the function:

```js
import { getColorFromImage } from 'mdui/functions/getColorFromImage.js';
```

Example:

```js
const image = new Image();
image.src = 'demo.png';

getColorFromImage(image).then((color) => {
  console.log(color);
});
```

## API {#api}

<pre><code class="nohighlight">getColorFromImage(image: string | HTMLImageElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLImageElement&gt;): Promise&lt;string&gt;</code></pre>

This function takes a CSS selector for an `<img>` element, an `HTMLImageElement` object, or a [JQ object](/en/docs/2/functions/jq) representing an `<img>` element as its parameter.

It returns a Promise that resolves to the hexadecimal color value of the dominant color in the image (e.g., `#ff0000`).

### Extract multiple candidates {#candidates}

Omit options for a single hex string. Pass `ImageColorOptions` for a `Promise<string[]>` ranked by suitability for theming. Celebi quantizes up to 128 colors. Score selects candidates using chroma, population and hue separation.

- `desired` is a required positive integer. The result may contain fewer colors.
- `filter` defaults to `true`, excluding low-chroma and low-population colors.
- `fallbackColor` defaults to `#4285f4` when no suitable color remains.
- `maxPixels` optionally limits the number of sampled pixels to a positive integer. The default uses the original resolution.

Only fully opaque pixels count. Use `data-area="x,y,width,height"` for a region in source pixels. For remote images set `crossOrigin` before `src` and use an image server that permits CORS.

```js
import { getColorFromImage, setColorScheme } from 'mdui';

const [seed, secondaryColor] = await getColorFromImage('#wallpaper', {
  desired: 2,
  maxPixels: 65536,
});
setColorScheme(seed, { variant: 'cmf', secondaryColor });
```
