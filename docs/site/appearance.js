import {
  getColorFromImage,
  getTheme,
  removeColorScheme,
  setColorScheme,
  setTheme,
} from '../../packages/mdui/mdui.js';

const themeKey = 'docs-theme';
const colorKey = 'docs-color';
const modes = {
  light: 'light_mode',
  dark: 'dark_mode',
  auto: 'brightness_auto',
};
const presets = [
  '#bb1614',
  '#9a25ae',
  '#0061a4',
  '#006e1c',
  '#695f00',
  '#006874',
];

function readTheme() {
  const theme = localStorage.getItem(themeKey);
  return Object.hasOwn(modes, theme) ? theme : 'auto';
}

function readColor() {
  const color = localStorage.getItem(colorKey);
  return /^#[\da-f]{6}$/i.test(color) ? color : null;
}

// Storage events reach both existing example frames and other open documentation tabs.
// New lazy-loaded examples read the current settings at startup.
export function initAppearance() {
  function apply(key) {
    if (!key || key === themeKey) {
      const theme = readTheme();
      setTheme(theme);
      const button = document.querySelector('#theme');
      if (button && !window.frameElement) {
        button.icon = modes[theme];
        document.querySelector('#theme-menu').value = theme;
      }
    }
    if (!key || key === colorKey) {
      const color = readColor();
      if (color) setColorScheme(color);
      else if (key) removeColorScheme();
      const picker = document.querySelector('#site-color');
      if (picker && !window.frameElement) picker.value = color || presets[1];
    }
  }
  apply();
  window.addEventListener('storage', (event) => apply(event.key));
  return apply;
}

// Adapted from MDUI 2's published pr-theme-select (shared-9NDmpxvJ)
// and color scheme settings (docs-DPuaXQ95). See the documentation credits.
export function appearanceControls(t) {
  const themeLabel = t('切换主题', 'Theme');
  const colorLabel = t('配色方案', 'Color scheme');
  return `<mdui-dropdown>
    <div slot="trigger">
      <mdui-tooltip content="${themeLabel}">
        <mdui-button-icon id="theme" icon="${modes[getTheme()]}" aria-label="${themeLabel}"></mdui-button-icon>
      </mdui-tooltip>
    </div>
    <mdui-menu id="theme-menu" selects="single" value="${getTheme()}">
      <mdui-menu-item value="light">${t('浅色', 'Light')}</mdui-menu-item>
      <mdui-menu-item value="dark">${t('深色', 'Dark')}</mdui-menu-item>
      <mdui-divider></mdui-divider>
      <mdui-menu-item value="auto">${t('跟随系统', 'System')}</mdui-menu-item>
    </mdui-menu>
  </mdui-dropdown>
  <mdui-dropdown stay-open-on-click>
    <div slot="trigger">
      <mdui-tooltip content="${colorLabel}">
        <mdui-button-icon id="palette" icon="palette--outlined" aria-label="${colorLabel}"></mdui-button-icon>
      </mdui-tooltip>
    </div>
    <mdui-card class="palette" variant="elevated">
      <div>${t('预设颜色', 'Preset colors')}</div>
      <div class="presets">${presets
        .map(
          (hex) =>
            `<mdui-button-icon size="extra-small" shape="square" data-color="${hex}" aria-label="${hex}" style="background-color:${hex}"></mdui-button-icon>`,
        )
        .join('')}</div>
      <mdui-color-picker id="site-color" label="${t('自选颜色', 'Custom color')}" value="${readColor() || presets[1]}"></mdui-color-picker>
      <input hidden type="file" accept="image/png,image/jpeg">
      <mdui-button variant="tonal" icon="image--outlined" id="wallpaper">${t('从壁纸提取颜色', 'Extract from image')}</mdui-button>
      <mdui-button variant="text" id="reset-color">${t('恢复默认配色', 'Reset colors')}</mdui-button>
      <span role="status"></span>
    </mdui-card>
  </mdui-dropdown>`;
}

export function bindAppearance(apply, t) {
  const menu = document.querySelector('#theme-menu');
  menu.addEventListener('change', () => {
    if (!menu.value) {
      menu.value = getTheme();
    } else if (menu.value !== getTheme()) {
      localStorage.setItem(themeKey, menu.value);
      apply(themeKey);
    }
  });
  const panel = document.querySelector('.palette');
  const file = panel.querySelector('input');
  const picker = panel.querySelector('mdui-color-picker');
  const wallpaper = panel.querySelector('#wallpaper');
  const status = panel.querySelector('[role="status"]');
  function choose(color) {
    status.textContent = '';
    if (color) localStorage.setItem(colorKey, color);
    else localStorage.removeItem(colorKey);
    apply(colorKey);
  }
  for (const button of panel.querySelectorAll('[data-color]')) {
    button.onclick = () => choose(button.dataset.color);
  }
  picker.addEventListener('change', () => choose(picker.value));
  panel.querySelector('#reset-color').onclick = () => choose(null);
  wallpaper.onclick = () => file.click();
  file.onchange = async () => {
    if (!file.files.length) return;
    const image = new Image();
    const url = URL.createObjectURL(file.files[0]);
    wallpaper.loading = true;
    try {
      image.src = url;
      const [color] = await getColorFromImage(image, {
        desired: 1,
        maxPixels: 65536,
      });
      if (panel.isConnected) choose(color);
    } catch {
      status.textContent = t('无法读取图片', 'Cannot read image');
    } finally {
      URL.revokeObjectURL(url);
      wallpaper.loading = false;
      file.value = '';
    }
  };
}
