# Introduction

hybrid-mdui extends MDUI 2 with Web Components from other projects and Material Design 3 Expressive features. The CDN examples below use upstream MDUI 2. Live component examples use the local build.

> You are currently reading the documentation for mdui 2!
>
> For mdui 1 documentation, please visit [www.mdui.org/docs/](https://www.mdui.org/docs/).

## Getting Started {#getting-started}

To use mdui, import the CSS and JS files from the CDN.

For npm installation instructions, refer to the [Installation](/en/docs/2/getting-started/installation) section.

**Importing Files**

Add the following lines to your page's `<head>` tag:

```html
<link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css" />
<script src="https://unpkg.com/mdui@2/mdui.global.js"></script>
```

To use the icon attribute (for example, `icon="search"` in `<mdui-button icon="search"></mdui-button>`), include the CSS file for the icon. Refer to [Using Material Icons](/en/docs/2/components/icon#usage-material-icons) for more information.

mdui works independently of third-party libraries and is ready to use once the files are included.

## Simplest Page Template {#template}

Below is the simplest page template. You can add more components and content to build your website.

```html,playgroundId=183
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, shrink-to-fit=no"/>
    <meta name="renderer" content="webkit"/>

    <link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css">
    <script src="https://unpkg.com/mdui@2/mdui.global.js"></script>
    <!-- Include the icon's CSS file if using the icon attribute -->

    <title>Hello, world!</title>
  </head>
  <body>
    <mdui-button>Hello, world!</mdui-button>
  </body>
</html>
```

## Using this site {#site}

Use the menu to toggle the drawer. Press `/` to focus search, then type and press Enter to open the first result. Use the arrow keys to select a result. Clear to restore all suggestions or press Escape to close. Select **Source** below a demo to expand its code. The theme menu offers light, dark and system modes. The palette lets you select a preset, choose a custom color or extract one from a local image. Settings stay in your browser and apply to live examples.

## Documentation sources {#sources}

This site uses [MDUI 2 articles and bilingual API data](https://github.com/zdhxiong/mdui/tree/v2/docs), [component manifest and documentation build helpers](https://github.com/zdhxiong/mdui/tree/v2/scripts/common/build) and the MDUI components built from this repository.

The app bar, drawer, chapter navigation, collapsible examples and API tables were reconstructed from the [stable MDUI 2 site](https://www.mdui.org/en/docs/2/components/linear-progress), its [published script](https://cdn.w3cbus.com/mdui/docs-2/assets/docs-DPuaXQ95.js) and [stylesheet](https://cdn.w3cbus.com/mdui/docs-2/assets/docs-DUP69ylf.css). The theme menu follows the [shared controls](https://cdn.w3cbus.com/mdui/docs-2/assets/shared-9NDmpxvJ.js) and uses [setTheme](/en/docs/2/functions/setTheme) and [setColorScheme](/en/docs/2/functions/setColorScheme). hybrid-mdui renders articles with [markdown-it](https://github.com/markdown-it/markdown-it) and uses the local [Search](/en/docs/2/components/search) and [List](/en/docs/2/components/list) for search. It implements static routing, isolated previews and theme synchronization. Colors are selected with [ColorPicker](/en/docs/2/components/color-picker).

The [documentation workflow](https://github.com/HwlloChen/hybrid-mdui/actions/workflows/pages.yml) publishes the site on pushes to `v2` using the [official GitHub Pages actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
