import { assert, fixture, html, nextFrame } from '@open-wc/testing';
import '../skeleton.js';
import '../split-pane.js';
import type { Skeleton } from '../skeleton.js';
import type { SplitPane } from '../split-pane.js';

describe('skeleton', () => {
  it('preserves child geometry and blocks focus only while loading', async () => {
    const host = await fixture<Skeleton>(html`
      <mdui-skeleton>
        <button style="width: 88px; border-radius: 13px">Load</button>
        <span>More</span>
      </mdui-skeleton>
    `);
    await host.updateComplete;
    const button = host.querySelector('button')!;
    const surfaces = host.shadowRoot!.querySelectorAll<HTMLElement>(
      '[part="placeholder"]',
    );
    assert.lengthOf(surfaces, 2);
    assert.equal(surfaces[0].offsetWidth, button.offsetWidth);
    assert.equal(getComputedStyle(surfaces[0]).borderRadius, '13px');
    button.focus();
    assert.notEqual(document.activeElement, button);
    host.loaded = true;
    await host.updateComplete;
    button.focus();
    assert.equal(document.activeElement, button);
    assert.equal(button.offsetWidth, 88);
  });
});

describe('split pane', () => {
  const create = () =>
    fixture<SplitPane>(html`
      <mdui-split-pane style="width:424px;height:224px" min="10" max="90">
        <div slot="start">A</div>
        <div slot="end">B</div>
      </mdui-split-pane>
    `);

  it('respects constraints, direction, disabled state and vetoed input', async () => {
    const pane = await create();
    const divider =
      pane.shadowRoot!.querySelector<HTMLElement>('[part="divider"]')!;
    const key = (key: string) =>
      divider.dispatchEvent(new KeyboardEvent('keydown', { key }));
    pane.dir = 'rtl';
    pane.step = 5;
    key('ArrowLeft');
    assert.equal(pane.value, 55);
    pane.addEventListener('beforeinput', (event) => event.preventDefault(), {
      once: true,
    });
    key('End');
    assert.equal(pane.value, 55);
    key('Home');
    assert.equal(pane.value, 10);
    pane.disabled = true;
    key('End');
    await pane.updateComplete;
    assert.equal(divider.getAttribute('aria-valuenow'), '10');
    assert.equal(divider.tabIndex, -1);
  });

  it('snaps against usable space and hides the divider for a single pane', async () => {
    const pane = await create();
    pane.detents = '100px 75% 200 invalid';
    pane.collapse();
    assert.equal(pane.value, 25);
    pane.orientation = 'vertical';
    await pane.updateComplete;
    pane.snapToValue(55);
    assert.equal(pane.value, 50);
    pane.expand();
    assert.equal(pane.value, 75);
    pane.querySelector<HTMLElement>('[slot=end]')!.hidden = true;
    await nextFrame();
    assert.isTrue(
      pane.shadowRoot!.querySelector<HTMLElement>('[part="divider"]')!.hidden,
    );
  });
});
