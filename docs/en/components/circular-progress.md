# Circular Progress Component

Circular progress indicators show the progress of ongoing tasks.

## Usage {#usage}

Import the component:

```js
import 'mdui/components/circular-progress.js';
```

Import the TypeScript type:

```ts
import type { CircularProgress } from 'mdui/components/circular-progress.js';
```

Example:

```html,example,playgroundId=231
<mdui-circular-progress aria-label="Loading content"></mdui-circular-progress>
```

## Examples {#examples}

### Determinate Progress {#example-value}

By default, the circular progress indicator is in an indeterminate state. To set the current progress, use the `value` attribute. The default maximum progress value is `1`.

```html,example,expandable,playgroundId=232
<mdui-circular-progress value="0.5"></mdui-circular-progress>
```

To set the maximum progress value, use the `max` attribute.

```html,example,expandable,playgroundId=233
<mdui-circular-progress value="30" max="100"></mdui-circular-progress>
```

### Waves and thickness {#appearance}

Add `wavy` for a moving wave and `thick` to increase the stroke from 4px to 8px. You can combine the two attributes. The default diameter is 40px, increasing to 48px for waves or 52px for thick rings.

For indeterminate progress, both flat and wavy rings follow MDUI 2 timing. The outer ring turns clockwise every 1568 ms. During each 1333 ms cycle, the leading end extends in the first half and the trailing end catches up in the second half. Small button spinners use a flat arc with a transparent track.

```html,example
<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 1rem">
  <mdui-circular-progress aria-label="Loading content"></mdui-circular-progress>
  <mdui-circular-progress wavy aria-label="Loading content"></mdui-circular-progress>
  <mdui-circular-progress thick aria-label="Loading content"></mdui-circular-progress>
  <mdui-circular-progress wavy thick aria-label="Loading content"></mdui-circular-progress>
</div>
```

### Try the indicator {#preview}

Drag the slider to change progress. Remove `value` or set its JavaScript property to `undefined` to show unknown progress. The `show-percentage` attribute (JavaScript property `showPercentage`) only displays a percentage for known progress.

```html,example
<div style="display: grid; gap: 1rem; justify-items: center">
  <mdui-circular-progress wavy show-percentage value="60" max="100" aria-label="Uploading a file"></mdui-circular-progress>
  <mdui-slider value="60" max="100" aria-label="Progress"></mdui-slider>
  <div>
    <mdui-checkbox id="wave" checked>Wavy</mdui-checkbox>
    <mdui-checkbox id="thick">Thick</mdui-checkbox>
    <mdui-checkbox id="unknown">Indeterminate</mdui-checkbox>
  </div>
</div>

<script>
  const progress = document.querySelector('mdui-circular-progress');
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

The indicator and track use the theme’s `primary` and `secondary-container` colors. Override them with `--indicator-color` and `--track-color`. Use `--size` to set the diameter. CSS parts include `indicator`, `track`, and `percentage`.

Set `aria-label` to describe the task. The component uses the `progressbar` role and only sets `aria-valuenow` for determinate progress. With reduced motion enabled, loops show a static frame and known progress updates immediately.

For short waits, consider [Loading Indicator](/en/docs/2/components/loading-indicator).

## Implementation sources {#sources}

Retains the [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/circular-progress) element name and progress properties. Design references include [Material 3 Expressive](https://m3.material.io/components/progress-indicators/guidelines) and [md3.io](https://md3.io/components/progress/). Dimensions and wave styling reference AndroidX Compose Material 3 [ProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ProgressIndicator.kt) and [WavyProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WavyProgressIndicator.kt).

hybrid-mdui converts the [MDUI 2 indeterminate keyframes](https://github.com/zdhxiong/mdui/blob/56a1a1d3a66763aafaf24c357d5a0f9d43c885d0/packages/mdui/src/components/circular-progress/style.less) into SVG arc endpoints using `--mdui-motion-easing-linear` and `--mdui-motion-easing-standard`. The wave is drawn independently of changes in arc length.
