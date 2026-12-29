# 加载指示器组件 LoadingIndicator

加载指示器适用于刷新列表等短暂等待。预计不到 200 毫秒时通常无需显示。等待超过 5 秒，或需要从未知进度切换到已知进度时，建议使用[线性进度条](/zh-cn/docs/2/components/linear-progress)或[环形进度条](/zh-cn/docs/2/components/circular-progress)。

## 使用方法 {#usage}

```js
import 'mdui/components/loading-indicator.js';
```

```ts
import type { LoadingIndicator } from 'mdui/components/loading-indicator.js';
```

默认在七种形状间循环变换。叠放在图片或其他内容上时，添加 `contained` 属性显示圆形容器，增强对比度。

```html,example
<mdui-loading-indicator aria-label="加载内容"></mdui-loading-indicator>
<mdui-loading-indicator contained aria-label="加载内容"></mdui-loading-indicator>
```

## 设定进度 {#value}

设置 `value` 后，形状会随进度从圆形逐渐变为十角星芒。默认 `max` 为 `1`。拖动滑块查看形状变化。

```html,example
<mdui-loading-indicator contained value="60" max="100" aria-label="加载内容"></mdui-loading-indicator>
<mdui-slider value="60" max="100" aria-label="进度"></mdui-slider>

<script>
  const indicator = document.querySelector('mdui-loading-indicator');
  const slider = document.querySelector('mdui-slider');
  slider.addEventListener('input', () => {
    indicator.value = slider.value;
  });
</script>
```

## 尺寸和颜色 {#styles}

通过 `--size` 设置组件尺寸。默认宽高为 3rem（48px），图形直径为容器的 38/48。建议在 24px 到 240px 之间缩放。通过 `--indicator-color` 和 `--container-color` 设置图形与容器颜色，`::part(indicator)` 对应 SVG 图形。

```html,example
<mdui-loading-indicator style="--size: 1.5rem" aria-label="加载内容"></mdui-loading-indicator>
<mdui-loading-indicator contained style="--size: 4.5rem; --indicator-color: rgb(var(--mdui-color-on-tertiary-container)); --container-color: rgb(var(--mdui-color-tertiary-container))" aria-label="加载内容"></mdui-loading-indicator>
```

为组件设置描述当前任务的 `aria-label`。组件提供 `progressbar` 语义，只有进度确定时才设置 `aria-valuenow`。系统开启“减少动态效果”时，循环动画停在静态画面，已知进度直接更新。

## 功能来源 {#sources}

尺寸和场景参考 [Material 3 Expressive](https://m3.material.io/components/loading-indicator/guidelines)，交互示例参考 [md3.io](https://md3.io/components/loading-indicator/)。形状顺序、650ms 变形间隔、弹簧参数和旋转周期参考 AndroidX Compose Material 3 的 [LoadingIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt) 和 [MaterialShapes.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt)。hybrid-mdui 自行用极坐标采样和 SVG 插值近似这些轮廓。
