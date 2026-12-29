import { property } from 'lit/decorators.js';
import { watch } from '@mdui/shared/decorators/watch.js';
import { booleanConverter } from '@mdui/shared/helpers/decorator.js';
import { ButtonBase } from './button-base.js';
import { expressiveStyle } from './expressive-style.js';
import type { CSSResultGroup, PropertyValues } from 'lit';

/** 普通按钮与图标按钮共享的尺寸、形状及切换行为。 */
export class ExpressiveButton<
  E extends { change: CustomEvent<void> },
> extends ButtonBase<E> {
  public static override styles: CSSResultGroup = [
    ButtonBase.styles,
    expressiveStyle,
  ];

  /** 按钮大小 */
  @property({ reflect: true })
  public size: 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' =
    'small';

  /** 默认形状。选中时切换到另一种形状 */
  @property({ reflect: true })
  public shape: 'round' | 'square' = 'round';

  /** 是否可选中 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public selectable = false;

  /** 是否已选中 */
  @property({ type: Boolean, reflect: true, converter: booleanConverter })
  public selected = false;

  /** 选中时的图标名，也可通过 selected-icon 插槽设置 */
  @property({ reflect: true, attribute: 'selected-icon' })
  public selectedIcon?: string;

  // 由按钮组管理，不覆盖按钮自身的 selectable 配置。
  @property({ type: Boolean, attribute: 'data-group-selectable' })
  protected groupSelectable = false;

  protected override get pressedState() {
    return this.groupSelectable || this.selectable
      ? String(this.selected)
      : undefined;
  }

  @watch('selected', true)
  private onSelectedChange() {
    if (!this.groupSelectable) {
      this.emit('change');
    }
  }

  protected override firstUpdated(changedProperties: PropertyValues) {
    super.firstUpdated(changedProperties);
    this.addEventListener('click', () => {
      if (this.selectable && !this.groupSelectable && !this.focusDisabled) {
        this.selected = !this.selected;
      }
    });
  }
}
