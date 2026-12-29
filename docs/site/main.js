import { initAppearance } from './appearance.js';
import 'material-icons/iconfont/material-icons.css';
import '../../packages/mdui/mdui.css';
import * as mdui from '../../packages/mdui/mdui.js';

mdui.loadLocale(() => import('../../packages/mdui/locales/zh-cn.js'));
const applyAppearance = initAppearance();

if (window.frameElement?.hasAttribute('data-example')) {
  // Each trusted repository example gets its own document and script scope.
  const frame = window.frameElement;
  document.documentElement.lang = frame.ownerDocument.documentElement.lang;
  if (document.documentElement.lang === 'zh-cn') mdui.setLocale('zh-cn');
  window.mdui = mdui;
  document.body.style.cssText =
    'margin:0;padding:24px;text-align:center;box-sizing:border-box;overflow-wrap:anywhere';
  document.body.innerHTML = frame.dataset.example;
  for (const original of document.querySelectorAll('script')) {
    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = original.textContent.replace(
      /import\s+(\{[^}]+\})\s+from\s+['"]mdui\/functions\/[^'"]+['"];?/g,
      'const $1 = window.mdui;',
    );
    original.replaceWith(script);
  }
  new ResizeObserver(() => {
    frame.style.height =
      Math.max(Number(frame.dataset.min), document.body.offsetHeight) + 'px';
  }).observe(document.body);
} else {
  import('./site.js').then(({ start }) => start(applyAppearance));
}
