import { html } from 'lit';
import {
  customElement,
  property,
  query,
  queryAssignedElements,
} from 'lit/decorators.js';
import '@mdui/icons-shared/add.js';
import '@mdui/icons-shared/clear.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import '../button.js';
import '../fab.js';
import { style } from './style.js';
import type { Button } from '../button.js';
import type { Fab } from '../fab.js';
import type { PropertyValues } from 'lit';

/**
 * @summary 浮动操作按钮菜单组件
 * @slot - 从下到上排列的 mdui-button 元素
 * @slot icon - 收起时的触发图标
 * @event open - 展开时触发
 * @event close - 收起时触发
 * @csspart trigger - 浮动操作按钮
 * @csspart items - 操作列表
 * @cssprop --gap - 操作之间的间距
 * @cssprop --z-index - 展开时的层级
 */
@customElement('mdui-fab-menu')
export class FabMenu extends MduiElement<FabMenuEventMap> {
  public static override styles = [componentStyle, style];

  /** 是否展开 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public open = false;

  /** 是否禁用 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public disabled = false;

  /** 菜单配色 */
  @property({ reflect: true })
  public variant: 'primary' | 'secondary' | 'tertiary' = 'primary';

  /** 收起时的按钮大小 */
  @property({ reflect: true })
  public size: 'normal' | 'medium' | 'large' = 'normal';

  /** 菜单对齐方式 */
  @property({ reflect: true })
  public alignment: 'start' | 'end' = 'end';

  /** 展开操作的无障碍名称 */
  @property({ attribute: 'open-label' })
  public openLabel = 'Show actions';

  /** 收起操作的无障碍名称 */
  @property({ attribute: 'close-label' })
  public closeLabel = 'Close actions';

  @query('mdui-fab')
  private readonly trigger!: Fab;

  @queryAssignedElements({ selector: 'mdui-button' })
  private readonly items!: Button[];

  public override connectedCallback() {
    super.connectedCallback();
    this.addEventListener('keydown', this.onKeydown);
    this.addEventListener('focusout', this.onFocusOut);
    if (this.open) {
      this.listen();
    }
  }

  public override disconnectedCallback() {
    super.disconnectedCallback();
    this.unlisten();
    this.removeEventListener('keydown', this.onKeydown);
    this.removeEventListener('focusout', this.onFocusOut);
  }

  protected override willUpdate() {
    if (this.disabled) {
      this.open = false;
    }
  }

  protected override updated(changed: PropertyValues) {
    if (changed.has('open')) {
      if (this.open && this.isConnected) {
        this.listen();
      } else {
        this.unlisten();
      }
      if (changed.get('open') !== undefined) {
        this.emit(this.open ? 'open' : 'close');
      }
    }
  }

  protected override render() {
    return html`
      <mdui-fab
        part="trigger"
        .variant=${this.variant}
        .size=${this.open ? 'normal' : this.size}
        .prominent=${this.open}
        .disabled=${this.disabled}
        aria-label=${this.open ? this.closeLabel : this.openLabel}
        aria-expanded=${String(this.open)}
        @click=${() => (this.open = !this.open)}
      >
        ${this.open
          ? html`<mdui-icon-clear slot="icon"></mdui-icon-clear>`
          : html`<slot slot="icon" name="icon"
              ><mdui-icon-add></mdui-icon-add
            ></slot>`}
      </mdui-fab>
      <div
        part="items"
        role="group"
        aria-label=${this.openLabel}
        ?inert=${!this.open}
      >
        <slot @click=${this.onItemClick}></slot>
      </div>
    `;
  }

  private listen() {
    document.addEventListener('click', this.onOutsideClick, true);
    document.addEventListener('keydown', this.onEscape);
  }

  private unlisten() {
    document.removeEventListener('click', this.onOutsideClick, true);
    document.removeEventListener('keydown', this.onEscape);
  }

  private readonly onOutsideClick = (event: MouseEvent) => {
    if (!event.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private readonly onEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      this.closeAndFocus();
    }
  };

  private onFocusOut(event: FocusEvent) {
    if (
      event.relatedTarget instanceof Node &&
      !this.contains(event.relatedTarget)
    ) {
      this.open = false;
    }
  }

  private onItemClick(event: MouseEvent) {
    if (
      this.open &&
      this.items.some(
        (item) =>
          !item.disabled &&
          !item.loading &&
          event.composedPath().includes(item),
      )
    ) {
      this.closeAndFocus();
    }
  }

  private closeAndFocus() {
    this.open = false;
    this.trigger.focus({ preventScroll: true });
  }

  private onKeydown(event: KeyboardEvent) {
    if (
      !this.open ||
      !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)
    ) {
      return;
    }
    event.preventDefault();
    const actions = [
      this.trigger,
      ...this.items.filter((item) => !item.disabled && !item.loading),
    ];
    const index = actions.findIndex((item) =>
      event.composedPath().includes(item),
    );
    const next =
      (index + (event.key === 'ArrowUp' ? 1 : -1) + actions.length) %
      actions.length;
    actions[
      event.key === 'Home' ? actions.length - 1 : event.key === 'End' ? 0 : next
    ].focus();
  }
}

export interface FabMenuEventMap {
  open: CustomEvent<void>;
  close: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-fab-menu': FabMenu;
  }
}
