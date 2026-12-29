import { html } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import '@mdui/icons-shared/expand-more.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import '../button-icon.js';
import '../button.js';
import '../dropdown.js';
import '../menu-item.js';
import '../menu.js';
import { style } from './style.js';
import type { ButtonIcon } from '../button-icon.js';
import type { Button } from '../button.js';

/**
 * @summary 分裂按钮组件
 * @slot - 主操作文本
 * @slot menu - 包含次要操作的 mdui-menu
 * @event action - 主按钮被点击时触发
 * @event open - 菜单开始打开时触发
 * @event close - 菜单开始关闭时触发
 * @csspart leading - 主按钮
 * @csspart trailing - 菜单按钮
 * @cssprop --gap - 两个按钮间的间距
 * @cssprop --inner-corner - 内侧圆角大小
 */
@customElement('mdui-split-button')
export class SplitButton extends MduiElement<SplitButtonEventMap> {
  public static override styles = [componentStyle, style];

  /** 两个按钮共用的样式 */
  @property({ reflect: true })
  public variant: 'filled' | 'tonal' | 'outlined' | 'elevated' = 'filled';

  /** 按钮大小 */
  @property({ reflect: true })
  public size: Button['size'] = 'small';

  /** 主按钮的图标 */
  @property({ reflect: true })
  public icon?: string;

  /** 菜单按钮的无障碍名称 */
  @property({ attribute: 'menu-label' })
  public menuLabel = 'More options';

  /** 是否禁用两个按钮 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public disabled = false;

  /** 主操作是否正在加载，加载时禁用两个按钮 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public loading = false;

  /** 是否打开菜单 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public open = false;

  @query('mdui-button-icon')
  private readonly trigger!: ButtonIcon;

  protected override willUpdate() {
    if (this.disabled || this.loading) {
      this.open = false;
    }
  }

  protected override render() {
    const disabled = this.disabled || this.loading;
    return html`
      <mdui-button
        part="leading"
        .variant=${this.variant}
        .size=${this.size}
        .icon=${this.icon}
        .disabled=${this.disabled}
        .loading=${this.loading}
        @click=${() => !disabled && this.emit('action')}
        ><slot></slot
      ></mdui-button>
      <mdui-dropdown
        .open=${this.open}
        .disabled=${disabled}
        @open=${() => (this.open = true)}
        @close=${this.onClose}
      >
        <mdui-button-icon
          part="trailing"
          slot="trigger"
          .variant=${this.variant === 'elevated' ? 'tonal' : this.variant}
          .size=${this.size}
          .disabled=${disabled}
          aria-label=${this.menuLabel}
          aria-haspopup="menu"
          aria-expanded=${String(this.open)}
          @keydown=${this.onKeydown}
          ><mdui-icon-expand-more></mdui-icon-expand-more
        ></mdui-button-icon>
        <slot name="menu"></slot>
      </mdui-dropdown>
    `;
  }

  private onKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.open = true;
    }
  }

  private onClose() {
    this.open = false;
    if (this.matches(':focus-within') && !this.shadowRoot?.activeElement) {
      this.trigger.focus();
    }
  }
}

export interface SplitButtonEventMap {
  action: CustomEvent<void>;
  open: CustomEvent<void>;
  close: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-split-button': SplitButton;
  }
}
