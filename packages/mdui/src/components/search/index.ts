import { html, nothing } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { localized, msg } from '@lit/localize';
import '@mdui/icons-shared/arrow-back.js';
import '@mdui/icons-shared/clear.js';
import '@mdui/icons-shared/search.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { FormController } from '@mdui/shared/controllers/form.js';
import { defaultValue } from '@mdui/shared/decorators/default-value.js';
import { breakpoint } from '@mdui/shared/helpers/breakpoint.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { Modal } from '@mdui/shared/helpers/modal.js';
import { observeResize } from '@mdui/shared/helpers/observeResize.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import '../button-icon.js';
import '../list-item.js';
import '../list-subheader.js';
import '../list.js';
import { style } from './style.js';
import type { ObserveResize } from '@mdui/shared/helpers/observeResize.js';
import type { PropertyValues } from 'lit';

// 交互及建议项结构改编自 floor/material Search (4b6ed23)，见 LICENSE.floor。
export interface SearchSuggestion {
  text: string;
  value?: string;
  supportingText?: string;
  icon?: string;
  group?: string;
}

/**
 * @summary 搜索组件
 * @slot - 自定义结果，未设置 suggestions 时显示
 * @slot icon - 收起时的前置图标
 * @slot actions - 尾部操作或头像
 * @event input - 用户输入或清空时触发
 * @event clear - 用户清空搜索内容时触发
 * @event submit - 提交查询时触发，可取消自动收起
 * @event suggestion-select - 选择建议项时触发，detail 包含所选项
 * @event expand - 展开搜索视图时触发
 * @event collapse - 收起搜索视图时触发
 * @csspart bar - 搜索栏
 * @csspart input - 输入框
 * @csspart results - 搜索结果区域
 * @csspart back-button - 返回按钮
 * @csspart clear-button - 清空按钮
 * @cssprop --bar-height - 搜索栏高度
 * @cssprop --container-color - 搜索栏和结果区域的背景色
 * @cssprop --shape-corner - 搜索栏圆角
 * @cssprop --results-max-height - 停靠时的结果区域最大高度
 */
@localized()
@customElement('mdui-search')
export class Search extends MduiElement<SearchEventMap> {
  public static override styles = [componentStyle, style];

  /** 搜索栏与结果区域的组合方式 */
  @property({ reflect: true })
  public variant: 'contained' | 'divided' = 'contained';

  /** 停靠、全屏或按视口自动切换 */
  @property({ attribute: 'view-mode', reflect: true })
  public viewMode: 'auto' | 'docked' | 'fullscreen' = 'auto';

  /** 当前搜索内容 */
  @property() public value = '';

  /** 重置表单时恢复的值 */
  @defaultValue() public defaultValue = '';

  /** 表单字段名 */
  @property() public name = '';

  /** 关联表单的 id */
  @property({ reflect: true }) public form?: string;

  /** 占位文本 */
  @property() public placeholder?: string;

  /** 输入框的无障碍名称，默认使用占位文本 */
  @property() public label?: string;

  /** 无匹配建议时的文本 */
  @property({ attribute: 'empty-text' }) public emptyText?: string;

  /** 搜索建议。可在 input 事件中替换此数组 */
  @property({ attribute: false })
  public suggestions?: readonly (string | SearchSuggestion)[];

  /** 是否根据输入内容筛选建议 */
  @property({ type: Boolean, converter: booleanConverter }) public filter =
    true;

  /** 是否提供清空按钮 */
  @property({ type: Boolean, converter: booleanConverter }) public clearable =
    true;

  /** 是否在聚焦时展开 */
  @property({
    type: Boolean,
    attribute: 'expand-on-focus',
    converter: booleanConverter,
  })
  public expandOnFocus = true;

  /** 是否禁用 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public disabled = false;

  /** 是否展开 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public open = false;

  @query('input') private readonly input!: HTMLInputElement;
  @query('.view') private readonly view!: HTMLElement;
  @state() private active = -1;
  private resize?: ObserveResize;
  private modal?: Modal;

  public constructor() {
    super();
    new FormController(this);
    this.position = this.position.bind(this);
  }

  /** 聚焦搜索框 */
  public override focus(options?: FocusOptions) {
    this.input?.focus(options);
  }

