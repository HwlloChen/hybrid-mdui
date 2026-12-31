import { html } from 'lit';
import {
  customElement,
  property,
  queryAssignedElements,
} from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { when } from 'lit/directives/when.js';
// eslint-disable-next-line import/extensions
import { getOverflowAncestors } from '@floating-ui/utils/dom';
import { $ } from '@mdui/jq/$.js';
import '@mdui/jq/methods/css.js';
import '@mdui/jq/methods/filter.js';
import '@mdui/jq/methods/height.js';
import '@mdui/jq/methods/prop.js';
import '@mdui/jq/methods/width.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { DefinedController } from '@mdui/shared/controllers/defined.js';
import { HasSlotController } from '@mdui/shared/controllers/has-slot.js';
import { watch } from '@mdui/shared/decorators/watch.js';
import { animateTo, stopAnimations } from '@mdui/shared/helpers/animate.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { getDuration, getEasing } from '@mdui/shared/helpers/motion.js';
import { observeResize } from '@mdui/shared/helpers/observeResize.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import { style } from './style.js';
import type { ObserveResize } from '@mdui/shared/helpers/observeResize.js';
import type { CSSResultGroup, PropertyValues, TemplateResult } from 'lit';
import type { Ref } from 'lit/directives/ref.js';

/**
 * @summary 工具提示组件
 *
 * ```html
 * <mdui-tooltip content="tooltip content">
 * ..<mdui-button>button</mdui-button>
 * </mdui-tooltip>
 * ```
 *
 * @event open - tooltip 开始显示时，事件被触发。可以通过调用 `event.preventDefault()` 阻止 tooltip 打开
 * @event opened - tooltip 显示动画完成时，事件被触发
 * @event close - tooltip 开始隐藏时，事件被触发。可以通过调用 `event.preventDefault()` 阻止 tooltip 关闭
 * @event closed - tooltip 隐藏动画完成时，事件被触发
 *
 * @slot - tooltip 触发的目标元素，只有 `default` slot 中的第一个元素会作为目标元素
 * @slot headline - tooltip 的标题，只有当 `variant="rich"` 时，此 slot 才有效
 * @slot content - tooltip 的内容，可以包含 HTML。若只包含纯文本，可以使用 `content` 属性代替
 * @slot action - tooltip 底部的按钮，只有当 `variant="rich"` 时，此 slot 才有效
 *
 * @csspart popup - tooltip 的容器
 * @csspart headline - 标题
 * @csspart content - 正文
 * @csspart action - 操作按钮
 *
 * @cssprop --shape-corner-plain - 当 variant="plain" 时，组件的圆角大小。可以指定一个具体的像素值；但更推荐引用[设计令牌](/zh-cn/docs/2/styles/design-tokens#shape-corner)
 * @cssprop --shape-corner-rich - 当 variant="rich" 时，组件的圆角大小。可以指定一个具体的像素值；但更推荐引用[设计令牌](/zh-cn/docs/2/styles/design-tokens#shape-corner)
 * @cssprop --z-index - 组件的 CSS `z-index` 值
 */
@customElement('mdui-tooltip')
export class Tooltip extends MduiElement<TooltipEventMap> {
  public static override styles: CSSResultGroup = [componentStyle, style];

  /**
   * tooltip 的形状。默认为 `plain`。可选值包括：
   *
   * * `plain`：纯文本，适用于简单的单行文本
   * * `rich`：富文本，可以包含标题、正文和操作按钮
   */
  @property({ reflect: true })
  public variant:
    | /*纯文本，适用于简单的单行文本*/ 'plain'
    | /*富文本，可以包含标题、正文和操作按钮*/ 'rich' = 'plain';

