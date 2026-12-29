# 线性进度条组件 LinearProgress

线性进度条是一种横向的指示器，用于向用户展示任务的执行进度，如数据加载或表单提交等。

## 使用方法 {#usage}

按需导入组件：

```js
import 'mdui/components/linear-progress.js';
```

按需导入组件的 TypeScript 类型：

```ts
import type { LinearProgress } from 'mdui/components/linear-progress.js';
```

使用示例：

```html,example,playgroundId=279
<mdui-linear-progress aria-label="加载内容"></mdui-linear-progress>
```

## 示例 {#examples}

### 设定进度 {#example-value}

线性进度条默认为不确定的进度，你可以通过 `value` 属性来设定当前的进度，默认的进度最大值为 `1`。

```html,example,expandable,playgroundId=280
<mdui-linear-progress value="0.5"></mdui-linear-progress>
```

你也可以通过 `max` 属性来设定进度的最大值。

```html,example,expandable,playgroundId=281
<mdui-linear-progress value="30" max="100"></mdui-linear-progress>
```

### 波浪和粗细 {#appearance}

添加 `wavy` 启用波浪动画，添加 `thick` 将线宽从 4px 加粗到 8px。两个属性可以组合使用。确定进度时，轨道末端的圆点标记终点。使用从右向左的书写方向时，进度也会从右向左移动。默认高度为 4px，加粗为 8px，波浪样式分别为 10px 和 14px。

```html,example
<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 1rem">
  <mdui-linear-progress aria-label="加载内容"></mdui-linear-progress>
  <mdui-linear-progress wavy aria-label="加载内容"></mdui-linear-progress>
  <mdui-linear-progress thick aria-label="加载内容"></mdui-linear-progress>
  <mdui-linear-progress wavy thick aria-label="加载内容"></mdui-linear-progress>
</div>
```

### 试用进度条 {#preview}

进度条始终占满容器宽度。切换到不确定状态时，百分比隐藏，轨道填满原先显示百分比的空间。

拖动滑块调整进度。移除 `value` 或将 JavaScript 属性设为 `undefined` 后，进度条切换为不确定状态。`show-percentage`（JavaScript 属性 `showPercentage`）只在进度确定时显示百分比。

```html,example
<div style="display: grid; gap: 1rem; justify-items: center">
  <mdui-linear-progress wavy show-percentage value="60" max="100" aria-label="上传文件"></mdui-linear-progress>
  <mdui-slider value="60" max="100" aria-label="进度"></mdui-slider>
  <div>
    <mdui-checkbox id="wave" checked>波浪</mdui-checkbox>
    <mdui-checkbox id="thick">加粗</mdui-checkbox>
    <mdui-checkbox id="unknown">不确定</mdui-checkbox>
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

## 样式和可访问性 {#styles}

指示器和轨道分别使用主题的 `primary` 和 `secondary-container`。可通过 `--indicator-color` 和 `--track-color` 覆盖。使用 `--height` 调整整体高度，`--shape-corner` 调整直线进度条的外圆角。可用的 CSS Parts 为 `indicator`、`track`、`stop` 和 `percentage`。

为组件设置描述当前任务的 `aria-label`。组件提供 `progressbar` 语义，只有进度确定时才设置 `aria-valuenow`。系统开启“减少动态效果”时，循环动画停在静态画面，已知进度直接更新。

如果只是短暂等待，也可以使用[加载指示器](/zh-cn/docs/2/components/loading-indicator)。

## 功能来源 {#sources}

沿用 [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/linear-progress) 的组件名称和进度属性。设计参考 [Material 3 Expressive](https://m3.material.io/components/progress-indicators/guidelines) 和 [md3.io](https://md3.io/components/progress/)。尺寸和动画时序参考 AndroidX Compose Material 3 的 [ProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ProgressIndicator.kt) 和 [WavyProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WavyProgressIndicator.kt)。hybrid-mdui 自行实现 SVG 曲线、双段轨道间隙和终点标记。

hybrid-mdui 的自适应宽度修复将 SVG 的绘制尺寸与外层布局分开，参考 [MDN 的 Flex 项目尺寸说明](https://developer.mozilla.org/zh-CN/docs/Web/CSS/flex-basis)。
