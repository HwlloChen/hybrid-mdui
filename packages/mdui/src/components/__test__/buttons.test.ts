import { assert, fixture, html } from '@open-wc/testing';
import '../button-group.js';
import type { ButtonGroup } from '../button-group.js';
import type { Button } from '../button.js';

describe('expressive buttons', () => {
  it('keeps the native pressed state in sync and ignores loading clicks', async () => {
    const item = await fixture<Button>(
      html`<mdui-button selectable selected-icon="check">Save</mdui-button>`,
    );
    const native = item.shadowRoot!.querySelector('button')!;
    assert.equal(native.getAttribute('aria-pressed'), 'false');
    item.click();
    await item.updateComplete;
    assert.equal(native.getAttribute('aria-pressed'), 'true');
    assert.isNotNull(
      item.shadowRoot!.querySelector('slot[name="selected-icon"]'),
    );
    item.loading = true;
    await item.updateComplete;
    item.click();
    assert.isTrue(item.selected);
  });

  it('keeps one selection, emits once, and reconciles changes to the items', async () => {
    const group = await fixture<ButtonGroup>(html`
      <mdui-button-group selects="single" required>
        <mdui-button value="a">A</mdui-button>
        <mdui-button-icon icon="edit" value="b"></mdui-button-icon>
      </mdui-button-group>
    `);
    const item = group.querySelector('mdui-button-icon')!;
    let changes = 0;
    group.addEventListener('change', () => changes++);
    assert.equal(group.value, 'a');
    item.click();
    item.click();
    await item.updateComplete;
    assert.equal(group.value, 'b');
    assert.equal(changes, 1);
    group.selects = 'multiple';
    await group.updateComplete;
    assert.deepEqual(group.value, ['b']);
    item.remove();
    await Promise.resolve();
    assert.deepEqual(group.value, ['a']);
    assert.isFalse(item.hasAttribute('data-group-selectable'));
  });
});