  /** 移除焦点 */
  public override blur() {
    this.input?.blur();
    this.collapse();
  }

  /** 展开搜索视图 */
  public expand() {
    if (!this.disabled) this.open = true;
  }

  /** 收起搜索视图 */
  public collapse() {
    this.open = false;
  }

  /** 清空并重新聚焦 */
  public clear() {
    if (this.disabled) return;
    this.value = '';
    this.emit('input');
    this.emit('clear');
    this.focus();
  }

  /** 提交当前查询 */
  public submit() {
    if (
      !this.disabled &&
      this.value?.trim() &&
      this.emit('submit', { cancelable: true, detail: { value: this.value } })
    ) {
      this.collapse();
    }
  }

  /** 检查有效性 */
  public checkValidity() {
    return this.input.checkValidity();
  }

  /** 显示验证信息 */
  public reportValidity() {
    return this.input.reportValidity();
  }

  /** 设置自定义验证信息 */
  public setCustomValidity(message: string) {
    this.input.setCustomValidity(message);
  }

  public override disconnectedCallback() {
    this.releaseView();
    this.open = false;
    super.disconnectedCallback();
  }

  protected override willUpdate(changed: PropertyValues) {
    if (this.disabled) this.open = false;
    if (
      changed.has('value') ||
      changed.has('suggestions') ||
      !this.open ||
      changed.has('filter')
    )
      this.active = -1;
  }

  protected override updated(changed: PropertyValues) {
    if (changed.has('open') && this.isConnected) {
      if (this.open && !changed.get('open')) {
        // 同一个输入框进入顶层，避免祖先的 overflow 裁剪结果。
        if (this.view.showPopover) {
          this.view.popover = 'manual';
          this.view.showPopover();
        }
        this.modal = new Modal(this.view);
        this.modal.activate();
        this.resize = observeResize(this, this.position);
        window.addEventListener('resize', this.position);
        document.addEventListener('scroll', this.position, true);
        this.position();
        this.focus({ preventScroll: true });
        this.emit('expand');
      } else if (!this.open && changed.get('open')) {
        this.releaseView();
        this.input.blur();
        this.emit('collapse');
      }
    } else if (this.open && changed.has('viewMode')) this.position();
    if (changed.has('active') && this.active >= 0) {
      this.renderRoot
        .querySelector('[aria-selected="true"]')
        ?.scrollIntoView({ block: 'nearest' });
    }
  }

  protected override render() {
    const placeholder =
      this.placeholder ??
      msg('Search', { id: 'components.search.placeholder' });
    const options = this.open ? this.getOptions() : undefined;
    return html` <div class="view" @keydown=${this.onKeydown}>
      ${this.open
        ? html`<div class="scrim" @click=${this.collapse}></div>`
        : nothing}
      <div class="surface">
        <div part="bar">
          ${this.open
            ? html`<mdui-button-icon
                part="back-button"
                aria-label=${msg('Back', { id: 'components.search.back' })}
                @click=${this.collapse}
              >
                <mdui-icon-arrow-back></mdui-icon-arrow-back>
              </mdui-button-icon>`
            : html`<slot name="icon"
                ><mdui-icon-search></mdui-icon-search
              ></slot>`}
          <input
            type="search"
            part="input"
            role="combobox"
            autocomplete="off"
            enterkeyhint="search"
            aria-label=${this.label || placeholder}
            aria-expanded=${this.open}
            aria-controls="results"
            aria-autocomplete="list"
            aria-activedescendant=${ifDefined(
              this.active < 0 ? undefined : 'option-' + this.active,
            )}
            placeholder=${placeholder}
            .value=${live(this.value)}
            ?disabled=${this.disabled}
            @focus=${this.onFocus}
            @click=${this.onFocus}
            @input=${this.onInput}
          />
          ${this.clearable && this.value
            ? html`<mdui-button-icon
                part="clear-button"
                aria-label=${msg('Clear search', {
                  id: 'components.search.clear',
                })}
                ?disabled=${this.disabled}
                @click=${this.clear}
                ><mdui-icon-clear></mdui-icon-clear
              ></mdui-button-icon>`
            : nothing}
          <slot name="actions"></slot>
        </div>
        <div
          part="results"
          id="results"
          ?hidden=${!this.open}
          role=${options ? 'listbox' : 'region'}
        >
          ${options ? this.renderSuggestions(options) : html`<slot></slot>`}
        </div>
      </div>
    </div>`;
  }

