<p align="center">
  <a href="https://www.mdui.org/">
    <img src="https://raw.githubusercontent.com/zdhxiong/mdui/953011ce2911e2e64b6cb242729df82664f6a78a/packages/jetbrains-plugin/src/main/resources/META-INF/pluginIcon.svg" alt="mdui logo" width="165" height="165"/>
  </a>
</p>

<h1 align="center">mdui</h1>

<p align="center">
  A Material Design 3 (Material You) library of Web Components.
  <br/>
  <a href="https://www.mdui.org"><strong>https://www.mdui.org</strong></a>
  <br/>

> Because mdui is not being actively maintained, many md3e features are not included in original mdui. So I forked it and try to add other projects' components into this.

  <br/>
  <a href="https://www.npmjs.com/package/mdui">
    <img src="https://img.shields.io/npm/v/mdui.svg" alt="npm version"/>
  </a>
  <a href="https://cdn.jsdelivr.net/npm/mdui/mdui.css">
    <img src="https://badgen.net/badgesize/gzip/https://cdn.jsdelivr.net/npm/mdui/mdui.css?label=CSS%20gzip%20size" alt="CSS gzip size"/>
  </a>
  <a href="https://cdn.jsdelivr.net/npm/mdui/mdui.esm.js">
    <img src="https://badgen.net/badgesize/gzip/https://cdn.jsdelivr.net/npm/mdui/mdui.esm.js?label=JS%20gzip%20size" alt="JS gzip size"/>
  </a>
  <a href="https://www.npmjs.com/package/mdui">
    <img src="https://badgen.net/npm/dt/mdui" alt="downloads"/>
  </a>
  <a href="https://github.com/zdhxiong/mdui/blob/v2/packages/mdui/LICENSE">
    <img src="https://badgen.net/npm/license/mdui" alt="license"/>
  </a>
</p>

<hr/>

- 🧩 Works with all frameworks
- 🚛 Works with CDNs
- 🏙️ Material 3 design system
- 🌛 Includes dark theme and dynamic color
- 🆚 Optimized for WebStorm and VSCode
- 😸 Open source

## Docs

[hybrid-mdui 中文文档](https://hwllochen.github.io/hybrid-mdui/#/zh-cn/) · [English documentation](https://hwllochen.github.io/hybrid-mdui/#/en/)

[Deploy docs to GitHub Pages](.github/workflows/pages.yml) builds and publishes `dist/` on pushes to `v2`. To redeploy, run the workflow manually on `v2`. In **Settings → Pages**, select **GitHub Actions** as the source and manage any custom domain there. The `github-pages` environment must allow deployments from `v2`.

The hybrid-mdui documentation site uses the local component build and the Markdown files in `docs/zh-cn` and `docs/en`. With Node.js 22+ and pnpm 10+, run the following from a fresh checkout.

```sh
pnpm install --frozen-lockfile
pnpm run build:jq
pnpm run build:shared
pnpm run build:icons-shared
pnpm run build:mdui-dev
pnpm run docs
```

Open the Vite root page. Use `pnpm run dev-only` to also watch component sources, or `pnpm run docs:build` to generate the static site in `dist/`. Fenced `html,example` blocks run as trusted code in separate frames.

The site layout follows the [published MDUI 2 docs](https://www.mdui.org/en/docs/2/components/linear-progress). Component reference tables use the upstream manifest helpers and the translations in `docs/{en,zh-cn}.json`. After editing public component APIs, run `pnpm run customElements:mdui` to refresh the manifest. Restart Vite after changing translations.

### Dynamic color

The component build compiles Google's [Material Color Utilities](https://github.com/material-foundation/material-color-utilities/tree/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript) into `packages/mdui/internal/mcu` with its Apache-2.0 license. The upstream npm release 0.4.0 lacks the 2026 CMF scheme. The source archive is pinned by commit and lockfile integrity. After updating the pin, run `pnpm run compile:colors` before using the TypeScript watcher.

### Upstream MDUI documentation

- [English](https://www.mdui.org/en/docs/2/)
- [简体中文](https://www.mdui.org/zh-cn/docs/2/)

## Installation

```sh
npm install mdui --save
```

## Usage

Import CSS and JS:

```js
import 'mdui/mdui.css';
import 'mdui';
```

Use the component:

```html
<mdui-button>Button</mdui-button>
```

## Using CDN

```html
<!doctype html>
<html>
  <head>
    <meta charset="UTF-8" />
    <link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css" />
    <script src="https://unpkg.com/mdui@2/mdui.global.js"></script>
  </head>
  <body>
    <mdui-button>Hello, world!</mdui-button>
  </body>
</html>
```

## License

[MIT](https://github.com/zdhxiong/mdui/blob/v2/packages/mdui/LICENSE)
