# Linear Progress Component

Linear progress indicators are horizontal bars that display the status of ongoing operations, such as data loading or form submission.

## Usage {#usage}

Import the component:

```js
import 'mdui/components/linear-progress.js';
```

Import the TypeScript type:

```ts
import type { LinearProgress } from 'mdui/components/linear-progress.js';
```

Example:

```html,example,playgroundId=279
<mdui-linear-progress aria-label="Loading content"></mdui-linear-progress>
```

## Examples {#examples}

### Determinate Progress {#example-value}

By default, the linear progress indicator is in an indeterminate state. Use the `value` attribute to set the current progress. The default maximum progress value is `1`.

```html,example,expandable,playgroundId=280
<mdui-linear-progress value="0.5"></mdui-linear-progress>
```

Set the maximum progress value with the `max` attribute.

```html,example,expandable,playgroundId=281
<mdui-linear-progress value="30" max="100"></mdui-linear-progress>
```

### Waves and thickness {#appearance}

Add `wavy` for a moving wave and `thick` to increase the stroke from 4px to 8px. You can combine the two attributes. A dot marks the end of the track for known progress. The bar follows the writing direction. The default and thick heights are 4px and 8px, or 10px and 14px with waves.

```html,example
<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 1rem">
  <mdui-linear-progress aria-label="Loading content"></mdui-linear-progress>
  <mdui-linear-progress wavy aria-label="Loading content"></mdui-linear-progress>
  <mdui-linear-progress thick aria-label="Loading content"></mdui-linear-progress>
  <mdui-linear-progress wavy thick aria-label="Loading content"></mdui-linear-progress>
</div>
```

### Try the indicator {#preview}

The bar fills its container. When progress becomes indeterminate, the track takes over the space previously used by the percentage.

Drag the slider to change progress. Remove `value` or set its JavaScript property to `undefined` to show unknown progress. The `show-percentage` attribute (JavaScript property `showPercentage`) only displays a percentage for known progress.

```html,example
<div style="display: grid; gap: 1rem; justify-items: center">
  <mdui-linear-progress wavy show-percentage value="60" max="100" aria-label="Uploading a file"></mdui-linear-progress>
  <mdui-slider value="60" max="100" aria-label="Progress"></mdui-slider>
  <div>
    <mdui-checkbox id="wave" checked>Wavy</mdui-checkbox>
    <mdui-checkbox id="thick">Thick</mdui-checkbox>
    <mdui-checkbox id="unknown">Indeterminate</mdui-checkbox>
  </div>
</div>

<script>
  const progress = document.querySelector('mdui-linear-progress');
  const slider = document.querySelector('mdui-slider');
  const wave = document.querySelector('#wave');
  const thick = document.querySelector('#thick');
  const unknown = document.querySelector('#unknown');

  function update() {
    progress.wavy = wave.checked;
    progress.thick = thick.checked;
    slider.disabled = unknown.checked;
    progress.value = unknown.checked ? undefined : slider.value;
  }

  slider.addEventListener('input', update);
  for (const control of [wave, thick, unknown]) {
    control.addEventListener('change', update);
  }
</script>
```

## Styling and accessibility {#styles}

The indicator and track use the theme’s `primary` and `secondary-container` colors. Override them with `--indicator-color` and `--track-color`. Use `--height` for the overall height and `--shape-corner` for the outer corners of a flat bar. CSS parts include `indicator`, `track`, `stop`, and `percentage`.

Set `aria-label` to describe the task. The component uses the `progressbar` role and only sets `aria-valuenow` for determinate progress. With reduced motion enabled, loops show a static frame and known progress updates immediately.

For short waits, consider [Loading Indicator](/en/docs/2/components/loading-indicator).

## Implementation sources {#sources}

Retains the [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/linear-progress) element name and progress properties. Design references include [Material 3 Expressive](https://m3.material.io/components/progress-indicators/guidelines) and [md3.io](https://md3.io/components/progress/). Dimensions and motion timing reference AndroidX Compose Material 3 [ProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ProgressIndicator.kt) and [WavyProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WavyProgressIndicator.kt). hybrid-mdui implements the SVG curves, track gaps for both segments, and stop marker.

hybrid-mdui separates SVG drawing dimensions from layout sizing. See [MDN on flex item sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-basis).
