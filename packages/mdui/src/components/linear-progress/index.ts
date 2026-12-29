import { html } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import { linearSegments, clamp, progressEasing } from '../progress/motion.js';
import { TrackProgress } from '../progress/track-progress.js';
import { style } from './style.js';
import type { CSSResultGroup, TemplateResult } from 'lit';

/**
 * @summary 线性进度条组件
 *
 * ```html
 * <mdui-linear-progress wavy></mdui-linear-progress>
 * ```
 *
 * @cssprop --indicator-color - 指示器颜色
 * @cssprop --track-color - 轨道颜色
 * @cssprop --height - 进度条高度
 * @csspart indicator - 指示器
 * @csspart track - 轨道
 * @csspart stop - 终点标记
 * @csspart percentage - 百分比
 * @cssprop --shape-corner - 进度条的外圆角
 */
@customElement('mdui-linear-progress')
export class LinearProgress extends TrackProgress<LinearProgressEventMap> {
  public static override styles: CSSResultGroup = [componentStyle, style];

  @state() private aspectRatio = 60;
  private accelerate = clamp;
  private resize?: ResizeObserver;

  private get heightInUnits(): number {
    return this.thickness + (this.wavy ? 6 : 0);
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    this.accelerate = progressEasing(this, 'emphasized-accelerate');
    this.updateComplete.then(() => {
      if (!this.isConnected || this.resize) return;
      this.resize = new ResizeObserver(([{ contentRect }]) => {
        if (contentRect.height > 0) {
          this.aspectRatio = contentRect.width / contentRect.height;
        }
      });
      this.resize.observe(this.renderRoot.querySelector('svg')!);
    });
  }

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resize?.disconnect();
    this.resize = undefined;
  }

  protected override render(): TemplateResult {
    const stroke = this.thickness;
    const height = this.heightInUnits;
    const width = Math.max(this.aspectRatio * height, stroke);
    const radius = stroke / 2;
    const y = height / 2;
    const ranges = this.indeterminate
      ? linearSegments(this.time, this.accelerate)
      : [[0, this.progress]];
    const gap = stroke + 4;
    let track = '';
    let active = '';
    let cursor = radius;
    for (const [start, end] of ranges) {
      if (end <= start) continue;
      const x1 = radius + start * (width - stroke);
      const x2 = radius + end * (width - stroke);
      const space = Math.min(gap, x2 - x1);
      if (x1 - space > cursor) track += `M${cursor} ${y}H${x1 - space}`;
      active += this.segment(x1, x2, y);
      cursor = x2 + space;
    }
    if (cursor < width - radius) track += `M${cursor} ${y}H${width - radius}`;
    return html`<svg
        aria-hidden="true"
        viewBox="0 0 ${width} ${height}"
        preserveAspectRatio="none"
        stroke-width=${stroke}
      >
        <path part="track" d=${track}></path>
        <path part="indicator" d=${active}></path>
        <circle
          part="stop"
          cx=${width - radius}
          cy=${y}
          r=${this.indeterminate ? 0 : 2}
        ></circle></svg
      >${this.renderPercentage()}`;
  }

  // 按固定空间波长取样，改变进度时只移动端点，不拉伸波形。
  private segment(start: number, end: number, y: number): string {
    const amplitude = 3 * this.amplitude;
    if (!amplitude) return `M${start} ${y}H${end}`;
    const wavelength = this.indeterminate ? 20 : 40;
    const frequency = (2 * Math.PI) / wavelength;
    const offset = ((this.time % 1000) * 2 * Math.PI) / 1000;
    // 用正弦曲线的位置和斜率构造三次贝塞尔，每段最多四分之一波长。
    let x = start;
    let angle = frequency * x - offset;
    let v = y + amplitude * Math.sin(angle);
    let d = `M${x} ${v}`;
    while (x < end) {
      const next = Math.min(x + wavelength / 4, end);
      const dx = (next - x) / 3;
      const slope = amplitude * frequency * dx;
      d += `C${x + dx} ${v + slope * Math.cos(angle)} `;
      x = next;
      angle = frequency * x - offset;
      v = y + amplitude * Math.sin(angle);
      d += `${x - dx} ${v - slope * Math.cos(angle)} ${x} ${v}`;
    }
    return d;
  }
}

export interface LinearProgressEventMap {}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-linear-progress': LinearProgress;
  }
}
