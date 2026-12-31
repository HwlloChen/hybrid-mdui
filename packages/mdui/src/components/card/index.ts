import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { HasSlotController } from '@mdui/shared/controllers/has-slot.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import { AnchorMixin } from '@mdui/shared/mixins/anchor.js';
import { FocusableMixin } from '@mdui/shared/mixins/focusable.js';
import { RippleMixin } from '../ripple/ripple-mixin.js';
import { style } from './style.js';
import type { Ripple } from '../ripple/index.js';
import type { TemplateResult, CSSResultGroup, PropertyValues } from 'lit';
import type { Ref } from 'lit/directives/ref.js';

/**
 * @summary 卡片组件
 *
 * ```html
 * <mdui-card>card content</mdui-card>
 * ```
 *
 * @event focus - 获得焦点时触发
 * @event blur - 失去焦点时触发
 *
 * @event change - 用户切换选中状态时触发
 * @slot - 卡片的内容
 * @slot media - 顶部图片或视频
 * @slot avatar - 标题前的头像或图标
 * @slot headline - 标题
 * @slot subhead - 副标题
 * @slot actions - 底部操作，位于卡片链接之外
 * @csspart header - 标题区
 * @csspart body - 正文
 * @csspart actions - 操作区
 * @cssprop --card-padding - 标题和正文的内边距
 * @cssprop --selected-color - 选中时的背景色
 *
 * @cssprop --shape-corner - 组件的圆角大小。可以指定一个具体的像素值；但更推荐引用[设计令牌](/zh-cn/docs/2/styles/design-tokens#shape-corner)
 */
@customElement('mdui-card')
export class Card extends AnchorMixin(
  RippleMixin(FocusableMixin(MduiElement)),
)<CardEventMap> {
  public static override styles: CSSResultGroup = [componentStyle, style];

  /**
   * 卡片的形状。可选值包括：
   *
   * * `elevated`：带阴影的卡片，与背景的视觉分离度较高
   * * `filled`：带填充色的卡片，与背景的视觉分离度较低
   * * `outlined`：带边框的卡片，与背景的视觉分离度最高
   */
  @property({ reflect: true })
  public variant:
    | /*带阴影的卡片，与背景的视觉分离度较高*/ 'elevated'
    | /*带填充色的卡片，与背景的视觉分离度较低*/ 'filled'
    | /*带边框的卡片，与背景的视觉分离度最高*/ 'outlined' = 'elevated';

  /**
   * 是否可点击。为 `true` 时，卡片将具有鼠标悬浮效果和点击涟漪效果
   */
  @property({
    type: Boolean,
    reflect: true,
    converter: booleanConverter,
  })
  public clickable = false;

  /**
   * 是否禁用
   */
  @property({
    type: Boolean,
    reflect: true,
    converter: booleanConverter,
  })
  public disabled = false;

  /** 卡片标题，也可使用 headline 插槽 */
  @property() public headline?: string;

  /** 副标题，也可使用 subhead 插槽 */
  @property() public subhead?: string;

  /** 为正文增加标准内边距 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public padded = false;

  /** 点击时切换选中状态。设置 href 时优先作为链接 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public selectable = false;

  /** 是否选中 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public selected = false;

  private readonly slots = new HasSlotController(
    this,
    'headline',
    'subhead',
    'avatar',
    'actions',
  );
  private readonly rippleRef: Ref<Ripple> = createRef();

  public constructor() {
    super();
    this.addEventListener('click', (event) => {
      if (
        !this.selectable ||
        this.href ||
        this.disabled ||
        event.defaultPrevented
      )
        return;
      // 子操作保留自己的点击语义。
      for (const element of event.composedPath()) {
        if (element === this) break;
        if (
          element instanceof Element &&
          element.matches(
            '[slot="actions"], a, button, input, select, textarea, [role="button"], [contenteditable]',
          )
        )
          return;
      }
      this.selected = !this.selected;
      this.emit('change');
    });
    this.addEventListener('keydown', (event) => {
      if (
        event.target !== this ||
        this.href ||
        this.focusDisabled ||
        event.repeat
      )
        return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.click();
      }
    });
  }

  protected override get rippleElement() {
    return this.rippleRef.value!;
  }

  protected override get rippleDisabled(): boolean {
    return this.disabled || (!this.href && !this.clickable && !this.selectable);
  }

  protected override get focusElement(): HTMLElement | null {
    return this.href && !this.disabled
      ? this.renderRoot.querySelector('._a')
      : this;
  }

  protected override get focusDisabled(): boolean {
    return this.rippleDisabled;
  }

  protected override updated(changed: PropertyValues) {
    super.updated(changed);
    const button = !this.href && (this.clickable || this.selectable);
    if (!this.role || this.role === 'button')
      this.role = button ? 'button' : null;
    this.ariaPressed =
      !this.href && this.selectable ? String(this.selected) : null;
    this.ariaDisabled = this.disabled ? 'true' : null;
  }

  protected override render(): TemplateResult {
    const headline = this.headline || this.slots.test('headline');
    const subhead = this.subhead || this.slots.test('subhead');
    const content = html` <slot name="media"></slot>
      <div
        part="header"
        ?hidden=${!headline && !subhead && !this.slots.test('avatar')}
      >
        <slot name="avatar"></slot>
        <div>
          <slot name="headline" ?hidden=${!headline}>${this.headline}</slot>
          <slot name="subhead" ?hidden=${!subhead}>${this.subhead}</slot>
        </div>
      </div>
      <slot part="body"></slot>`;
    return html` <mdui-ripple
        ${ref(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.href && !this.disabled
        ? this.renderAnchor({ className: 'link', content })
        : content}
      <slot
        name="actions"
        part="actions"
        ?hidden=${!this.slots.test('actions')}
      ></slot>`;
  }
}

export interface CardEventMap {
  focus: FocusEvent;
  blur: FocusEvent;
  change: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-card': Card;
  }
}
