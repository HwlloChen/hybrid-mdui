import { html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import { MduiElement } from '@mdui/shared/base/mdui-element.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import { style } from './style.js';
import type { PropertyValues } from 'lit';
import type { StyleInfo } from 'lit/directives/style-map.js';

/**
 * @summary 骨架屏组件
 * @slot - 加载完成后显示的内容
 * @csspart placeholder - 占位表面
 * @cssprop --skeleton-color - 占位背景色
 * @cssprop --highlight-color - 扫光颜色
 * @cssprop --shape-corner - 默认圆角
 */
@customElement('mdui-skeleton')
export class Skeleton extends MduiElement<SkeletonEventMap> {
  public static override styles = [componentStyle, style];

  /** 占位形状。自动模式读取子元素圆角 */
  @property({ reflect: true })
  public shape: 'auto' | 'circular' | 'rounded' | 'square' = 'auto';

  /** 加载动效 */
  @property({ reflect: true })
  public animation: 'wave' | 'pulse' | 'none' = 'wave';

  /** 加载完成后显示内容 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public loaded = false;

  @state() private surfaces: StyleInfo[] = [];
  private resize?: ResizeObserver;
  private mutations?: MutationObserver;

  public override connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) this.observeContent();
  }

  public override disconnectedCallback() {
    this.stopObserving();
    super.disconnectedCallback();
  }

  protected override willUpdate(changed: PropertyValues) {
    // 首次渲染由 slotchange 初始化，后续切换时在本轮渲染中更新占位面。
    if (this.hasUpdated && (changed.has('loaded') || changed.has('shape'))) {
      this.observeContent();
    }
  }

  protected override render() {
    return html`
      <slot ?inert=${!this.loaded} @slotchange=${this.observeContent}></slot>
      <div class="layer" aria-hidden="true">
        ${this.surfaces.length
          ? this.surfaces.map(
              (surface) =>
                html`<div part="placeholder" style=${styleMap(surface)}></div>`,
            )
          : html`<div part="placeholder" class="fallback"></div>`}
      </div>
    `;
  }

  private stopObserving() {
    this.resize?.disconnect();
    this.mutations?.disconnect();
    this.resize = undefined;
    this.mutations = undefined;
  }

  private observeContent() {
    this.stopObserving();
    if (this.loaded || !this.isConnected) return;
    const elements = this.renderRoot.querySelector('slot')!.assignedElements();
    if (!elements.length) {
      if (this.surfaces.length) this.surfaces = [];
      return;
    }

    // 子元素仍参与原有的 flex / grid 排版，每个顶层元素绘制一个占位面。
    const measure = () => {
      const origin = this.getBoundingClientRect();
      this.surfaces = elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          left:
            rect.left - origin.left - this.clientLeft + this.scrollLeft + 'px',
          top: rect.top - origin.top - this.clientTop + this.scrollTop + 'px',
          width: rect.width + 'px',
          height: rect.height + 'px',
          borderRadius:
            this.shape === 'auto'
              ? getComputedStyle(element).borderRadius
              : undefined,
        };
      });
    };
    this.resize = new ResizeObserver(measure);
    this.mutations = new MutationObserver(measure);
    this.resize.observe(this);
    for (const element of elements) {
      this.resize.observe(element);
      this.mutations.observe(element, {
        attributeFilter: ['class', 'style', 'hidden', 'shape', 'size'],
      });
    }
    measure();
  }
}

export interface SkeletonEventMap {}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-skeleton': Skeleton;
  }
}