  /**
   * tooltip 的位置。默认为 `auto`。可选值包括：
   *
   * * `auto`：自动判断位置。`variant="plain"` 时，优先使用 `top`；`variant="rich"` 时，优先使用 `bottom-right`
   * * `top-left`：位于左上方
   * * `top-start`：位于上方，左对齐
   * * `top`：位于上方，居中对齐
   * * `top-end`：位于上方，右对齐
   * * `top-right`：位于右上方
   * * `bottom-left`：位于左下方
   * * `bottom-start`：位于下方，左对齐
   * * `bottom`：位于下方，居中对齐
   * * `bottom-end`：位于下方，右对齐
   * * `bottom-right`：位于右下方
   * * `left-start`：位于左侧，顶部对齐
   * * `left`：位于左侧，居中对齐
   * * `left-end`：位于左侧，底部对齐
   * * `right-start`：位于右侧，顶部对齐
   * * `right`：位于右侧，居中对齐
   * * `right-end`：位于右侧，底部对齐
   */
  @property({ reflect: true })
  public placement:
    | /*自动判断位置*/ 'auto'
    | /*位于左上方*/ 'top-left'
    | /*位于上方，左对齐*/ 'top-start'
    | /*位于上方，居中对齐*/ 'top'
    | /*位于上方，右对齐*/ 'top-end'
    | /*位于右上方*/ 'top-right'
    | /*位于左下方*/ 'bottom-left'
    | /*位于下方，左对齐*/ 'bottom-start'
    | /*位于下方，居中对齐*/ 'bottom'
    | /*位于下方，右对齐*/ 'bottom-end'
    | /*位于右下方*/ 'bottom-right'
    | /*位于左侧，顶部对齐*/ 'left-start'
    | /*位于左侧，居中对齐*/ 'left'
    | /*位于左侧，底部对齐*/ 'left-end'
    | /*位于右侧，顶部对齐*/ 'right-start'
    | /*位于右侧，居中对齐*/ 'right'
    | /*位于右侧，底部对齐*/ 'right-end' = 'auto';

  /**
   * 鼠标悬浮触发显示的延时，单位为毫秒
   */
  @property({ type: Number, reflect: true, attribute: 'open-delay' })
  public openDelay = 150;

  /**
   * 鼠标悬浮触发隐藏的延时，单位为毫秒
   */
  @property({ type: Number, reflect: true, attribute: 'close-delay' })
  public closeDelay = 150;

  /**
   * tooltip 的标题。仅 `variant="rich"` 时可使用。也可以通过 `slot="headline"` 设置
   */
  @property({ reflect: true })
  public headline?: string;

  /**
   * tooltip 的内容。也可以通过 `slot="content"` 设置
   */
  @property({ reflect: true })
  public content?: string;

  /**
   * 触发方式，支持多个值，用空格分隔。可选值包括：
   *
   * * `click`：点击时触发
   * * `hover`：鼠标悬浮时触发
   * * `focus`：聚焦时触发
   * * `manual`：只能通过编程方式打开和关闭 tooltip，不能再指定其他触发方式
   */
  @property({ reflect: true })
  public trigger:
    | /*点击时触发*/ 'click'
    | /*鼠标悬浮时触发*/ 'hover'
    | /*聚焦时触发*/ 'focus'
    | /*只能通过编程方式打开和关闭 tooltip，不能再指定其他触发方式*/ 'manual'
    | string = 'hover focus';

  /**
   * 是否禁用 tooltip
   */
  @property({
    type: Boolean,
    reflect: true,
    converter: booleanConverter,
  })
  public disabled = false;

  /**
   * 是否显示 tooltip
   */
  @property({
    type: Boolean,
    reflect: true,
    converter: booleanConverter,
  })
  public open = false;

  // 仅默认插槽的第一个非样式元素可以触发提示。
  @queryAssignedElements({ selector: ':not(style)' })
  private readonly targets!: HTMLElement[];

  private observeResize?: ObserveResize;
  private boundTarget?: HTMLElement;
  private listeners?: AbortController;
  private hoverTimeout!: number;
  private readonly popupRef: Ref<HTMLElement> = createRef();
  private readonly hasSlotController = new HasSlotController(
    this,
    'headline',
    'action',
  );
  private readonly definedController = new DefinedController(this, {
    needDomReady: true,
  });

