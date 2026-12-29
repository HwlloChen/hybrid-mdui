import { html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { componentStyle } from '@mdui/shared/lit-styles/component-style.js';
import { ProgressBase } from '../progress/progress-base.js';
import { loadingShape } from './shapes.js';
import { style } from './style.js';
import type { CSSResultGroup, TemplateResult } from 'lit';

/**
 * @summary 加载指示器组件
 *
 * ```html
 * <mdui-loading-indicator contained></mdui-loading-indicator>
 * ```
 *
 * @csspart indicator - 变形的指示器
 * @cssprop --size - 组件的宽度和高度
 * @cssprop --indicator-color - 指示器颜色
 * @cssprop --container-color - 圆形容器颜色
 */
@customElement('mdui-loading-indicator')
export class LoadingIndicator extends ProgressBase<LoadingIndicatorEventMap> {
  public static override styles: CSSResultGroup = [componentStyle, style];

  /** 是否显示圆形容器，适合叠放在图片等内容上 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public contained = false;

  protected override render(): TemplateResult {
    const { d, rotation } = loadingShape(
      this.time,
      this.indeterminate ? undefined : this.progress,
    );
    return html`<svg viewBox="-24 -24 48 48" aria-hidden="true">
      <path part="indicator" transform="rotate(${rotation})" d=${d}></path>
    </svg>`;
  }
}

export interface LoadingIndicatorEventMap {}

declare global {
  interface HTMLElementTagNameMap {
    'mdui-loading-indicator': LoadingIndicator;
  }
}
