import { assert, fixture, html, nextFrame } from '@open-wc/testing';
import '../card.js';
import '../search.js';
import '../tooltip.js';
import type { Card } from '../card.js';
import type { Search } from '../search.js';
import type { Tooltip } from '../tooltip.js';

describe('card', () => {
  it('keeps actions independent of keyboard selection', async () => {
    const card = await fixture<Card>(html`
      <mdui-card selectable>
        Card
        <mdui-button-icon slot="actions">A</mdui-button-icon>
      </mdui-card>
    `);
    card.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    await card.updateComplete;
    assert.equal(card.ariaPressed, 'true');
    card.querySelector('mdui-button-icon')!.click();
    assert.isTrue(card.selected);
    card.disabled = true;
    card.click();
    assert.isTrue(card.selected);
  });
});

describe('search', () => {
  it('keeps focus on clear and selects a filtered suggestion after composition', async () => {
    const search = await fixture<Search>(
      html`<mdui-search value="a"></mdui-search>`,
    );
    search.suggestions = ['London', { text: 'Paris', value: 'PAR' }];
    const input = search.shadowRoot!.querySelector('input')!;
    const key = (key: string, isComposing = false) =>
      input.dispatchEvent(
        new KeyboardEvent('keydown', { key, isComposing, bubbles: true }),
      );
    search.focus();
    await search.updateComplete;
    const clear = search.shadowRoot!.querySelector<HTMLElement>(
      '[part="clear-button"]',
    )!;
    clear.focus();
    clear.click();
    await search.updateComplete;
    assert.isTrue(search.open);
    assert.equal(search.value, '');
    assert.equal(search.shadowRoot!.activeElement, input);
    input.value = 'pa';
    input.dispatchEvent(new InputEvent('input'));
    await search.updateComplete;
    key('ArrowDown');
    key('Enter', true);
    assert.isTrue(search.open);
    key('Enter');
    assert.equal(search.value, 'PAR');
    assert.isFalse(search.open);
  });
});

describe('tooltip', () => {
  it('binds the first default element even when added or replaced later', async () => {
    const tip = await fixture<Tooltip>(html`
      <mdui-tooltip variant="rich" trigger="hover" open-delay="0">
        <span slot="headline">Title</span>
      </mdui-tooltip>
    `);
    const first = document.createElement('button');
    tip.append(first);
    await nextFrame();
    first.dispatchEvent(new MouseEvent('mouseenter'));
    assert.isTrue(tip.open);
    const second = document.createElement('button');
    first.replaceWith(second);
    await nextFrame();
    first.dispatchEvent(new MouseEvent('mouseenter'));
    assert.isFalse(tip.open);
    second.dispatchEvent(new MouseEvent('mouseenter'));
    assert.isTrue(tip.open);
  });

  it('can reopen after a canceled transition', async () => {
    const tip = await fixture<Tooltip>(html`
      <mdui-tooltip trigger="manual" content="Help"
        ><button>Target</button></mdui-tooltip
      >
    `);
    tip.addEventListener('open', (event) => event.preventDefault(), {
      once: true,
    });
    tip.open = true;
    await tip.updateComplete;
    assert.isFalse(tip.open);
    tip.open = true;
    await tip.updateComplete;
    assert.isTrue(tip.open);
    tip.addEventListener('close', (event) => event.preventDefault(), {
      once: true,
    });
    tip.open = false;
    await tip.updateComplete;
    assert.isTrue(tip.open);
  });

  it('cancels stale hover delays on reentry and disable', async () => {
    const tip = await fixture<Tooltip>(html`
      <mdui-tooltip trigger="hover" open-delay="0" close-delay="1">
        <button>Target</button>
      </mdui-tooltip>
    `);
    const hover = (type: string) =>
      tip.firstElementChild!.dispatchEvent(new MouseEvent(type));
    hover('mouseenter');
    hover('mouseleave');
    hover('mouseenter');
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.isTrue(tip.open);
    tip.open = false;
    tip.openDelay = 1;
    hover('mouseenter');
    tip.disabled = true;
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.isFalse(tip.open);
  });
});
