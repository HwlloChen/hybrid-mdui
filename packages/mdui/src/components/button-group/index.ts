import { html } from 'lit';
import {
  customElement,
  property,
  queryAssignedElements,
} from 'lit/decorators.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { arraysEqualIgnoreOrder } from '@mdui/shared/helpers/array.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import '../button-icon.js';
import '../button.js';
import { style } from './style.js';
import type { ButtonIcon } from '../button-icon.js';
import type { Button } from '../button.js';
import type { PropertyValues } from 'lit';

type Item = Button | ButtonIcon;

/**
 * @summary 按钮组组件
 * @slot - mdui-button 或 mdui-button-icon 元素
 * @event change - 用户操作改变选中值时触发
 * @cssprop --gap - 按钮间距
 * @cssprop --inner-corner - 连接式按钮组的内侧圆角
 */
@customElement('mdui-button-group')
export class ButtonGroup extends MduiElement<ButtonGroupEventMap> {
  public static override styles = [componentStyle, style];

  /** 标准或连接式布局 */
  @property({ reflect: true })
  public variant: 'standard' | 'connected' = 'standard';

  /** 单选或多选。省略时各按钮独立操作 */
  @property({ reflect: true })
  public selects?: 'single' | 'multiple';

  /** 至少保留一个选项 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public required = false;

  /** 单选值或多选值数组 */
  @property()
  public value: string | string[] = '';

  @queryAssignedElements({ selector: 'mdui-button, mdui-button-icon' })
  private readonly items!: Item[];

  private managed: Item[] = [];
  private readonly observer = new MutationObserver((records) => {
    if (records.some((record) => record.attributeName !== 'pressed')) {
      this.syncSelection();
    }
    if (records.some((record) => record.attributeName === 'pressed')) {
      this.updateWidths();
    }
  });

  public override connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) {
      this.bindItems();
    }
  }

  public override disconnectedCallback() {
    super.disconnectedCallback();
    this.releaseItems();
  }

  protected override willUpdate(changed: PropertyValues) {
    // 首次分配子按钮时由 slotchange 同步。
    if (!this.hasUpdated) {
      return;
    }

    if (changed.has('selects') || changed.has('variant')) {
      this.bindItems();
    } else {
      this.syncSelection();
    }
  }

  protected override render() {
    return html`<slot
      role="group"
      @slotchange=${this.bindItems}
      @click=${this.onClick}
      @keydown=${this.onKeydown}
    ></slot>`;
  }

  private releaseItems() {
    this.observer.disconnect();
    for (const item of this.managed) {
      item.removeAttribute('data-group-selectable');
      item.style.removeProperty('--mdui-comp-button-width-change');
    }
    this.managed = [];
  }

  private bindItems() {
    this.releaseItems();
    if (!this.isConnected) {
      return;
    }
    this.managed = this.items;
    for (const item of this.managed) {
      item.toggleAttribute('data-group-selectable', !!this.selects);
      this.observer.observe(item, {
        attributeFilter: ['pressed', 'value', 'disabled', 'loading'],
      });
    }
    this.syncSelection();
  }

  private syncSelection() {
    if (!this.selects || !this.isConnected) {
      return;
    }

    const values = Array.isArray(this.value) ? this.value : [this.value];
    const available = new Set(this.managed.map((item) => item.value));
    const selected = [...new Set(values)].filter(
      (value) => value && available.has(value),
    );
    if (this.required && !selected.length) {
      const first = this.managed.find(
        (item) => item.value && !item.disabled && !item.loading,
      );
      if (first) {
        selected.push(first.value);
      }
    }
    if (this.selects === 'single') {
      this.value = selected[0] || '';
    } else if (
      !Array.isArray(this.value) ||
      !arraysEqualIgnoreOrder(selected, values)
    ) {
      this.value = selected;
    }
    for (const item of this.managed) {
      item.selected =
        !!item.value &&
        (Array.isArray(this.value)
          ? this.value.includes(item.value)
          : this.value === item.value);
    }
  }

  // 标准组保持总宽不变，按下项增加 15%，由相邻按钮平摊。
  private updateWidths() {
    if (this.variant !== 'standard' || this.managed.length < 2) {
      return;
    }
    const index = this.managed.findIndex((item) =>
      item.hasAttribute('pressed'),
    );
    const amount = index < 0 ? 0 : this.managed[index].offsetWidth * 0.15;
    const share =
      index === 0 || index === this.managed.length - 1 ? amount : amount / 2;
    this.managed.forEach((item, i) => {
      const change =
        i === index ? amount : Math.abs(i - index) === 1 ? -share : 0;
      if (change) {
        item.style.setProperty(
          '--mdui-comp-button-width-change',
          `${change}px`,
        );
      } else {
        item.style.removeProperty('--mdui-comp-button-width-change');
      }
    });
  }

  private onClick(event: MouseEvent) {
    const path = event.composedPath();
    const item = this.managed.find((button) => path.includes(button));
    if (!this.selects || !item?.value || item.disabled || item.loading) {
      return;
    }
    if (Array.isArray(this.value)) {
      if (item.selected && this.required && this.value.length === 1) {
        return;
      }
      this.value = item.selected
        ? this.value.filter((value) => value !== item.value)
        : [...this.value, item.value];
    } else {
      if (item.selected && this.required) {
        return;
      }
      this.value = item.selected ? '' : item.value;
    }
    this.syncSelection();
    this.emit('change');
  }

  private onKeydown(event: KeyboardEvent) {
    const items = this.managed.filter(
      (item) => !item.disabled && !item.loading,
    );
    const path = event.composedPath();
    const index = items.findIndex((item) => path.includes(item));
    if (
      index < 0 ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    ) {
      return;
    }
    event.preventDefault();
    const forward =
      (event.key === 'ArrowRight') !==
      (getComputedStyle(this).direction === 'rtl');
    const next = (index + (forward ? 1 : -1) + items.length) % items.length;
    items[
      event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : next
    ].focus();
  }
}

export interface ButtonGroupEventMap {
  change: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-button-group': ButtonGroup;
  }
}