  public constructor() {
    super();

    this.onDocumentClick = this.onDocumentClick.bind(this);
    this.onWindowScroll = this.onWindowScroll.bind(this);
    this.onFocus = this.onFocus.bind(this);
    this.onBlur = this.onBlur.bind(this);
    this.onClick = this.onClick.bind(this);
    this.onKeydown = this.onKeydown.bind(this);
    this.onMouseEnter = this.onMouseEnter.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);
  }

  private get target() {
    return this.targets[0];
  }

  @watch('placement', true)
  @watch('content', true)
  private async onPositionChange() {
    if (this.open) {
      await this.definedController.whenDefined();
      this.updatePositioner();
    }
  }

  @watch('open')
  private async onOpenChange() {
    const hasUpdated = this.hasUpdated;

    const duration = getDuration(this, 'short4');
    const easing = getEasing(this, 'standard');

    // 打开
    // 要区分是否首次渲染，首次渲染时不触发事件，不执行动画；非首次渲染，触发事件，执行动画
    if (this.open) {
      await this.definedController.whenDefined();

      if (!this.isConnected || !this.open || this.disabled || !this.target) {
        this.open = false;
        return;
      }

      // 先关闭页面中所有其他相同 variant 的 tooltip
      $(`mdui-tooltip[variant="${this.variant}"]`)
        .filter((_, element) => element !== this)
        .prop('open', false);

      if (!hasUpdated) {
        await this.updateComplete;
      }

      const popup = this.popupRef.value;
      if (!popup) {
        return;
      }
      await stopAnimations(popup);
      if (this.popupRef.value !== popup || !this.open) {
        return;
      }
      popup.hidden = false;
      // 使用顶层显示，避免有 transform 或 overflow 的祖先裁剪提示。
      if (popup.showPopover && !popup.matches(':popover-open'))
        popup.showPopover();
      this.updatePositioner();
      await animateTo(
        popup,
        [{ transform: 'scale(0)' }, { transform: 'scale(1)' }],
        {
          duration: hasUpdated ? duration : 0,
          easing,
        },
      );

      if (hasUpdated && this.open && this.popupRef.value === popup) {
        this.emit('opened');
      }

      return;
    }

    // 关闭
    if (hasUpdated) {
      const popup = this.popupRef.value;
      if (!popup) {
        return;
      }
      await stopAnimations(popup);
      await animateTo(
        popup,
        [{ transform: 'scale(1)' }, { transform: 'scale(0)' }],
        { duration, easing },
      );
      // 切换页面时组件可能已被移除，或已在关闭动画期间重新打开。
      if (this.popupRef.value !== popup || this.open) {
        return;
      }
      popup.hidePopover?.();
      popup.hidden = true;
      this.emit('closed');
    }
  }

  public override connectedCallback(): void {
    super.connectedCallback();

    document.addEventListener('pointerdown', this.onDocumentClick);

    this.definedController.whenDefined().then(() => this.bindTarget());
  }

  public override disconnectedCallback(): void {
    this.open = false;
    this.unbindTarget();
    document.removeEventListener('pointerdown', this.onDocumentClick);
    super.disconnectedCallback();
  }

  protected override willUpdate(changed: PropertyValues) {
    if (
      this.disabled ||
      !this.isConnected ||
      (this.hasUpdated && !this.target)
    ) {
      window.clearTimeout(this.hoverTimeout);
      this.open = false;
      return;
    }

    // 在属性反射和动画开始前处理取消，保持 open 与实际显示状态一致。
    if (
      this.hasUpdated &&
      changed.has('open') &&
      changed.get('open') !== this.open
    ) {
      const event = this.open ? 'open' : 'close';
      if (!this.emit(event, { cancelable: true }))
        this.open = changed.get('open');
    }
  }

  protected override render(): TemplateResult {
    const hasHeadline =
      this.isRich() &&
      (this.headline || this.hasSlotController.test('headline'));
    const hasAction = this.isRich() && this.hasSlotController.test('action');

    return html`<slot @slotchange=${this.bindTarget}></slot>
      <div
        ${ref(this.popupRef)}
        part="popup"
        class="popup"
        popover="manual"
        hidden
        @mouseenter=${this.onPopupEnter}
        @mouseleave=${this.onPopupLeave}
        @keydown=${this.onKeydown}
      >
        ${when(
          hasHeadline,
          () =>
            html`<slot name="headline" part="headline" class="headline">
              ${this.headline}
            </slot>`,
        )}
        <slot name="content" part="content" class="content">
          ${this.content}
        </slot>
        ${when(
          hasAction,
          () => html`<slot name="action" part="action" class="action"></slot>`,
        )}
      </div>`;
  }

  private isRich(): boolean {
    return this.variant === 'rich';
  }

  private unbindTarget() {
    window.clearTimeout(this.hoverTimeout);
    this.listeners?.abort();
    this.observeResize?.unobserve();
    this.observeResize = undefined;
    this.boundTarget = undefined;
  }

  private bindTarget() {
    if (!this.isConnected) return;
    const target = this.target;
    if (this.boundTarget === target) return;
    if (this.boundTarget) this.open = false;
    this.unbindTarget();
    if (!target) return;

    this.boundTarget = target;
    this.listeners = new AbortController();
    const { signal } = this.listeners;
    target.addEventListener('focus', this.onFocus, { signal });
    target.addEventListener('blur', this.onBlur, { signal });
    target.addEventListener('pointerdown', this.onClick, { signal });
    target.addEventListener('keydown', this.onKeydown, { signal });
    target.addEventListener('mouseenter', this.onMouseEnter, { signal });
    target.addEventListener('mouseleave', this.onMouseLeave, { signal });
    for (const ancestor of getOverflowAncestors(target)) {
      ancestor.addEventListener('scroll', this.onWindowScroll, { signal });
    }
    window.addEventListener('resize', this.onWindowScroll, { signal });
    this.observeResize = observeResize(target, () => this.updatePositioner());
  }

  private onPopupEnter() {
    window.clearTimeout(this.hoverTimeout);
  }

  private onPopupLeave() {
    if (this.hasTrigger('hover')) this.onMouseLeave();
    else if (this.hasTrigger('focus') && !this.matches(':focus-within'))
      this.open = false;
  }

  private requestClose() {
    if (!this.popupRef.value?.matches(':hover, :focus-within'))
      this.open = false;
  }

  private hasTrigger(trigger: string): boolean {
    const triggers = this.trigger.split(' ');
    return triggers.includes(trigger);
  }

  private onFocus() {
    if (this.disabled || !this.hasTrigger('focus')) return;
    window.clearTimeout(this.hoverTimeout);
    this.open = true;
  }

  private onBlur() {
    if (this.disabled || !this.open || !this.hasTrigger('focus')) {
      return;
    }

    this.requestClose();
  }

  private onClick(e: MouseEvent) {
    // e.button 为 0 时，为鼠标左键点击。忽略鼠标中间和右键
    if (this.disabled || e.button || !this.hasTrigger('click')) {
      return;
    }

    // 支持 hover 和 focus 触发时，点击时，不关闭 tooltip
    if (this.open && (this.hasTrigger('hover') || this.hasTrigger('focus'))) {
      return;
    }

    this.open = !this.open;
  }

  private onKeydown(e: KeyboardEvent) {
    if (this.disabled || !this.open || e.key !== 'Escape') {
      return;
    }

    e.stopPropagation();
    window.clearTimeout(this.hoverTimeout);
    this.open = false;
  }

  private onMouseEnter() {
    window.clearTimeout(this.hoverTimeout);
    if (this.disabled || this.open || !this.hasTrigger('hover')) {
      return;
    }

    if (this.openDelay) {
      this.hoverTimeout = window.setTimeout(() => {
        if (this.isConnected && !this.disabled && this.hasTrigger('hover'))
          this.open = true;
      }, this.openDelay);
    } else {
      this.open = true;
    }
  }

  private onMouseLeave() {
    window.clearTimeout(this.hoverTimeout);

    if (this.disabled || !this.open || !this.hasTrigger('hover')) {
      return;
    }

    // 同时使用 hover focus 时，leave 比 focus 先触发，导致 leave 后触发 focus，而显示 tooltip
    // 所以延迟执行 leave
    this.hoverTimeout = window.setTimeout(() => {
      this.requestClose();
    }, this.closeDelay || 50);
  }

  /**
   * 在 document 上点击时，根据条件判断是否关闭 tooltip
   */
  private onDocumentClick(e: MouseEvent) {
    if (this.disabled || !this.open) {
      return;
    }

    const path = e.composedPath();

    // 点击 tooltip 外部区域，直接关闭
    if (!path.includes(this)) {
      this.requestClose();
    }
  }

  private onWindowScroll() {
    window.requestAnimationFrame(() => this.updatePositioner());
  }

  private updatePositioner(): void {
    const target = this.target;
    if (!this.open || !this.isConnected || !target || !this.popupRef.value)
      return;
    const $popup = $(this.popupRef.value);

    const targetMargin = this.isRich() ? 0 : 4; // 触发目标和 popup 之间的间距
    const popupMargin = 4; // popup 和视口之间的间距

    // 触发目标的位置和宽高
    const targetRect = target.getBoundingClientRect();
    const targetTop = targetRect.top;
    const targetLeft = targetRect.left;
    const targetHeight = targetRect.height;
    const targetWidth = targetRect.width;

    // popup 的宽高
    const popupHeight = this.popupRef.value!.offsetHeight;
    const popupWidth = this.popupRef.value!.offsetWidth;

    // popup 在 x 轴和 y 轴占据的空间
    const popupXSpace = popupWidth + targetMargin + popupMargin;
    const popupYSpace = popupHeight + targetMargin + popupMargin;

    let transformOriginX: 'left' | 'right' | 'center';
    let transformOriginY: 'top' | 'bottom' | 'center';
    let top: number;
    let left: number;
    let placement = this.placement;

    // 自动判断 popup 方位
    if (placement === 'auto') {
      const $window = $(window);
      const hasTopSpace = targetTop > popupYSpace;
      const hasBottomSpace =
        $window.height() - targetTop - targetHeight > popupYSpace;
      const hasLeftSpace = targetLeft > popupXSpace;
      const hasRightSpace =
        $window.width() - targetLeft - targetWidth > popupXSpace;

      // rich 优先级为 bottom-right > bottom-left > top-right > top-left >
      //              bottom > top > right > left
      if (this.isRich()) {
        placement = 'bottom-right';

        if (hasBottomSpace && hasRightSpace) {
          placement = 'bottom-right';
        } else if (hasBottomSpace && hasLeftSpace) {
          placement = 'bottom-left';
        } else if (hasTopSpace && hasRightSpace) {
          placement = 'top-right';
        } else if (hasTopSpace && hasLeftSpace) {
          placement = 'top-left';
        } else if (hasBottomSpace) {
          placement = 'bottom';
        } else if (hasTopSpace) {
          placement = 'top';
        } else if (hasRightSpace) {
          placement = 'right';
        } else if (hasLeftSpace) {
          placement = 'left';
        }
      }
      // plain 优先级为 top > bottom > left > right
      else {
        placement = 'top';

        if (hasTopSpace) {
          placement = 'top';
        } else if (hasBottomSpace) {
          placement = 'bottom';
        } else if (hasLeftSpace) {
          placement = 'left';
        } else if (hasRightSpace) {
          placement = 'right';
        }
      }
    }

    // 根据 placement 计算 popup 的位置和方向
    const [position, alignment] = placement.split('-') as [
      'top' | 'bottom' | 'left' | 'right',
      'start' | 'end' | 'left' | 'right' | undefined,
    ];

    switch (position) {
      case 'top':
        transformOriginY = 'bottom';
        top = targetTop - popupHeight - targetMargin;
        break;
      case 'bottom':
        transformOriginY = 'top';
        top = targetTop + targetHeight + targetMargin;
        break;
      default:
        transformOriginY = 'center';
        switch (alignment) {
          case 'start':
            top = targetTop;
            break;
          case 'end':
            top = targetTop + targetHeight - popupHeight;
            break;
          default:
            top = targetTop + targetHeight / 2 - popupHeight / 2;
            break;
        }
        break;
    }

    switch (position) {
      case 'left':
        transformOriginX = 'right';
        left = targetLeft - popupWidth - targetMargin;
        break;
      case 'right':
        transformOriginX = 'left';
        left = targetLeft + targetWidth + targetMargin;
        break;
      default:
        transformOriginX = 'center';
        switch (alignment) {
          case 'start':
            left = targetLeft;
            break;
          case 'end':
            left = targetLeft + targetWidth - popupWidth;
            break;
          case 'left':
            transformOriginX = 'right';
            left = targetLeft - popupWidth - targetMargin;
            break;
          case 'right':
            transformOriginX = 'left';
            left = targetLeft + targetWidth + targetMargin;
            break;
          default:
            left = targetLeft + targetWidth / 2 - popupWidth / 2;
            break;
        }
        break;
    }

    if (this.placement === 'auto') {
      top = Math.max(
        popupMargin,
        Math.min(top, window.innerHeight - popupHeight - popupMargin),
      );
      left = Math.max(
        popupMargin,
        Math.min(left, window.innerWidth - popupWidth - popupMargin),
      );
    }

    $popup.css({
      top,
      left,
      transformOrigin: [transformOriginX, transformOriginY].join(' '),
    });
  }
}

export interface TooltipEventMap {
  open: CustomEvent<void>;
  opened: CustomEvent<void>;
  close: CustomEvent<void>;
  closed: CustomEvent<void>;
}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-tooltip': Tooltip;
  }
}
