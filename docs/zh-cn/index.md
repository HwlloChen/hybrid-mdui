# 概述

hybrid-mdui 基于 MDUI 2，融合其他项目的 Web Components，逐步补充 Material Design 3 Expressive 特性。下方 CDN 示例使用上游 MDUI 2，本站组件示例使用本地构建。

> 你正在阅读的是 mdui 2 的文档！
>
> 若要阅读 mdui 1 的文档，请访问 [www.mdui.org/docs/](https://www.mdui.org/docs/)。

## 快速入门 {#getting-started}

使用 mdui 最简单的方式是直接从 CDN 引入 CSS 和 JS 文件。

如果你想使用 npm 安装 mdui，请参考 [安装](/zh-cn/docs/2/getting-started/installation) 章节。

**引入文件**

将下面代码添加到页面的 `<head>` 标签中：

```html
<link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css" />
<script src="https://unpkg.com/mdui@2/mdui.global.js"></script>
```

如果你需要使用组件的图标属性（例如 `<mdui-button icon="search"></mdui-button>` 中的 `icon` 属性），则还需要引入图标的 CSS 文件，参见 [使用 Material Icons 图标](/zh-cn/docs/2/components/icon#usage-material-icons)。

mdui 不依赖任何第三方库，引入上述文件后，就能正常工作了。

## 最简单的页面模板 {#template}

下面是一个最简单的页面模板，你可以在其中添加更多组件和内容，来构建一个网站。

```html,playgroundId=183
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, shrink-to-fit=no"/>
    <meta name="renderer" content="webkit"/>

    <link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css">
    <script src="https://unpkg.com/mdui@2/mdui.global.js"></script>
    <!-- 如果使用了组件的 icon 属性，还需要引入图标的 CSS 文件 -->

    <title>Hello, world!</title>
  </head>
  <body>
    <mdui-button>Hello, world!</mdui-button>
  </body>
</html>
```

## 使用文档站 {#site}

点击左上角菜单打开或收起目录。按 `/` 聚焦搜索框，输入关键词后按回车打开首条结果，也可用上下方向键选择。清空恢复所有建议，按 Esc 收起。点击示例下的「源码」可展开代码。顶栏的主题菜单提供浅色、深色和跟随系统三种模式。调色板支持预设色、自选颜色和本地图片取色。设置会保存在当前浏览器，并同步到示例中。

## 文档来源 {#sources}

本站直接使用 [MDUI 2 的文档和双语 API 数据](https://github.com/zdhxiong/mdui/tree/v2/docs)、[组件清单和文档构建工具](https://github.com/zdhxiong/mdui/tree/v2/scripts/common/build)及本仓库的 MDUI 组件。

顶栏、抽屉、章节导航、示例折叠和 API 表格依据 [MDUI 2 稳定站](https://www.mdui.org/zh-cn/docs/2/components/linear-progress) 的[页面脚本](https://cdn.w3cbus.com/mdui/docs-2/assets/docs-DPuaXQ95.js)和[样式](https://cdn.w3cbus.com/mdui/docs-2/assets/docs-DUP69ylf.css)还原。主题选择参考[稳定站共享组件](https://cdn.w3cbus.com/mdui/docs-2/assets/shared-9NDmpxvJ.js)，使用 [setTheme](/zh-cn/docs/2/functions/setTheme) 和 [setColorScheme](/zh-cn/docs/2/functions/setColorScheme)。hybrid-mdui 使用 [markdown-it](https://github.com/markdown-it/markdown-it) 渲染正文，使用本仓库的 [Search](/zh-cn/docs/2/components/search) 和 [List](/zh-cn/docs/2/components/list) 实现搜索，自行实现静态路由、独立示例预览和跨示例主题同步，选色使用 [ColorPicker](/zh-cn/docs/2/components/color-picker)。

每次推送到 `v2` 分支时，[文档部署工作流](https://github.com/HwlloChen/hybrid-mdui/actions/workflows/pages.yml) 会使用 [GitHub Pages 官方 Actions](https://docs.github.com/zh/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) 构建并发布本站。
