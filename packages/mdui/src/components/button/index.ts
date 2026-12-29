import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { HasSlotController } from '@mdui/shared/controllers/has-slot.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { nothingTemplate } from '@mdui/shared/helpers/template.js';
import '../icon.js';
import { ExpressiveButton } from './expressive-button.js';
import { style } from './style.js';
import type { Ripple } from '../ripple/index.js';
import type { TemplateResult, CSSResultGroup } from 'lit';
import type { Ref } from 'lit/directives/ref.js';

/**
 * @summary 按钮组件
 *
 * ```html
 * <mdui-button>Button</mdui-button>
 * ```
 *
 * @event focus - 获得焦点时触发
 * @event blur - 失去焦点时触发
 * @event change - 选中状态变更时触发
 * @event invalid - 表单字段验证未通过时触发
 *
 * @slot - 按钮的文本
 * @slot icon - 按钮左侧的元素
 * @slot selected-icon - 选中状态的左侧图标
 * @slot end-icon - 按钮右侧的元素
 *
 * @csspart button - 内部的 `<button>` 或 `<a>` 元素
 * @csspart label - 按钮的文本
 * @csspart icon - 按钮左侧的图标
 * @csspart end-icon - 按钮右侧的图标
 * @csspart loading - 加载中状态的 `<mdui-circular-progress>` 元素
 *
 * @cssprop --button-height - 按钮高度
 * @cssprop --icon-size - 图标大小
 * @cssprop --shape-corner - 组件的圆角大小。可以指定一个具体的像素值；但更推荐引用[设计令牌](/zh-cn/docs/2/styles/design-tokens#shape-corner)
 */
@customElement('mdui-button')
export class Button extends ExpressiveButton<ButtonEventMap> {
  public static override styles: CSSResultGroup = [
    ExpressiveButton.styles,
    style,
  ];

  /**
   * 按钮的样式。可选值包括：
   *
   * * `elevated`：带阴影的按钮，适用于需要将按钮与背景视觉分离的场景
   * * `filled`：视觉效果强烈，适用于重要流程的最终操作，如“保存”、“确认”等
   * * `tonal`：视觉效果介于 `filled` 和 `outlined` 之间，适用于中高优先级的操作，如流程中的“下一步”
   * * `outlined`：带边框的按钮，适用于中等优先级，且次要的操作，如“返回”
   * * `text`：文本按钮，适用于最低优先级的操作
   */
  @property({ reflect: true })
  public variant:
    | /*带阴影的按钮，适用于需要将按钮与背景视觉分离的场景*/ 'elevated'
    | /*视觉效果强烈，适用于重要流程的最终操作，如“保存”、“确认”等*/ 'filled'
    | /*视觉效果介于 `filled` 和 `outlined` 之间，适用于中高优先级的操作，如流程中的“下一步”*/ 'tonal'
    | /*带边框的按钮，适用于中等优先级，且次要的操作，如“返回”*/ 'outlined'
    | /*文本按钮，适用于最低优先级的操作*/ 'text' = 'filled';

  /**
   * 是否填满父元素宽度
   */
  @property({
    type: Boolean,
    reflect: true,
    converter: booleanConverter,
    attribute: 'full-width',
  })
  public fullWidth = false;

  /**
   * 左侧的 Material Icons 图标名。也可以通过 `slot="icon"` 设置
   */
  @property({ reflect: true })
  public icon?: string;

  /**
   * 右侧的 Material Icons 图标名。也可以通过 `slot="end-icon"` 设置
   */
  @property({ reflect: true, attribute: 'end-icon' })
  public endIcon?: string;

  private readonly hasSlotController = new HasSlotController(
    this,
    'icon',
    'selected-icon',
    'end-icon',
  );
  private readonly rippleRef: Ref<Ripple> = createRef();

  protected override get rippleElement() {
    return this.rippleRef.value!;
  }

  protected override render(): TemplateResult {
    return html`<mdui-ripple
        ${ref(this.rippleRef)}
        .noRipple=${this.noRipple}
      ></mdui-ripple>
      ${this.isButton()
        ? this.renderButton({
            className: 'button',
            part: 'button',
            content: this.renderInner(),
          })
        : this.disabled || this.loading
          ? html`<span part="button" class="button _a">
              ${this.renderInner()}
            </span>`
          : this.renderAnchor({
              className: 'button',
              part: 'button',
              content: this.renderInner(),
            })}`;
  }

  private renderIcon(): TemplateResult {
    if (this.loading) {
      return this.renderLoading();
    }

    const selected =
      this.selected &&
      (this.selectedIcon || this.hasSlotController.test('selected-icon'));
    const name = selected ? 'selected-icon' : 'icon';
    const icon = selected ? this.selectedIcon : this.icon;
    return html`<slot
      name=${name}
      part="icon"
      class="icon"
      ?hidden=${!icon && !this.hasSlotController.test(name)}
    >
      ${icon ? html`<mdui-icon name=${icon}></mdui-icon>` : nothingTemplate}
    </slot>`;
  }

  private renderLabel(): TemplateResult {
    return html`<slot part="label" class="label"></slot>`;
  }

  private renderEndIcon(): TemplateResult {
    return html`<slot
      name="end-icon"
      part="end-icon"
      class="end-icon"
      ?hidden=${!this.endIcon && !this.hasSlotController.test('end-icon')}
    >
      ${this.endIcon
        ? html`<mdui-icon name=${this.endIcon}></mdui-icon>`
        : nothingTemplate}
    </slot>`;
  }

  private renderInner(): TemplateResult[] {
    return [this.renderIcon(), this.renderLabel(), this.renderEndIcon()];
  }
}

export interface ButtonEventMap {
  focus: FocusEvent;
  blur: FocusEvent;
  change: CustomEvent<void>;
  invalid: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-button': Button;
  }
}
