import { html } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { breakpoint } from '@mdui/shared/helpers/breakpoint.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import { style } from './style.js';
import type { PropertyValues } from 'lit';

// 交互参考 matraic/m3e SplitPaneElement (c4546d7)，许可见 LICENSE.m3e。
interface Drag {
  id: number;
  origin: number;
  value: number;
  size: number;
}

const clamp = (value: number, min = 0, max = 100) =>
  Math.min(max, Math.max(min, value));

/**
 * @summary 分割面板组件
 * @slot start - 起始面板
 * @slot end - 结束面板
 * @event beforeinput - 用户调整前触发，可通过 preventDefault() 阻止
 * @event input - 用户调整数值时触发
 * @event change - 用户完成调整后触发
 * @csspart start - 起始面板容器
 * @csspart end - 结束面板容器
 * @csspart divider - 可操作的分隔条
 * @csspart handle - 拖动手柄
 * @cssprop --divider-size - 分隔条占用的空间
 * @cssprop --handle-color - 手柄颜色
 * @cssprop --handle-active-color - 手柄激活颜色
 * @cssprop --handle-length - 手柄长度
 * @cssprop --handle-width - 手柄粗细
 */
@customElement('mdui-split-pane')
export class SplitPane extends MduiElement<SplitPaneEventMap> {
  public static override styles = [componentStyle, style];

  /** 起始面板占可用空间的百分比 */
  @property({ type: Number })
  public value = 50;

  /** 最小百分比 */
  @property({ type: Number })
  public min = 0;

  /** 最大百分比 */
  @property({ type: Number })
  public max = 100;

  /** 键盘调整步长 */
  @property({ type: Number })
  public step = 1;

  /** 水平、垂直或根据容器宽度自动排列 */
  @property({ reflect: true })
  public orientation: 'horizontal' | 'vertical' | 'auto' = 'horizontal';

  /** 用空格分隔的吸附位置，支持百分比和像素 */
  @property()
  public detents = '';

  /** 循环切换吸附位置 */
  @property({
    attribute: 'wrap-detents',
    type: Boolean,
    reflect: true,
    converter: booleanConverter,
  })
  public wrapDetents = false;

  /** 是否禁用调整 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public disabled = false;

  /** 分隔条的无障碍名称 */
  @property()
  public label = 'Resize panes';

  /** 自定义读屏百分比说明 */
  @property({ attribute: false })
  public valueFormatter?: (value: number) => string;

  @query('[part="divider"]') private readonly divider!: HTMLElement;
  @state() private compact = false;
  @state() private hasStart = false;
  @state() private hasEnd = false;
  @state() private drag?: Drag;
  private resize?: ResizeObserver;
  private mutations?: MutationObserver;

  /** 当前实际排列方向 */
  public get currentOrientation(): 'horizontal' | 'vertical' {
    return this.orientation === 'vertical' ||
      (this.orientation === 'auto' && this.compact)
      ? 'vertical'
      : 'horizontal';
  }

  private get vertical() {
    return this.currentOrientation === 'vertical';
  }

  private get reversed() {
    return !this.vertical && getComputedStyle(this).direction === 'rtl';
  }

  private get available() {
    return this.vertical
      ? this.divider.parentElement!.clientHeight - this.divider.offsetHeight
      : this.divider.parentElement!.clientWidth - this.divider.offsetWidth;
  }

  private get stops(): number[] {
    if (!this.detents) return [];
    const size = this.divider ? this.available : 0;
    const values = this.detents
      .trim()
      .split(/\s+/)
      .map((token) => {
        if (!/^(?:\d+\.?\d*|\.\d+)(?:px|%)?$/.test(token)) return NaN;
        const n = parseFloat(token);
        return token.endsWith('px') ? (n * 100) / size : n;
      })
      .filter((n) => n >= this.min && n <= this.max);
    return [...new Set(values)].sort((a, b) => a - b);
  }

  /** 将起始面板缩至最小位置 */
  public collapse(): void {
    this.snapToValue(this.min);
  }

  /** 将起始面板展开到最大位置 */
  public expand(): void {
    this.snapToValue(this.max);
  }

  /** 调整至指定百分比或最近的吸附位置 */
  public snapToValue(value: number): void {
    if (Number.isFinite(value)) this.value = this.nearest(value);
  }

  public override connectedCallback() {
    super.connectedCallback();
    this.mutations = new MutationObserver(() => this.checkSlots());
    this.mutations.observe(this, {
      subtree: true,
      attributeFilter: ['hidden'],
    });
    if (this.hasUpdated) {
      this.checkSlots();
      this.observeWidth();
    }
  }

  public override disconnectedCallback() {
    this.resize?.disconnect();
    this.mutations?.disconnect();
    this.drag = undefined;
    super.disconnectedCallback();
  }

  protected override willUpdate(changed: PropertyValues) {
    this.min = Number.isFinite(this.min) ? clamp(this.min) : 0;
    this.max = Number.isFinite(this.max) ? clamp(this.max, this.min) : 100;
    this.value = clamp(
      Number.isFinite(this.value) ? this.value : 50,
      this.min,
      this.max,
    );
    if (!Number.isFinite(this.step) || this.step <= 0) this.step = 1;
    if (changed.has('orientation')) this.observeWidth();
    if (
      this.drag &&
      (this.disabled ||
        !this.hasStart ||
        !this.hasEnd ||
        changed.has('orientation') ||
        changed.has('compact'))
    ) {
      this.drag = undefined;
    }
  }

