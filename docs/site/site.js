import MarkdownIt from 'markdown-it';
import { setLocale } from '../../packages/mdui/functions/setLocale.js';
import { breakpoint } from '../../packages/mdui/functions/breakpoint.js';
import { appearanceControls, bindAppearance } from './appearance.js';
import logo from '../../packages/jetbrains-plugin/src/main/resources/META-INF/pluginIcon.svg';
import { renderApi } from './api.js';
import './site.css';
import './color-preview.js';

// Only render trusted Markdown bundled from this checkout.
const md = new MarkdownIt({ html: true });
const escape = md.utils.escapeHtml;
const $ = (selector) => document.querySelector(selector);
const groups = {
  'getting-started': ['开发指南', 'Getting started', 'near_me--rounded'],
  ai: ['AI 辅助开发', 'AI assistance', 'auto_awesome'],
  styles: ['样式', 'Styles', 'layers--rounded'],
  frameworks: ['与框架集成', 'Frameworks', 'workspaces--rounded'],
  components: ['组件', 'Components', 'widgets--rounded'],
  functions: ['函数', 'Functions', 'functions--rounded'],
  libraries: ['独立包', 'Libraries', 'local_mall--rounded'],
};
// Group order and page sequence from the stable docs route table. Additional
// pages in this checkout are included even when absent from that release.
const sequence = {
  'getting-started': [
    'installation',
    'usage',
    'typescript-support',
    'ide-support',
    'localization',
    'faq',
  ],
  styles: ['dark-mode', 'dynamic-color', 'prose', 'design-tokens'],
  frameworks: ['react', 'vue', 'angular', 'others'],
  functions: [
    'jq',
    'dialog',
    'alert',
    'confirm',
    'prompt',
    'snackbar',
    'getTheme',
    'setTheme',
    'getColorFromImage',
    'setColorScheme',
    'removeColorScheme',
    'loadLocale',
    'setLocale',
    'getLocale',
    'throttle',
    'observeResize',
    'breakpoint',
  ],
};
let lang, path, pages, order;
const t = (zh, en) => (lang === 'en' ? en : zh);
const link = (slug = '') => `#/${lang}/${slug}`;
const group = (slug) =>
  slug === 'index' ? 'getting-started' : slug.split('/')[0];

