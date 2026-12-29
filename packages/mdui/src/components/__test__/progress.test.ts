import { assert } from '@open-wc/testing';
import '../circular-progress.js';
import '../linear-progress.js';
import '../loading-indicator.js';
import { circularMotion } from '../progress/motion.js';

describe('progress indicators', () => {
  it('matches MDUI’s alternating arc ends and independent outer rotation', () => {
    // 用非线性曲线检查每个半周期是否单独缓动。
    const sample = (ms: number) =>
      circularMotion(
        ms,
        (t) => t * t,
        (t) => t,
      );
    const half = 1333 / 2;
    const ends = (ms: number) => {
      const { start, end } = sample(ms);
      return [start * 360, end * 360];
    };
    assert.deepEqual(ends(0), [-5, 5]);
    assert.deepEqual(ends(half / 2), [-5, 72.5]);
    assert.deepEqual(ends(half), [-5, 275]);
    assert.deepEqual(ends(half * 1.5), [62.5, 275]);
    assert.deepEqual(ends(1333), [265, 275]);
    assert.equal(sample(1568).rotation, 0);
    assert.deepEqual(ends(5332), ends(0));
    assert.closeTo(sample(5332).rotation, 360 * (5332 / 1568 - 3), 0.001);
  });

  it('clamps progress and removes the numeric value when progress becomes unknown', async () => {
    for (const tag of [
      'mdui-linear-progress',
      'mdui-circular-progress',
      'mdui-loading-indicator',
    ] as const) {
      const element = document.createElement(tag);
      element.max = 100;
      element.value = 125;
      document.body.append(element);
      try {
        await element.updateComplete;
        assert.equal(element.getAttribute('aria-valuenow'), '100');
        assert.isNotEmpty(
          element
            .shadowRoot!.querySelector('[part="indicator"]')!
            .getAttribute('d'),
        );
        element.value = undefined;
        await element.updateComplete;
        assert.isFalse(element.hasAttribute('aria-valuenow'));
      } finally {
        element.remove();
      }
    }
  });
});