  protected override render() {
    const both = this.hasStart && this.hasEnd;
    const classes = classMap({
      layout: true,
      vertical: this.vertical,
      dragging: !!this.drag,
    });
    return html`<div class=${classes}>
      <div
        part="start"
        ?hidden=${!this.hasStart}
        ?inert=${both && this.value === 0}
        style=${styleMap({
          flexBasis: both
            ? 'calc((100% - var(--divider-size)) * ' + this.value / 100 + ')'
            : '100%',
        })}
      >
        <slot name="start" @slotchange=${this.checkSlots}></slot>
      </div>
      <div
        part="divider"
        role="separator"
        ?hidden=${!both}
        tabindex=${this.disabled ? -1 : 0}
        aria-disabled=${this.disabled}
        aria-label=${this.label}
        aria-orientation=${this.vertical ? 'horizontal' : 'vertical'}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${this.value}
        aria-valuetext=${this.valueFormatter?.(this.value) ?? this.value + '%'}
        @keydown=${this.onKeydown}
        @dblclick=${this.cycle}
        @pointerdown=${this.onPointerDown}
        @pointermove=${this.onPointerMove}
        @pointerup=${this.onPointerEnd}
        @pointercancel=${this.onPointerEnd}
        @lostpointercapture=${this.onPointerEnd}
      >
        <div part="handle"></div>
      </div>
      <div
        part="end"
        ?hidden=${!this.hasEnd}
        ?inert=${both && this.value === 100}
      >
        <slot name="end" @slotchange=${this.checkSlots}></slot>
      </div>
    </div>`;
  }

  private nearest(value: number) {
    const stops = this.stops;
    return stops.length
      ? stops.reduce((a, b) =>
          Math.abs(a - value) <= Math.abs(b - value) ? a : b,
        )
      : clamp(value, this.min, this.max);
  }

  private observeWidth() {
    this.resize?.disconnect();
    if (this.orientation !== 'auto' || !this.isConnected) return;
    this.resize = new ResizeObserver(([entry]) => {
      this.compact = breakpoint(entry.contentRect.width).down('sm');
    });
    this.resize.observe(this);
  }

  private checkSlots() {
    const visible = (name: string) =>
      this.renderRoot
        .querySelector<HTMLSlotElement>('slot[name="' + name + '"]')
        ?.assignedElements()
        .some((el) => !el.hasAttribute('hidden')) ?? false;
    this.hasStart = visible('start');
    this.hasEnd = visible('end');
  }

  private adjust(value: number) {
    const next = clamp(value, this.min, this.max);
    if (
      this.disabled ||
      next === this.value ||
      !this.emit('beforeinput', { cancelable: true, detail: { value: next } })
    )
      return;
    this.value = next;
    this.emit('input');
    if (!this.drag) this.emit('change');
  }

  private cycle() {
    const stops = this.stops;
    const next =
      stops.find((n) => n > this.value) ??
      (this.wrapDetents ? stops[0] : undefined);
    if (next !== undefined) this.adjust(next);
  }

  private onKeydown(event: KeyboardEvent) {
    if (
      this.disabled ||
      this.drag ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const { key } = event;
    const reversed = this.reversed;
    const lower = this.vertical
      ? 'ArrowUp'
      : reversed
        ? 'ArrowRight'
        : 'ArrowLeft';
    const higher = this.vertical
      ? 'ArrowDown'
      : reversed
        ? 'ArrowLeft'
        : 'ArrowRight';
    const stops = this.stops;
    if (key === 'Enter' || key === ' ') {
      if (!stops.length) return;
      this.cycle();
    } else if (key === 'Home' || key === 'End') {
      this.adjust(this.nearest(key === 'Home' ? this.min : this.max));
    } else if ([lower, higher, 'PageUp', 'PageDown'].includes(key)) {
      const back = key === lower || key === 'PageUp';
      const step = key.startsWith('Page') ? Math.max(10, this.step) : this.step;
      const next = back
        ? stops.reverse().find((n) => n < this.value)
        : stops.find((n) => n > this.value);
      if (!stops.length) this.adjust(this.value + (back ? -step : step));
      else if (next !== undefined) this.adjust(next);
    } else return;
    event.preventDefault();
  }

  private coordinate(event: PointerEvent) {
    return this.vertical ? event.clientY : event.clientX;
  }

  private onPointerDown(event: PointerEvent) {
    if (this.disabled || this.drag || event.button !== 0 || !event.isPrimary)
      return;
    const size = this.available;
    if (size <= 0) return;
    this.divider.setPointerCapture(event.pointerId);
    this.drag = {
      id: event.pointerId,
      origin: this.coordinate(event),
      value: this.value,
      size: this.reversed ? -size : size,
    };
  }

  private onPointerMove(event: PointerEvent) {
    const drag = this.drag;
    if (!drag || drag.id !== event.pointerId) return;
    const delta = this.coordinate(event) - drag.origin;
    this.adjust(Number((drag.value + (delta * 100) / drag.size).toFixed(6)));
  }

  private onPointerEnd(event: PointerEvent) {
    const drag = this.drag;
    if (!drag || drag.id !== event.pointerId) return;
    // 系统取消手势时恢复起点，正常松开时先吸附再提交一次 change。
    if (event.type !== 'pointerup') {
      if (this.value !== drag.value) {
        this.value = drag.value;
        this.emit('input');
      }
    } else if (drag.value !== this.value) {
      this.adjust(this.nearest(this.value));
      if (drag.value !== this.value) this.emit('change');
    }
    this.drag = undefined;
  }
}

export interface SplitPaneEventMap {
  beforeinput: CustomEvent<{ value: number }>;
  input: CustomEvent<void>;
  change: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-split-pane': SplitPane;
  }
}
