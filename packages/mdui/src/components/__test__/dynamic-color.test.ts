import { assert } from '@open-wc/testing';
import { getColorFromImage } from '../../functions/getColorFromImage.js';
import { removeColorScheme } from '../../functions/removeColorScheme.js';
import { setColorScheme } from '../../functions/setColorScheme.js';

describe('dynamic color', () => {
  let target: HTMLElement;
  const read = (name: string, node = target): string =>
    getComputedStyle(node).getPropertyValue(`--mdui-color-${name}`).trim();

  beforeEach(() => {
    target = document.createElement('div');
    document.body.append(target);
  });

  afterEach(() => {
    removeColorScheme(target);
    target.remove();
  });

  // Google MCU e7dd2e6，种子色 #0061a4。
  it('resolves both modes and nested themes with the 2025 Tonal Spot default', () => {
    setColorScheme('#0061a4', { target });
    assert.equal(read('primary'), '63, 97, 136');
    assert.equal(read('primary-dark'), '175, 201, 235');
    assert.equal(read('surface-tint'), read('surface-tint-color'));
    const nested = document.createElement('div');
    target.append(nested);
    nested.className = 'mdui-theme-dark';
    assert.equal(read('primary', nested), read('primary-dark'));
    assert.equal(read('on-primary-fixed-variant', nested), '61, 86, 116');
    target.className += ' mdui-theme-dark';
    nested.className = 'mdui-theme-light';
    assert.equal(read('primary', nested), read('primary-light'));
  });

  it('honors contrast, watch palettes and the 2026 CMF second seed', () => {
    setColorScheme('#0061a4', {
      target,
      variant: 'expressive',
      contrastLevel: 0.5,
    });
    assert.equal(read('primary-light'), '0, 69, 119');
    setColorScheme('#0061a4', {
      target,
      variant: 'vibrant',
      contrastLevel: -1,
      platform: 'watch',
    });
    assert.equal(read('error-dim-dark'), '245, 134, 128');
    setColorScheme('#0061a4', {
      target,
      variant: 'cmf',
      secondaryColor: '#ee6611',
    });
    assert.equal(read('tertiary-container-light'), '243, 105, 22');
    assert.equal(read('tertiary-dark'), '255, 122, 49');
  });

  it('preserves a valid scheme on invalid input and removes custom colors', () => {
    setColorScheme('#fff', {
      target,
      specVersion: '2021',
      customColors: [{ name: 'music', value: '#0061a4', blend: false }],
    });
    assert.equal(read('music-light'), '54, 97, 142');
    assert.throws(
      () => setColorScheme('#fff', { target, contrastLevel: 2 }),
      RangeError,
    );
    assert.equal(read('music-light'), '54, 97, 142');
    const id = target.className;
    removeColorScheme(target);
    assert.equal(read('music-light'), '');
    assert.isNull(document.getElementById(id));
  });

  it('ranks opaque image colors, supports cropping and falls back for transparency', async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 4;
    canvas.height = 1;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = 'red';
    ctx.fillRect(0, 0, 2, 1);
    ctx.fillStyle = 'blue';
    ctx.fillRect(2, 0, 1, 1);
    const img = new Image();
    img.src = canvas.toDataURL();
    const colors = await getColorFromImage(img, { desired: 2 });
    assert.sameMembers(colors, ['#ff0000', '#0000ff']);
    assert.equal(await getColorFromImage(img), colors[0]);
    img.dataset.area = '2,0,1,1';
    assert.equal(await getColorFromImage(img), '#0000ff');
    img.dataset.area = '3,0,1,1';
    assert.deepEqual(
      await getColorFromImage(img, { desired: 2, fallbackColor: '#abcdef' }),
      ['#abcdef'],
    );
  });
});
