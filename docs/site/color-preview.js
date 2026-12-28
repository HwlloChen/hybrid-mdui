import {
  getColorFromImage,
  removeColorScheme,
  setColorScheme,
} from '../../packages/mdui/mdui.js';

const variants = [
  'tonal-spot',
  'expressive',
  'vibrant',
  'neutral',
  'monochrome',
  'fidelity',
  'content',
  'rainbow',
  'fruit-salad',
  'cmf',
];
const roles = ['primary', 'secondary', 'tertiary', 'error'];
const swatches = roles
  .map(
    (role) =>
      `<div style="background:rgb(var(--mdui-color-${role}));color:rgb(var(--mdui-color-on-${role}))">${role}</div>
   <div style="background:rgb(var(--mdui-color-${role}-container));color:rgb(var(--mdui-color-on-${role}-container))">${role} container</div>`,
  )
  .join('');

class ColorPreview extends HTMLElement {
  connectedCallback() {
    const t = (zh, en) =>
      document.documentElement.lang.startsWith('zh') ? zh : en;
    const sample = (mode, title) =>
      `<div class="mdui-theme-${mode}"><strong>${title}</strong><section>${swatches}</section></div>`;
    const contrastLabel = t('对比度', 'Contrast');
    this.innerHTML = `
      <div class="color-controls">
        <div class="color-row">
          <mdui-select name="variant" variant="outlined" end-icon="arrow_drop_down" label="${t('方案', 'Variant')}" value="tonal-spot">
            ${variants.map((v) => `<mdui-menu-item value="${v}">${v}</mdui-menu-item>`).join('')}
          </mdui-select>
          <mdui-segmented-button-group name="platform" aria-label="${t('平台', 'Platform')}" selects="single" value="phone" full-width>
            <mdui-segmented-button value="phone" icon="smartphone">${t('手机', 'Phone')}</mdui-segmented-button>
            <mdui-segmented-button value="watch" icon="watch">${t('手表', 'Watch')}</mdui-segmented-button>
          </mdui-segmented-button-group>
        </div>
        <div class="color-row">
          <mdui-color-picker name="seed" label="${t('种子色', 'Seed')}" value="#0061a4"></mdui-color-picker>
          <mdui-color-picker hidden name="second" label="${t('第二种子色', 'Second seed')}" value="#ee6611"></mdui-color-picker>
          <input hidden name="picture" type="file" accept="image/*">
          <mdui-button class="pick-image" variant="tonal" icon="image--outlined">${t('选择图片', 'Choose image')}</mdui-button>
          <span role="status"></span>
        </div>
        <div class="color-row">
          ${contrastLabel}
          <mdui-slider name="contrast" aria-label="${contrastLabel}" min="-1" max="1" step="0.1" value="0"></mdui-slider>
          <output></output>
        </div>
      </div>
      <div class="samples">${sample('light', t('浅色', 'Light'))}${sample('dark', t('深色', 'Dark'))}</div>
      <pre><code></code></pre>`;
    const control = (name) => this.querySelector(`[name="${name}"]`);
    const seed = control('seed');
    const second = control('second');
    const variant = control('variant');
    const platform = control('platform');
    const contrast = control('contrast');
    const picture = control('picture');
    const status = this.querySelector('[role=status]');
    const pickImage = this.querySelector('.pick-image');
    pickImage.onclick = () => picture.click();
    this.samples = this.querySelector('.samples');
    const update = () => {
      const options = {
        variant: variant.value,
        platform: platform.value,
        contrastLevel: Number(contrast.value.toFixed(1)),
      };
      const dual =
        variant.value === 'cmf' ||
        (variant.value === 'content' && platform.value === 'watch');
      second.hidden = !dual;
      if (dual) options.secondaryColor = second.value;
      this.querySelector('output').value = options.contrastLevel;
      setColorScheme(seed.value, { ...options, target: this.samples });
      this.querySelector('code').textContent =
        `setColorScheme('${seed.value}', ${JSON.stringify(options, null, 2)});`;
    };
    seed.addEventListener('input', update);
    second.addEventListener('input', update);
    // MDUI 单选控件允许再次点击来取消；配色引擎始终需要有效的方案和平台。
    for (const field of [variant, platform]) {
      let selected = field.value;
      field.addEventListener('change', () => {
        if (!field.value) {
          field.value = selected;
          return;
        }
        if (selected === field.value) return;
        selected = field.value;
        update();
      });
    }
    contrast.addEventListener('input', update);
    picture.onchange = async () => {
      const file = picture.files[0];
      if (!file) return;
      pickImage.loading = true;
      const image = new Image();
      const url = URL.createObjectURL(file);
      status.textContent = t('正在取色…', 'Extracting colors…');
      try {
        image.src = url;
        const colors = await getColorFromImage(image, {
          desired: 2,
          maxPixels: 65536,
        });
        if (!this.isConnected || file !== picture.files[0]) return;
        seed.value = colors[0];
        second.value = colors[1] ?? colors[0];
        status.textContent = colors.join(' · ');
        update();
      } catch {
        status.textContent = t('无法读取图片', 'Cannot read image');
      } finally {
        pickImage.loading = false;
        URL.revokeObjectURL(url);
      }
    };
    update();
  }
  disconnectedCallback() {
    removeColorScheme(this.samples);
  }
}
customElements.define('hybrid-color-preview', ColorPreview);
