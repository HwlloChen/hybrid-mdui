import { html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import { circularMotion, clamp, progressEasing } from '../progress/motion.js';
import { TrackProgress } from '../progress/track-progress.js';
import { style } from './style.js';
import type { CSSResultGroup, TemplateResult } from 'lit';

const turn = 2 * Math.PI;

// 从正上方顺时针绘制。整圆分成两段，避免 SVG 将重合的起止点解释为空路径。
function arc(radius: number, start: number, end: number): string {
  if (end <= start) return '';
  const point = (t: number) =>
    `${radius * Math.sin(t * turn)} ${-radius * Math.cos(t * turn)}`;
  const a = `A${radius} ${radius} 0 0 1 `;
  return `M${point(start)}${a}${point((start + end) / 2)}${a}${point(end)}`;
}

/**
 * @summary 环形进度条组件
 *
 * ```html
 * <mdui-circular-progress wavy></mdui-circular-progress>
 * ```
 *
 * @cssprop --indicator-color - 指示器颜色
 * @cssprop --size - 圆环直径
 * @csspart indicator - 指示器
 * @csspart track - 轨道
 * @csspart percentage - 百分比
 * @cssprop --track-color - 轨道的描边颜色
 */
@customElement('mdui-circular-progress')
export class CircularProgress extends TrackProgress<CircularProgressEventMap> {
  public static override styles: CSSResultGroup = [componentStyle, style];

  private linear = clamp;

  public override connectedCallback(): void {
    super.connectedCallback();
    this.linear = progressEasing(this, 'linear');
  }

  protected override render(): TemplateResult {
    const size = this.thick ? 52 : this.wavy ? 48 : 40;
    const outer = (size - this.thickness) / 2;
    const radius = outer - (this.wavy ? 1.6 : 0);
    const { rotation, start, end } = this.indeterminate
      ? circularMotion(this.time, this.standard, this.linear)
      : { rotation: 0, start: 0, end: this.progress };
    const sweep = end - start;
    // 最短弧仅 10°，仍需为两端的圆头留出完整间距。
    const spacing = (4 + this.thickness) / (radius * turn);
    const gap = this.indeterminate ? spacing : Math.min(sweep, spacing);
    // 轨道缩成不足一个圆头时逐渐淡出，避免在最长弧附近闪烁。
    const trackOpacity = Math.min(
      1,
      Math.max(0, ((1 - sweep - 2 * gap) * radius * turn) / this.thickness),
    );
    const active =
      this.amplitude > 0
        ? this.wave(radius, start, end)
        : arc(radius, start, end);
    return html`<svg
        aria-hidden="true"
        viewBox="${-size / 2} ${-size / 2} ${size} ${size}"
        stroke-width=${this.thickness}
      >
        <g transform="rotate(${rotation})">
          <path
            part="track"
            opacity=${trackOpacity}
            d=${arc(radius, end + gap, start + 1 - gap)}
          ></path>
          <path part="indicator" d=${active}></path>
        </g></svg
      >${this.renderPercentage()}`;
  }

  private wave(radius: number, start: number, end: number): string {
    // 波峰沿整个圆周均匀分布。相位独立于弧长，穿过 12 点时始终连续。
    const count = Math.round((turn * (radius + 1.6)) / 15);
    const phase = (this.time % 1000) / 1000;
    const amplitude = 1.6 * this.amplitude;
    const steps = count * 16;
    let d = '';
    // 固定采样点相对于外圈的位置，避免弧尾追赶时拖动整段波形。
    const first = Math.floor(steps * start);
    const last = Math.ceil(steps * end);
    for (let i = first; i <= last; i++) {
      const t = Math.max(start, Math.min(i / steps, end));
      const r = radius + amplitude * Math.sin(turn * (count * t - phase));
      d += `${i === first ? 'M' : 'L'}${(r * Math.sin(turn * t)).toFixed(3)} ${(-r * Math.cos(turn * t)).toFixed(3)}`;
    }
    return d;
  }
}

export interface CircularProgressEventMap {}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-circular-progress': CircularProgress;
  }
}
