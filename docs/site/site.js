import MarkdownIt from 'markdown-it';
import { setLocale } from '../../packages/mdui/functions/setLocale.js';
import { setTheme } from '../../packages/mdui/functions/setTheme.js';
import logo from '../../packages/jetbrains-plugin/src/main/resources/META-INF/pluginIcon.svg';
import './site.css';
import './color-preview.js';

// Only render trusted Markdown bundled from this checkout.
const md = new MarkdownIt({ html: true });
const escape = md.utils.escapeHtml;
const icon = (name) =>
  `<span class="material-icons-round" aria-hidden="true">${name}</span>`;
const $ = (selector) => document.querySelector(selector);
const groups = {
  'getting-started': ['开始使用', 'Getting started', 'rocket_launch'],
  components: ['组件', 'Components', 'widgets'],
  styles: ['样式', 'Styles', 'palette'],
  functions: ['函数', 'Functions', 'functions'],
  frameworks: ['框架集成', 'Frameworks', 'layers'],
  libraries: ['扩展库', 'Libraries', 'extension'],
  ai: ['AI', 'AI', 'auto_awesome'],
};
let lang, path, pages;
const t = (zh, en) => (lang === 'en' ? en : zh);
const link = (slug = '') => `#/${lang}/${slug}`;
const title = (slug) =>
  pages[slug]
    ?.match(/^# (.+)/m)?.[1]
    .replace('组件 ', ' ')
    .replace(/ Component$/, '') || slug;
function article(source) {
  const examples = [];
  const sharedStyles = [];
  const standardFence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, i, ...args) => {
    const token = tokens[i];
    const [language, ...options] = token.info.split(',');
    token.info = language;
    const code = standardFence(tokens, i, ...args);
    if (language !== 'html' || !options.includes('example')) return code;
    const n = examples.push(token.content) - 1;
    return `<section class="example"><div data-slot="${n}"></div><details><summary>${t('示例代码', 'Example code')}</summary>${code}</details></section>`;
  };
  // Extract only page-level styles, keeping styles in fenced snippets intact.
  const tokens = md.parse(source, {});
  for (const token of tokens) {
    if (token.type === 'html_block' && token.content.startsWith('<style>')) {
      sharedStyles.push(token.content);
    }
  }
  const html = md.renderer.render(tokens, md.options, {});
  md.renderer.rules.fence = standardFence;
  $('main').innerHTML =
    `<article class="mdui-prose">${html}</article><aside></aside>`;
  for (const heading of document.querySelectorAll(
    'article h2,article h3,article h4',
  )) {
    const id = heading.textContent.match(/\{#([^}]+)\}$/)?.[1];
    if (!id) continue;
    heading.id = id;
    heading.innerHTML = heading.innerHTML.replace(/\s*\{#[^}]+\}$/, '');
    if (heading.tagName === 'H2')
      $('aside').insertAdjacentHTML(
        'beforeend',
        `<a href="${link(path)}@${id}">${escape(heading.textContent)}</a>`,
      );
  }
  for (const a of document.querySelectorAll('article a[href]')) {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) a.href = link(path) + '@' + href.slice(1);
    else if (/^\/(zh-cn|en)\/docs\/2(\/|$)/.test(href))
      a.href = link(
        href.replace(/^\/(zh-cn|en)\/docs\/2\/?/, '').replace('#', '@'),
      );
  }
  for (const slot of document.querySelectorAll('[data-slot]')) {
    const frame = document.createElement('iframe');
    frame.loading = 'lazy';
    frame.title =
      t('交互示例', 'Live example') + ' ' + (Number(slot.dataset.slot) + 1);
    frame.dataset.example =
      sharedStyles.join('\n') + examples[slot.dataset.slot];
    frame.dataset.min =
      /dialog|layout|navigation|menu|dropdown|select|snackbar|split-button|app-bar|functions/.test(
        path,
      )
        ? 320
        : 108;
    // 为触发按钮、展开的选色面板和示例上下内边距预留空间。
    if (frame.dataset.example.includes('<mdui-color-picker')) {
      frame.dataset.min = 384;
    }
    frame.style.height = frame.dataset.min + 'px';
    frame.src = location.pathname + '?example';
    slot.append(frame);
  }
  for (const pre of document.querySelectorAll('pre')) {
    const button = document.createElement('mdui-button-icon');
    button.title = t('复制代码', 'Copy code');
    button.icon = 'content_copy';
    button.setAttribute('aria-label', button.title);
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(
          pre.querySelector('code').textContent,
        );
        button.icon = 'check';
      } catch {
        getSelection().selectAllChildren(pre.querySelector('code'));
      }
    };
    pre.prepend(button);
  }
}

async function render() {
  const hash = location.hash;
  const [route, anchor] = hash.slice(2).split('@');
  const [locale, ...parts] = route.split('/');
  if (pages && locale === lang && parts.join('/') === path) {
    window.scrollTo(0, 0);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
    return;
  }
  lang = locale === 'en' ? 'en' : 'zh-cn';

  const files =
    lang === 'en' ? await import('./english.js') : await import('./chinese.js');
  if (location.hash !== hash) return;
  pages = files.default;
  const slug = parts.join('/');
  path = Object.hasOwn(pages, slug) ? slug : 'index';
  document.documentElement.lang = lang;
  setLocale(lang === 'zh-cn' ? 'zh-cn' : 'en-us');
  document.title = title(path) + ' · hybrid-mdui';
  document.body.innerHTML = `<header>
    <mdui-button-icon id="menu" icon="menu" aria-label="${t('菜单', 'Menu')}"></mdui-button-icon>
    <a class="brand" href="${link()}"><img width="36" src="${logo}" alt="">hybrid-mdui</a>
    <mdui-text-field class="search" icon="search" clearable placeholder="${t('搜索文档', 'Search docs')}" aria-label="${t('搜索文档', 'Search docs')}" variant="outlined"></mdui-text-field>
    <a class="lang" href="#/${t('en', 'zh-cn')}/${path}">${icon('translate')}${t('EN', '中文')}</a>
    <mdui-button-icon id="theme" aria-label="${t('切换主题', 'Toggle theme')}" icon="${document.documentElement.classList.contains('mdui-theme-dark') ? 'light_mode' : 'dark_mode'}"></mdui-button-icon>
    <a class="github" href="https://github.com/HwlloChen/hybrid-mdui" target="_blank" rel="noopener" aria-label="GitHub"><svg width="24" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.93-.89-1.18-.89-1.18-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.23 1.87.88 2.33.67.07-.52.28-.88.51-1.08-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.87 3.75-3.66 3.95.29.25.54.74.54 1.49v2.36c0 .21.15.46.55.38A8 8 0 0 0 8 0"/></svg></a>
  </header><div class="shade"></div><nav></nav><main></main>`;
  function navigate(query = '') {
    const items = Object.keys(pages).filter((s) =>
      (title(s) + ' ' + s).toLowerCase().includes(query.toLowerCase()),
    );
    const row = (s, name, ico = '') =>
      `<a href="${link(s)}" ${path === s ? 'aria-current="page"' : ''}>${ico}${escape(name)}</a>`;
    $('nav').innerHTML =
      (items.includes('index')
        ? row('index', title('index'), icon('description'))
        : '') +
      Object.entries(groups)
        .map(([key, [zh, en, ico]]) => {
          const list = items.filter((s) => s.startsWith(key + '/'));
          if (!list.length) return '';
          return `<details ${query || list.includes(path) || (path === 'index' && key === 'getting-started') ? 'open' : ''}><summary>${icon(ico)}${t(zh, en)}${icon('expand_more')}</summary>${list.map((s) => row(s, title(s))).join('')}</details>`;
        })
        .join('') +
      (!items.length ? `<p>${t('未找到文档', 'No results')}</p>` : '');
  }
  navigate();
  article(pages[path]);
  const close = () => $('nav').classList.remove('show');
  $('#menu').onclick = () => $('nav').classList.toggle('show');
  $('.shade').onclick = close;
  $('nav').onclick = (e) => {
    if (e.target.closest('a')) close();
  };
  $('.search').oninput = (e) => {
    navigate(e.target.value.trim());
    $('nav').classList.add('show');
  };
  document.onkeydown = (e) => {
    if (e.key === '/' && e.target !== $('.search')) {
      e.preventDefault();
      $('.search').focus();
    }
    if (e.key === 'Escape') {
      close();
      $('.search').blur();
    }
  };
  $('#theme').onclick = () => {
    const theme = document.documentElement.classList.contains('mdui-theme-dark')
      ? 'light'
      : 'dark';
    localStorage.setItem('docs-theme', theme);
    setTheme(theme);
    $('#theme').icon = theme === 'light' ? 'dark_mode' : 'light_mode';
    document
      .querySelectorAll('iframe')
      .forEach((f) =>
        f.contentDocument?.documentElement.classList.replace(
          'mdui-theme-' + (theme === 'light' ? 'dark' : 'light'),
          'mdui-theme-' + theme,
        ),
      );
  };
  const active = $('nav [aria-current]');
  if (active && active.offsetTop > $('nav').clientHeight - 80)
    $('nav').scrollTop = active.offsetTop - 100;
  window.scrollTo(0, 0);
  if (anchor) document.getElementById(anchor)?.scrollIntoView();
}
window.addEventListener('hashchange', render);
render();