  private renderSuggestions(options: SearchSuggestion[]) {
    if (!options.length)
      return html`<div class="empty" role="status">
        ${this.emptyText ??
        msg('No suggestions', { id: 'components.search.empty' })}
      </div>`;
    return html`<mdui-list role="presentation">
      ${options.map(
        (item, index) =>
          html` ${item.group && options[index - 1]?.group !== item.group
              ? html`<mdui-list-subheader>${item.group}</mdui-list-subheader>`
              : nothing}
            <mdui-list-item
              rounded
              tabindex="-1"
              role="option"
              id="option-${index}"
              aria-selected=${this.active === index}
              .active=${this.active === index}
              .icon=${item.icon}
              .description=${item.supportingText}
              @mousedown=${(event: MouseEvent) => event.preventDefault()}
              @click=${() => this.selectSuggestion(item)}
              >${item.text}</mdui-list-item
            >`,
      )}
    </mdui-list>`;
  }

  private getOptions() {
    const query = this.value?.trim().toLowerCase();
    return this.suggestions
      ?.map((item) => (typeof item === 'string' ? { text: item } : item))
      .filter(
        (item) =>
          !this.filter ||
          !query ||
          [item.text, item.supportingText, item.value].some((text) =>
            text?.toLowerCase().includes(query),
          ),
      );
  }

  private selectSuggestion(item: SearchSuggestion) {
    this.value = item.value ?? item.text;
    this.emit('suggestion-select', { detail: { suggestion: item } });
    this.collapse();
  }

  private onInput(event: InputEvent) {
    event.stopPropagation();
    this.value = this.input.value;
    this.emit('input');
  }

  private onFocus() {
    if (this.expandOnFocus) this.expand();
  }

  private onKeydown(event: KeyboardEvent) {
    if (event.isComposing) return;
    if (event.key === 'Escape' && this.open) {
      event.preventDefault();
      event.stopPropagation();
      this.collapse();
      return;
    }
    if (event.target !== this.input) return;
    if (!['Enter', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
    const options = this.getOptions() ?? [];
    event.preventDefault();
    if (event.key === 'Enter') {
      if (options[this.active]) this.selectSuggestion(options[this.active]);
      else this.submit();
      return;
    }
    this.expand();
    if (!options.length) return;
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const start = step < 0 && this.active < 0 ? 0 : this.active;
    this.active = (start + step + options.length) % options.length;
  }

  private releaseView() {
    this.modal?.deactivate();
    this.view?.removeAttribute('popover');
    this.view?.removeAttribute('fullscreen');
    this.resize?.unobserve();
    this.resize = undefined;
    window.removeEventListener('resize', this.position);
    document.removeEventListener('scroll', this.position, true);
  }

  private position() {
    this.view.toggleAttribute(
      'fullscreen',
      this.viewMode === 'fullscreen' ||
        (this.viewMode === 'auto' && breakpoint().down('sm')),
    );
    const rect = this.getBoundingClientRect();
    const top = Math.max(
      0,
      Math.min(rect.top, window.innerHeight - rect.height - 160),
    );
    this.view.style.setProperty('--left', rect.left + 'px');
    this.view.style.setProperty('--top', top + 'px');
    this.view.style.setProperty('--width', rect.width + 'px');
  }
}

export interface SearchEventMap {
  input: CustomEvent<void>;
  clear: CustomEvent<void>;
  submit: CustomEvent<{ value: string }>;
  'suggestion-select': CustomEvent<{ suggestion: SearchSuggestion }>;
  expand: CustomEvent<void>;
  collapse: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-search': Search;
  }
}
