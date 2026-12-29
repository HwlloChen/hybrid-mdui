import { html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { clamp } from './motion.js';
import { ProgressBase } from './progress-base.js';
import type { TemplateResult } from 'lit';

export abstract class TrackProgress<E> extends ProgressBase<E> {
  /** 使用波浪形指示器 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public wavy = false;

  /** 使用加粗的指示器和轨道 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public thick = false;

  /** 在确定进度时显示百分比 */
  @property({
    type: Boolean,
    reflect: true,
    converter: booleanConverter,
    attribute: 'show-percentage',
  })
  public showPercentage = false;

  protected get thickness(): number {
    return this.thick ? 8 : 4;
  }

  protected get amplitude(): number {
    if (!this.wavy) return 0;
    if (this.indeterminate) return 1;
    // 在进度接近两端时逐渐收平，避免波形突然出现或消失。
    return clamp(
      Math.min((this.progress - 0.1) / 0.05, (0.95 - this.progress) / 0.05),
    );
  }

  protected override get animated(): boolean {
    return this.indeterminate || this.amplitude > 0;
  }

  protected renderPercentage(): TemplateResult | typeof nothing {
    return this.showPercentage && !this.indeterminate
      ? html`<span part="percentage" aria-hidden="true"
          >${Math.round(this.progress * 100)}%</span
        >`
      : nothing;
  }
}
