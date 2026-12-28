# setColorScheme Function

The `setColorScheme` function sets the color scheme for the current page or a specific element based on a provided hexadecimal color value.

This function affects all mdui components on the page. For more information, refer to the [Dynamic Color](/en/docs/2/styles/dynamic-color) section.

Variants and contrast use Google Material Color Utilities. Scoping and CSS variables follow MDUI 2. [Implementation sources](/en/docs/2/styles/dynamic-color#sources)

## Usage {#usage}

Import the function:

```js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';
```

Example:

```js
setColorScheme('#ff0000');
```

## API {#api}

<pre><code class="nohighlight">setColorScheme(color: string, options?: <a href="#api-options">ColorSchemeOptions</a>): void;</code></pre>

### ColorSchemeOptions {#api-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-target">
      <td><a href="#options-target"><code>target</code></a></td>
      <td><code>string | HTMLElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;</code></td>
      <td><code>document.documentElement</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The element to which the color scheme should be applied. The value can be a CSS selector, a DOM element, or a <a href="/en/docs/2/functions/jq">JQ object</a>. If this parameter is set, the color scheme will only take effect within the specified element.</p>
        <p>The default value is <code>document.documentElement</code>, which refers to the <code>&lt;html&gt;</code> element and affects the entire page.</p>
      </td>
    </tr>
    <tr id="options-variant">
      <td><a href="#options-variant"><code>variant</code></a></td>
      <td><code>string</code></td>
      <td><code>'tonal-spot'</code></td>
    </tr>
    <tr>
      <td colspan="3">See the variant and specification table below.</td>
    </tr>
    <tr id="options-specVersion">
      <td><a href="#options-specVersion"><code>specVersion</code></a></td>
      <td><code>'2021' | '2025' | '2026'</code></td>
      <td><code>'2026'</code></td>
    </tr>
    <tr>
      <td colspan="3">Requested version. MCU selects the supported version for each variant and platform.</td>
    </tr>
    <tr id="options-platform">
      <td><a href="#options-platform"><code>platform</code></a></td>
      <td><code>'phone' | 'watch'</code></td>
      <td><code>'phone'</code></td>
    </tr>
    <tr>
      <td colspan="3">Use phone or watch color rules.</td>
    </tr>
    <tr id="options-contrastLevel">
      <td><a href="#options-contrastLevel"><code>contrastLevel</code></a></td>
      <td><code>number</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td colspan="3">Continuous contrast from -1 (minimum) through 0 (standard) and 0.5 (medium) to 1 (maximum). Out-of-range values throw a RangeError.</td>
    </tr>
    <tr id="options-secondaryColor">
      <td><a href="#options-secondaryColor"><code>secondaryColor</code></a></td>
      <td><code>string</code></td>
      <td><code>-</code></td>
    </tr>
    <tr>
      <td colspan="3">Second seed for cmf or watch content. It influences the tertiary palette. Other combinations throw a RangeError.</td>
    </tr>
    <tr id="options-customColors">
      <td><a href="#options-customColors"><code>customColors</code></a></td>
      <td><code><a href="#api-custom-color">CustomColor</a>[]</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">An array of custom colors. For usage, please refer to the <a href="/en/docs/2/styles/dynamic-color#color-scheme">Dynamic Color</a> section.</td>
    </tr>
  </tbody>
</table>

### Variants and specification versions {#variants}

| variant | Effective default specification |
| --- | --- |
| `tonal-spot`, `expressive`, `vibrant`, `neutral` | 2025 |
| `cmf` | 2026 only. Other versions throw an error. |
| `content` | 2021 on phones, 2025 on watches |
| `monochrome`, `fidelity`, `rainbow`, `fruit-salad` | 2021 |

The `expressive` variant is one of several styles covered by Material 3 Expressive dynamic color. Request `'2021'` for the older dynamic rules on any variant except CMF. Existing one-argument calls still work. Generated colors change with the updated algorithm.

Seeds accept RGB, RRGGBB or AARRGGBB with an optional `#`. Alpha is ignored.

### CustomColor {#api-custom-color}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="custom-color-name">
      <td><a href="#custom-color-name"><code>name</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The name of the custom color.</td>
    </tr>
    <tr id="custom-color-value">
      <td><a href="#custom-color-value"><code>value</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The hexadecimal value of the custom color, such as <code>#f82506</code>.</td>
    </tr>
    <tr id="custom-color-blend">
      <td><a href="#custom-color-blend"><code>blend</code></a></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td colspan="3">Harmonize the hue with the main seed. With false, value directly seeds the custom group. The selected variant and contrast still apply.</td>
    </tr>
  </tbody>
</table>
