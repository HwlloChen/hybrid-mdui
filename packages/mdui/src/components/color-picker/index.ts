import { html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import { localized, msg } from '@lit/localize';
import '@mdui/icons-shared/check.js';
import '@mdui/icons-shared/content-copy.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import '../button-icon.js';
import '../button.js';
import '../dropdown.js';
import '../slider.js';
import '../text-field.js';
import { fromHex, toHex } from './color.js';
import { style } from './style.js';
import type { Slider } from '../slider.js';
import type { TextField } from '../text-field.js';
import type { Hsv } from './color.js';
import type { CSSResultGroup, PropertyValues, TemplateResult } from 'lit';

const valid = /^#?[\da-f]{6}$/i;
const clamp = (n: number): number => Math.min(1, Math.max(0, n));

/**
 * @summary 颜色选择器
 *
 * ```html
 * <mdui-color-picker value="#6750a4"></mdui-color-picker>
 * ```
 *
 * @event input - 用户选择新颜色时实时触发
 * @event change - 面板关闭时，若颜色与打开时不同则触发
 * @cssprop --shape-corner - 选色面板圆角
 * @cssprop --panel-width - 选色面板宽度
 * @cssprop --plane-height - 选色区域高度
 * @csspart trigger - 打开面板的按钮
 * @csspart panel - 选色面板
 * @csspart plane - 饱和度和明度区域
 * @csspart hue - 色相滑块
 * @csspart hex - 十六进制输入框
 * @csspart copy-button - 复制当前颜色的按钮
 */
@localized()
@customElement('mdui-color-picker')
export class ColorPicker extends MduiElement<ColorPickerEventMap> {
  public static override styles: CSSResultGroup = [componentStyle, style];

  /** 触发按钮显示的标签 */
  @property() public label = '';

  /** 是否禁用选择器 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public disabled = false;

  /** 是否打开面板 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public open = false;

  @state() private hsv: Hsv = { hue: 0, saturation: 0, brightness: 0 };
  @state() private copied = false;
  private copyTimer?: number;
  private initialValue = '#000000';

  /** 不透明的 sRGB 颜色，格式为 #rrggbb */
  @property({ reflect: true })
  public get value(): string {
    return toHex(this.hsv);
  }

  public set value(value: string) {
    if (typeof value === 'string' && valid.test(value)) {
      this.hsv = fromHex('#' + value.slice(-6), this.hsv);
    }
  }

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this.copyTimer);
    this.copied = false;
  }

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (this.disabled) this.open = false;
    if (!this.open || changed.has('value')) this.copied = false;
    if (changed.has('open') && this.open) this.initialValue = this.value;
  }

  protected override render(): TemplateResult {
    const { hue, saturation, brightness } = this.hsv;
    const copyLabel = this.copied
      ? msg('Copied', { id: 'components.colorPicker.copied' })
      : msg('Copy HEX color', { id: 'components.colorPicker.copy' });
    return html`<mdui-dropdown
      .open=${this.open}
      .disabled=${this.disabled}
      @open=${() => {
        this.open = true;
      }}
      @close=${this.onClose}
      @focusout=${(e: FocusEvent) => {
        if (
          e.relatedTarget &&
          !(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)
        )
          this.open = false;
      }}
    >
      <mdui-button
        part="trigger"
        slot="trigger"
        variant="outlined"
        ?disabled=${this.disabled}
        aria-haspopup="dialog"
        aria-expanded=${String(this.open)}
      >
        <span
          slot="icon"
          class="dot"
          style=${styleMap({ backgroundColor: this.value })}
        ></span>
        ${this.label ? this.label + ' ' : ''}${this.value}
      </mdui-button>
      <div
        part="panel"
        class="panel"
        role="dialog"
        aria-label=${this.label || 'HSV'}
        tabindex="-1"
        @input=${(e: Event) => e.stopPropagation()}
        @change=${(e: Event) => e.stopPropagation()}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === 'Tab') e.stopPropagation();
          if (e.key === 'Enter' && !e.isComposing) {
            e.preventDefault();
            this.open = false;
          }
        }}
      >
        <div
          part="plane"
          class="plane"
          role="slider"
          tabindex="0"
          aria-label="S ↔ · V ↕"
          aria-valuenow=${Math.round(saturation * 100)}
          aria-valuetext=${`S ${Math.round(saturation * 100)}%, V ${Math.round(brightness * 100)}%`}
          style=${styleMap({ backgroundColor: `hsl(${hue} 100% 50%)` })}
          @pointerdown=${this.onPointer}
          @pointermove=${this.onPointer}
          @keydown=${this.onArrow}
        >
          <span
            class="cursor"
            style=${styleMap({
              left: saturation * 100 + '%',
              top: (1 - brightness) * 100 + '%',
              backgroundColor: this.value,
            })}
          ></span>
        </div>
        <mdui-slider
          part="hue"
          aria-label="H (°)"
          max="360"
          nolabel
          .value=${Math.round(hue)}
          @input=${(e: Event) =>
            this.updateColor({ hue: (e.currentTarget as Slider).value })}
        ></mdui-slider>
        <mdui-text-field
          part="hex"
          variant="outlined"
          label="HEX"
          maxlength="7"
          .value=${this.value}
          @input=${this.onHex}
          @change=${this.onHex}
        >
          <mdui-button-icon
            slot="end-icon"
            part="copy-button"
            aria-label=${copyLabel}
            title=${copyLabel}
            @keydown=${(e: KeyboardEvent) => {
              if (e.key === 'Enter') e.stopPropagation();
            }}
            @click=${this.onCopy}
          >
            ${this.copied
              ? html`<mdui-icon-check></mdui-icon-check>`
              : html`<mdui-icon-content-copy></mdui-icon-content-copy>`}
          </mdui-button-icon>
        </mdui-text-field>
      </div>
    </mdui-dropdown>`;
  }

  private updateColor(next: Partial<Hsv>): void {
    const previous = this.value;
    this.hsv = { ...this.hsv, ...next };
    if (this.value !== previous) {
      this.requestUpdate('value', previous);
      this.emit('input');
    }
  }

  private onPointer(event: PointerEvent): void {
    const plane = event.currentTarget as HTMLElement;
    if (!event.isPrimary) return;
    if (event.type === 'pointerdown' && event.button === 0) {
      plane.setPointerCapture(event.pointerId);
      plane.focus({ preventScroll: true });
    }
    if (!plane.hasPointerCapture(event.pointerId)) return;
    const rect = plane.getBoundingClientRect();
    this.updateColor({
      saturation: clamp((event.clientX - rect.left) / rect.width),
      brightness: clamp(1 - (event.clientY - rect.top) / rect.height),
    });
  }

  private onArrow(event: KeyboardEvent): void {
    const step = event.shiftKey ? 0.1 : 0.01;
    const { saturation, brightness } = this.hsv;
    switch (event.key) {
      case 'ArrowLeft':
        this.updateColor({ saturation: clamp(saturation - step) });
        break;
      case 'ArrowRight':
        this.updateColor({ saturation: clamp(saturation + step) });
        break;
      case 'ArrowUp':
        this.updateColor({ brightness: clamp(brightness + step) });
        break;
      case 'ArrowDown':
        this.updateColor({ brightness: clamp(brightness - step) });
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  private onHex(event: Event): void {
    const field = event.currentTarget as TextField;
    if (valid.test(field.value)) {
      this.updateColor(fromHex('#' + field.value.slice(-6), this.hsv));
    }
    if (event.type === 'change') field.value = this.value;
  }

  private async onCopy(): Promise<void> {
    const value = this.value;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // 非安全上下文或浏览器拒绝剪贴板权限时，保留手动复制的途径。
      if (this.open && this.isConnected) {
        this.shadowRoot?.querySelector('mdui-text-field')?.select();
      }
      return;
    }

    if (!this.open || !this.isConnected || value !== this.value) return;
    this.copied = true;
    window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => {
      this.copied = false;
    }, 1500);
  }

  private onClose(): void {
    this.open = false;
    // 下拉组件位于 Shadow DOM 内，关闭后将焦点还给触发按钮。
    const active = this.shadowRoot?.activeElement;
    if (active?.closest('.panel')) {
      this.shadowRoot?.querySelector('mdui-button')?.focus();
    }
    const field = this.shadowRoot?.querySelector('mdui-text-field');
    if (field) field.value = this.value;
    if (this.initialValue !== this.value) this.emit('change');
  }
}

export interface ColorPickerEventMap {
  input: CustomEvent<void>;
  change: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-color-picker': ColorPicker;
  }
}