function label(slug, tag = 'small') {
  const heading = pages[slug].match(/^# (.+)/m)?.[1] || slug;
  const component = heading.match(/^(.+)组件 (\w+)$/);
  if (component) {
    return `${component[2]} <${tag}>${escape(component[1])}</${tag.split(' ')[0]}>`;
  }
  return escape(heading.replace(/ Component$/, ''));
}

// MDUI 2 docs shell and example markup, adapted from the published
// /zh-cn/docs/2/components/linear-progress page (docs-DPuaXQ95).
function shell(applyAppearance) {
  const search = t('搜索文档', 'Search docs');
  const language = t('切换语言', 'Language');
  document.body.innerHTML = `
    <mdui-layout class="layout">
      <mdui-top-app-bar class="appbar" scroll-behavior="elevate" order="1">
        <mdui-button-icon id="menu" icon="menu--rounded" aria-label="${t('菜单', 'Menu')}"></mdui-button-icon>
        <a href="${link()}" class="title"><img src="${logo}" width="32" height="32" alt=""><span>hybrid-mdui</span></a>
        <mdui-divider vertical class="divider"></mdui-divider>
        <a href="${link()}" class="subtitle">${t('文档', 'Docs')}</a>
        <div class="spacer"></div>
        <mdui-tooltip content="${language}">
          <mdui-button-icon class="lang" icon="translate" aria-label="${language}"></mdui-button-icon>
        </mdui-tooltip>
        ${appearanceControls(t)}
        <mdui-tooltip content="GitHub">
          <mdui-button-icon href="https://github.com/HwlloChen/hybrid-mdui" target="_blank" rel="noopener" aria-label="GitHub"><svg width="24" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.93-.89-1.18-.89-1.18-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.23 1.87.88 2.33.67.07-.52.28-.88.51-1.08-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.35-1.02.08-2.12 0 0 .67-.22 2.2.82a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.43 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.87 3.75-3.66 3.95.29.25.54.74.54 1.49v2.36c0 .21.15.46.55.38A8 8 0 0 0 8 0"/></svg></mdui-button-icon>
        </mdui-tooltip>
      </mdui-top-app-bar>
      <mdui-navigation-drawer class="drawer" close-on-esc close-on-overlay-click order="2">
        <div class="search-container" role="search">
          <mdui-search class="search" placeholder="${search}" empty-text="${t('未找到文档', 'No results')}"></mdui-search>
        </div>
        <mdui-list class="list"></mdui-list>
      </mdui-navigation-drawer>
      <mdui-layout-main class="layout-main"><div class="main"></div></mdui-layout-main>
    </mdui-layout>`;
  const drawer = $('.drawer');
  const field = $('.search');
  let desktop = breakpoint().up('md');
  drawer.open = desktop;
  window.onresize = () => {
    const next = breakpoint().up('md');
    if (next !== desktop) drawer.open = desktop = next;
  };
  $('#menu').onclick = () => (drawer.open = !drawer.open);
  drawer.onclick = (event) => {
    if (!desktop && event.target.closest('mdui-list-item[href]'))
      drawer.open = false;
  };
  field.suggestions = order.map((slug) => ({
    text: pages[slug].split('\n', 1)[0].slice(2),
    value: slug,
    group: groups[group(slug)][lang === 'en' ? 1 : 0],
  }));
  function goToPage(slug) {
    field.value = '';
    if (!desktop) drawer.open = false;
    location.hash = link(slug);
  }
  field.addEventListener('suggestion-select', (event) =>
    goToPage(event.detail.suggestion.value),
  );
  field.addEventListener('submit', (event) => {
    const query = field.value.trim().toLowerCase();
    const match = field.suggestions.find(
      ({ text, value }) =>
        text.toLowerCase().includes(query) ||
        value.toLowerCase().includes(query),
    );
    if (match) goToPage(match.value);
    else event.preventDefault();
  });
  document.onkeydown = (event) => {
    if (
      event.key === '/' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event
        .composedPath()
        .some((el) => el.matches?.('input, textarea, [contenteditable]'))
    ) {
      event.preventDefault();
      if (drawer.open) field.focus();
      else {
        drawer.addEventListener('opened', () => field.focus(), { once: true });
        drawer.open = true;
      }
    }
  };
  bindAppearance(applyAppearance, t);
}

function navigate() {
  const list = $('.drawer .list');
  const row = (
    slug,
  ) => `<mdui-list-item rounded href="${link(slug)}" ${slug === path ? 'active aria-current="page"' : ''}>
    ${label(slug, 'span slot="end-icon"')}</mdui-list-item>`;
  list.innerHTML = `<mdui-collapse value="${group(path)}" accordion>
    ${Object.entries(groups)
      .map(([key, [zh, en, icon]]) => {
        const items = order.filter((slug) => group(slug) === key);
        if (!items.length) return '';
        return `<mdui-collapse-item value="${key}">
        <mdui-list-item slot="header" rounded icon="${icon}">${t(zh, en)}
          <mdui-icon slot="end-icon" name="expand_more" class="arrow"></mdui-icon>
        </mdui-list-item>
        <div class="sublist">${items.map(row).join('')}</div>
      </mdui-collapse-item>`;
      })
      .join('')}
  </mdui-collapse>`;
  const collapse = list.querySelector('mdui-collapse');
  const arrows = () => {
    for (const item of collapse.children) {
      item
        .querySelector('.arrow')
        .classList.toggle('arrow-active', item.value === collapse.value);
    }
  };
  collapse.addEventListener('change', arrows);
  arrows();
  requestAnimationFrame(() => {
    const active = list.querySelector('[aria-current]');
    if (active?.isConnected && breakpoint().up('md'))
      active.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
}

function chapters() {
  const i = order.indexOf(path);
  const card = (slug, dir, text) =>
    slug
      ? `
    <mdui-card href="${link(slug)}" variant="filled" class="${dir}">
      <div class="overline"><mdui-icon name="east--rounded"></mdui-icon>${text}</div>
      <div class="title">${label(slug)}</div>
    </mdui-card>`
      : '';
  return `<div class="nav">${card(order[i - 1], 'prev', t('上一章', 'Previous'))}
    ${card(order[i + 1], 'next', t('下一章', 'Next'))}</div>`;
}

function article(source, api) {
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
    const expandable = options.includes('expandable');
    return `<div class="example"><div class="demo" data-slot="${n}"></div>
      <mdui-collapse accordion value="${expandable ? '' : 'one'}">
        <mdui-collapse-item value="one">
          ${code}
          ${expandable ? `<mdui-button slot="header" class="source" variant="text" full-width end-icon="arrow_drop_down">${t('源码', 'Source')}</mdui-button>` : ''}
        </mdui-collapse-item>
      </mdui-collapse></div>`;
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
  const reference =
    path.startsWith('components/') &&
    !source.includes('{#api}') &&
    !source.includes('{#properties}')
      ? renderApi(api[path.split('/')[1]], md, t)
      : '';
  $('.main').innerHTML =
    `<main class="container mdui-prose"><article>${html}${reference}</article>${chapters()}</main>
    <aside class="contents"><div class="title">${t('本页目录', 'On this page')}</div>
      <mdui-list class="items"></mdui-list></aside>`;
  if (path.startsWith('components/') && lang === 'zh-cn')
    $('article h1').innerHTML = label(path);
  for (const heading of document.querySelectorAll(
    'article h2,article h3,article h4',
  )) {
    const id = heading.textContent.match(/\{#([^}]+)\}$/)?.[1];
    if (!id) continue;
    heading.id = id;
    heading.innerHTML = heading.innerHTML.replace(/\s*\{#[^}]+\}$/, '');
    const href = `${link(path)}@${id}`;
    $('.contents .items').insertAdjacentHTML(
      'beforeend',
      `<mdui-list-item rounded class="item ${heading.tagName === 'H2' ? 'item-bold' : ''}" href="${href}">${escape(heading.textContent)}</mdui-list-item>`,
    );
    if (!heading.querySelector('a'))
      heading.innerHTML = `<a href="${href}">${heading.innerHTML}</a>`;
  }
  for (const a of document.querySelectorAll('article a[href]')) {
    const href = a.getAttribute('href');
    if (href.startsWith('#/')) continue;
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
      /dialog|layout|navigation|menu|dropdown|select|snackbar|split-button|app-bar|functions|search/.test(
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

export function start(applyAppearance) {
  async function render() {
    const hash = location.hash;
    const [route, anchor] = hash.slice(2).split('@');
    const [locale, ...parts] = route.split('/');
    const nextLang = locale === 'en' ? 'en' : 'zh-cn';
    const files =
      nextLang === 'en'
        ? await import('./english.js')
        : await import('./chinese.js');
    const api =
      parts[0] === 'components' ? (await files.loadApi()).default : undefined;
    if (location.hash !== hash) return;
    if (nextLang !== lang) {
      lang = nextLang;
      pages = files.default;
      order = Object.keys(groups).flatMap((key) => {
        const first = (sequence[key] || []).map((name) => key + '/' + name);
        const available = Object.keys(pages)
          .filter((slug) => slug.startsWith(key + '/'))
          .sort();
        return [
          ...first.filter((slug) => available.includes(slug)),
          ...available.filter((slug) => !first.includes(slug)),
        ];
      });
      order.unshift('index');
      document.documentElement.lang = lang;
      setLocale(lang === 'zh-cn' ? 'zh-cn' : 'en-us');
      shell(applyAppearance);
      path = undefined;
    }
    const slug = Object.hasOwn(pages, parts.join('/'))
      ? parts.join('/')
      : 'index';
    const pageChanged = path !== slug;
    if (pageChanged) {
      path = slug;
      document.title =
        pages[path].split('\n', 1)[0].slice(2) + ' · hybrid-mdui';
      $('.search').value = '';
      navigate();
      article(pages[path], api);
    }
    $('.lang').href =
      `#/${t('en', 'zh-cn')}/${path}${anchor ? '@' + anchor : ''}`;
    for (const item of document.querySelectorAll('.contents .item')) {
      item.active = item.getAttribute('href') === hash;
    }
    const target = anchor && document.getElementById(anchor);
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    if (pageChanged) {
      // 等待布局和折叠面板完成首次渲染，再定位到新页面的章节。
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
      if (location.hash !== hash) return;
    }
    target.scrollIntoView({ behavior: pageChanged ? 'instant' : 'auto' });
  }
  window.addEventListener('hashchange', render);
  render();
}
