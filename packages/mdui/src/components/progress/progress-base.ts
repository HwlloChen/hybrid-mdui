import { property } from 'lit/decorators.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { getDuration } from '@mdui/shared/helpers/motion.js';
import { clamp, progressEasing } from './motion.js';
import type { PropertyValues } from 'lit';

export abstract class ProgressBase<E> extends MduiElement<E> {
  /** 进度的最大值，默认为 `1` */
  @property({ type: Number, reflect: true })
  public max = 1;

  /** 当前进度。未指定或设为 NaN 时处于不确定状态 */
  @property({ type: Number })
  public value?: number;

  protected time = 0;
  protected progress = 0;
  protected indeterminate = true;
  protected standard = clamp;
  private duration = 0;
  private from = 0;
  private target = 0;
  private start = 0;
  private frame = 0;
  private visible = false;
  private observer?: IntersectionObserver;
  private motion?: MediaQueryList;
  private origin = 0;

  protected get animated(): boolean {
    return this.indeterminate;
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    this.origin = performance.now();
    this.standard = progressEasing(this, 'standard');
    this.duration = getDuration(this, 'long2') || 0;
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.motion.addEventListener('change', this.refresh);
    this.observer = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.refresh();
    });
    this.observer.observe(this);
    this.refresh();
  }

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.motion?.removeEventListener('change', this.refresh);
    this.observer?.disconnect();
    this.visible = false;
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    const now = performance.now();
    const reduced = this.motion?.matches;
    this.time = reduced ? 750 : now - this.origin;
    if (!this.hasUpdated || changed.has('value') || changed.has('max')) {
      const max = Number.isFinite(this.max) && this.max > 0 ? this.max : 1;
      const previous = this.indeterminate;
      this.indeterminate = !Number.isFinite(this.value);
      this.target = this.indeterminate ? 0 : clamp(this.value! / max);
      this.from = previous ? this.target : this.progress;
      this.start = now;

      if (!this.hasAttribute('role')) this.setAttribute('role', 'progressbar');
      this.setAttribute('aria-valuemin', '0');
      this.setAttribute('aria-valuemax', String(max));
      if (this.indeterminate) this.removeAttribute('aria-valuenow');
      else
        this.setAttribute(
          'aria-valuenow',
          String(Math.max(0, Math.min(this.value!, max))),
        );
    }
    if (
      this.indeterminate ||
      reduced ||
      !this.visible ||
      now - this.start >= this.duration
    ) {
      this.progress = this.target;
    } else {
      this.progress =
        this.from +
        (this.target - this.from) *
          this.standard((now - this.start) / this.duration);
    }
  }

  protected override updated(): void {
    if (
      !this.frame &&
      this.visible &&
      !this.motion?.matches &&
      (this.animated || this.progress !== this.target)
    ) {
      this.frame = requestAnimationFrame(this.refresh);
    }
  }

  private readonly refresh = (): void => {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    if (this.isConnected) this.requestUpdate();
  };
}
