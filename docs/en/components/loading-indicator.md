# Loading Indicator Component

Use a loading indicator for short waits such as refreshing a list. Waits under 200 ms rarely need an indicator. For waits over five seconds or a transition from unknown to known progress, use [Linear Progress](/en/docs/2/components/linear-progress) or [Circular Progress](/en/docs/2/components/circular-progress).

## Usage {#usage}

```js
import 'mdui/components/loading-indicator.js';
```

```ts
import type { LoadingIndicator } from 'mdui/components/loading-indicator.js';
```

The indicator cycles through seven shapes. Add `contained` to display a circular background for contrast over images or other content.

```html,example
<mdui-loading-indicator aria-label="Loading content"></mdui-loading-indicator>
<mdui-loading-indicator contained aria-label="Loading content"></mdui-loading-indicator>
```

## Determinate progress {#value}

Set `value` to morph from a circle to a ten-point soft burst as progress increases. The default `max` is `1`. Drag the slider to explore the transition.

```html,example
<mdui-loading-indicator contained value="60" max="100" aria-label="Loading content"></mdui-loading-indicator>
<mdui-slider value="60" max="100" aria-label="Progress"></mdui-slider>

<script>
  const indicator = document.querySelector('mdui-loading-indicator');
  const slider = document.querySelector('mdui-slider');
  slider.addEventListener('input', () => {
    indicator.value = slider.value;
  });
</script>
```

## Size and color {#styles}

Set `--size` to scale the indicator. The default size is 3rem (48px) with a 38/48 shape-to-container ratio. Keep it between 24px and 240px. Set `--indicator-color` and `--container-color` for the shape and container. Use `::part(indicator)` to style the SVG shape.

```html,example
<mdui-loading-indicator style="--size: 1.5rem" aria-label="Loading content"></mdui-loading-indicator>
<mdui-loading-indicator contained style="--size: 4.5rem; --indicator-color: rgb(var(--mdui-color-on-tertiary-container)); --container-color: rgb(var(--mdui-color-tertiary-container))" aria-label="Loading content"></mdui-loading-indicator>
```

Set `aria-label` to describe the task. The component uses the `progressbar` role and only sets `aria-valuenow` for determinate progress. With reduced motion enabled, loops show a static frame and known progress updates immediately.

## Implementation sources {#sources}

Sizing and usage follow [Material 3 Expressive](https://m3.material.io/components/loading-indicator/guidelines), with examples inspired by [md3.io](https://md3.io/components/loading-indicator/). The shape order, 650ms interval, spring parameters and rotation timing follow AndroidX Compose Material 3 [LoadingIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt) and [MaterialShapes.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt). hybrid-mdui approximates the contours with polar sampling and SVG interpolation.
