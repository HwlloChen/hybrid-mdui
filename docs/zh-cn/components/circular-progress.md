# 环形进度条组件 CircularProgress

环形进度条是一个用于显示任务进度的圆形组件，例如数据加载或表单提交等。

## 使用方法 {#usage}

按需导入组件：

```js
import 'mdui/components/circular-progress.js';
```

按需导入组件的 TypeScript 类型：

```ts
import type { CircularProgress } from 'mdui/components/circular-progress.js';
```

使用示例：

```html,example,playgroundId=231
<mdui-circular-progress aria-label="加载内容"></mdui-circular-progress>
```

## 示例 {#examples}

### 固定进度 {#example-value}

环形进度条默认为不确定的进度，可以通过 `value` 属性设置当前进度，默认进度最大值为 `1`。

```html,example,expandable,playgroundId=232
<mdui-circular-progress value="0.5"></mdui-circular-progress>
```

可以通过 `max` 属性设置进度的最大值。

```html,example,expandable,playgroundId=233
<mdui-circular-progress value="30" max="100"></mdui-circular-progress>
```

### 波浪和粗细 {#appearance}

添加 `wavy` 启用波浪动画，添加 `thick` 将线宽从 4px 加粗到 8px。两个属性可以组合使用。默认直径为 40px，波浪样式为 48px，加粗为 52px。

未指定进度时，普通和波浪圆环都沿用 MDUI 2 的旋转节奏。外圈每 1568 毫秒顺时针旋转一圈，圆弧每 1333 毫秒完成一次伸缩。前半段弧头向前延伸，后半段弧尾追上。小尺寸按钮中的加载圆环保持平滑，并隐藏轨道。

```html,example
<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 1rem">
  <mdui-circular-progress aria-label="加载内容"></mdui-circular-progress>
  <mdui-circular-progress wavy aria-label="加载内容"></mdui-circular-progress>
  <mdui-circular-progress thick aria-label="加载内容"></mdui-circular-progress>
  <mdui-circular-progress wavy thick aria-label="加载内容"></mdui-circular-progress>
</div>
```

### 试用进度条 {#preview}

拖动滑块调整进度。移除 `value` 或将 JavaScript 属性设为 `undefined` 后，进度条切换为不确定状态。`show-percentage`（JavaScript 属性 `showPercentage`）只在进度确定时显示百分比。

```html,example
<div style="display: grid; gap: 1rem; justify-items: center">
  <mdui-circular-progress wavy show-percentage value="60" max="100" aria-label="上传文件"></mdui-circular-progress>
  <mdui-slider value="60" max="100" aria-label="进度"></mdui-slider>
  <div>
    <mdui-checkbox id="wave" checked>波浪</mdui-checkbox>
    <mdui-checkbox id="thick">加粗</mdui-checkbox>
    <mdui-checkbox id="unknown">不确定</mdui-checkbox>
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

## 样式和可访问性 {#styles}

指示器和轨道分别使用主题的 `primary` 和 `secondary-container`。可通过 `--indicator-color` 和 `--track-color` 覆盖。用 `--size` 设置直径。可用的 CSS Parts 为 `indicator`、`track` 和 `percentage`。

为组件设置描述当前任务的 `aria-label`。组件提供 `progressbar` 语义，只有进度确定时才设置 `aria-valuenow`。系统开启“减少动态效果”时，循环动画停在静态画面，已知进度直接更新。

如果只是短暂等待，也可以使用[加载指示器](/zh-cn/docs/2/components/loading-indicator)。

## 功能来源 {#sources}

沿用 [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/circular-progress) 的组件名称和进度属性。设计参考 [Material 3 Expressive](https://m3.material.io/components/progress-indicators/guidelines) 和 [md3.io](https://md3.io/components/progress/)。尺寸和波浪样式参考 AndroidX Compose Material 3 的 [ProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ProgressIndicator.kt) 和 [WavyProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WavyProgressIndicator.kt)。

hybrid-mdui 将 [MDUI 2 的不确定状态动画关键帧](https://github.com/zdhxiong/mdui/blob/56a1a1d3a66763aafaf24c357d5a0f9d43c885d0/packages/mdui/src/components/circular-progress/style.less) 换算为 SVG 圆弧的起止角度，复用 `--mdui-motion-easing-linear` 和 `--mdui-motion-easing-standard`。波形由 hybrid-mdui 绘制，波峰位置独立于弧长变化。
