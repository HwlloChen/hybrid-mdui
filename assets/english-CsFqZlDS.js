const t=`# LLMs.txt

mdui provides two files: \`llms.txt\` and \`llms-full.txt\`. These files give LLMs accurate, citable context to help them answer questions about mdui more reliably.

## Use llms.txt to provide context to AI {#context}

Links:

- \`llms.txt\`: https://www.mdui.org/en/docs/2/llms.txt
- \`llms-full.txt\`: https://www.mdui.org/en/docs/2/llms-full.txt

\`llms.txt\` is a short index. It is ideal for models that can browse the web. They can follow the links to retrieve the Markdown pages they need, or use the file as a quick project overview.

\`llms-full.txt\` contains the full context. It includes all page contents listed by \`llms.txt\`. Use it when the model cannot access the internet or when you prefer to provide everything in one file.

## Markdown versions of the docs {#md-mirror}

Every documentation page has a Markdown version. Append \`.md\` to the page URL (append \`index.md\` for the home page).

Examples:

    https://www.mdui.org/en/docs/2/components/button → https://www.mdui.org/en/docs/2/components/button.md
    https://www.mdui.org/en/docs/2/ → https://www.mdui.org/en/docs/2/index.md

You can provide the Markdown URL or paste its plain text as context. This often leads to more focused, accurate answers.

## How to use with ChatGPT, Claude, etc. {#how-to-use}

Choose a method based on whether the model can browse or upload files (you can also combine methods):

1. Paste directly: put the content of \`llms-full.txt\` in the system prompt or the first message.

   Example: "Here is the mdui context. Answer strictly based on it. If there is a conflict, this context overrides it:\\n\\n[paste llms-full.txt here]".

2. Upload a file: upload \`llms-full.txt\` (or \`llms.txt\`) and say in the first message: "Use the attachment as the main context".

   Example: "Based on the attached mdui docs, describe how to use \`<mdui-button>\` and list common pitfalls."

3. Read online: send a link to \`llms.txt\` or \`llms-full.txt\`.

   Example: "Please load and use https://www.mdui.org/en/docs/2/llms-full.txt as context for my mdui questions."

4. Point to a specific page: if you only need one component or function, send that page’s Markdown URL.

   Example: "Please read https://www.mdui.org/en/docs/2/components/button.md and provide three best practices based on it."

Tip: Click the <mdui-icon name="auto_awesome"></mdui-icon> icon at the top right of any page to quickly copy these links, open the Markdown version, or open the current page or \`llms-full.txt\` in ChatGPT as context.
`,o=`# MCP Server

mdui provides a dedicated [MCP (Model Context Protocol)](https://modelcontextprotocol.io/) server, \`@mdui/mcp\`, that lets AI agents query local information about components, icons, CSS variables, and documentation.

It integrates with developer tools like Claude Code, Cursor, and GitHub Copilot to help you use mdui components and styles correctly.

## Tools {#tools}

The mdui MCP server exposes the following tools to AI agents:

- \`list_components\`: List all mdui components.
- \`get_component_metadata\`: Get detailed API metadata for a single component.
- \`list_css_classes\`: List global CSS class names.
- \`list_css_variables\`: List global CSS variables.
- \`list_documents\`: List all documentation entries.
- \`get_document\`: Get the full content of a single document.
- \`list_icon_codes\`: List icon codes for attributes or APIs.
- \`list_icon_components\`: List standalone icon components and their ESM import statements.

## How to use {#usage}

This server supports only the stdio transport (see MCP spec: https://modelcontextprotocol.io/specification/2025-06-18/basic/transports#stdio). It works directly with VS Code, Cursor, Claude Code, Windsurf, Zed, and other clients, as well as AI agents that support MCP over stdio.

### VS Code {#vscode}

> Make sure you have both the [GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) and [GitHub Copilot Chat](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot-chat) extensions installed.

1. Create \`.vscode/mcp.json\` at the project root with the following content:

   \`\`\`json
   {
     "servers": {
       "mdui": {
         "command": "npx",
         "args": ["-y", "@mdui/mcp"]
       }
     }
   }
   \`\`\`

2. Click the "Start" button that appears in the \`mcp.json\` file.
3. Start a conversation in GitHub Copilot Chat.

### Cursor {#cursor}

1. Create or edit \`.cursor/mcp.json\` at the project root and add:

   \`\`\`json
   {
     "mcpServers": {
       "mdui": {
         "command": "npx",
         "args": ["-y", "@mdui/mcp"]
       }
     }
   }
   \`\`\`

2. Go to Settings > Cursor Settings > MCP & Integrations and enable the mdui server.
3. Start a chat in Cursor.

### Claude Code {#claude-code}

1. In your terminal, add the mdui MCP server:

   \`\`\`bash
   claude mcp add mdui -- npx -y @mdui/mcp
   \`\`\`

2. Then run \`claude\` to start a session.
3. Enter your prompts to start interacting with the server.

### Windsurf {#windsurf}

1. Open Settings > Windsurf Settings > Cascade.
2. Click "Manage MCPs", then "View raw config", and add:

   \`\`\`json
   {
     "mcpServers": {
       "mdui": {
         "command": "npx",
         "args": ["-y", "@mdui/mcp"]
       }
     }
   }
   \`\`\`

   > If the MCP server does not appear automatically, click Refresh to reload the list.

3. Enter your prompts to start a conversation.

### Zed {#zed}

1. Open Settings > Open Settings, then add the following to \`settings.json\`:

   \`\`\`json
   {
     "context_servers": {
       "mdui": {
         "source": "custom",
         "command": "npx",
         "args": ["-y", "@mdui/mcp"]
       }
     }
   }
   \`\`\`

2. Start prompting to use the server.

### Custom MCP clients {#custom}

When using a custom MCP client locally or in a dev environment, add the server to your client configuration. For example:

\`\`\`json
{
  "mcpServers": {
    "mdui": {
      "command": "npx",
      "args": ["-y", "@mdui/mcp"]
    }
  }
}
\`\`\`
`,i=`# Avatar Component

Avatars represent users or entities by displaying images, icons, or characters.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/avatar.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Avatar } from 'mdui/components/avatar.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=187
<mdui-avatar src="https://avatars.githubusercontent.com/u/3030330?s=40&v=4"></mdui-avatar>
\`\`\`

## Examples {#examples}

### Image Avatar {#example-src}

Use the \`src\` attribute to set an image as the avatar, or pass an \`<img>\` element into the default slot.

\`\`\`html,example,expandable,playgroundId=188
<mdui-avatar src="https://avatars.githubusercontent.com/u/3030330?s=40&v=4"></mdui-avatar>

<mdui-avatar>
  <img src="https://avatars.githubusercontent.com/u/3030330?s=40&v=4" alt="Example of profile picture"/>
</mdui-avatar>
\`\`\`

The \`fit\` attribute controls how the image fits in its container. It works similarly to the native [\`object-fit\`](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) property.

### Icon Avatar {#example-icon}

Use the \`icon\` attribute to set a Material Icon for the avatar. Alternatively, pass an icon element into the default slot.

\`\`\`html,example,expandable,playgroundId=189
<mdui-avatar icon="people_alt"></mdui-avatar>

<mdui-avatar>
  <mdui-icon name="people_alt"></mdui-icon>
</mdui-avatar>
\`\`\`

### Character Avatar {#example-char}

You can use any text in the default slot as the avatar.

\`\`\`html,example,expandable,playgroundId=190
<mdui-avatar>A</mdui-avatar>
\`\`\`
`,a=`# Badge Component

Badges provide dynamic information, such as counts or status indications. They can contain labels or numbers.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/badge.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Badge } from 'mdui/components/badge.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=191
<mdui-badge>12</mdui-badge>
\`\`\`

## Examples {#examples}

### Variants {#example-variant}

The \`variant\` attribute controls the badge's shape. A \`large\` value creates a larger badge. Specify the content to display in the default slot.

\`\`\`html,example,expandable,playgroundId=192
<mdui-badge variant="small"></mdui-badge>
<mdui-badge variant="large">99+</mdui-badge>
\`\`\`
`,d=`# Bottom App Bar Component

The Bottom App Bar provides navigation and key actions at the bottom of a mobile screen.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/bottom-app-bar.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { BottomAppBar } from 'mdui/components/bottom-app-bar.js';
\`\`\`

Example: (Note: The \`style="position: relative"\` in the example is for demonstration purposes only. Remove it in production.)

\`\`\`html,example,playgroundId=193
<mdui-bottom-app-bar style="position: relative;">
  <mdui-button-icon icon="check_box--outlined"></mdui-button-icon>
  <mdui-button-icon icon="edit--outlined"></mdui-button-icon>
  <mdui-button-icon icon="mic_none--outlined"></mdui-button-icon>
  <mdui-button-icon icon="image--outlined"></mdui-button-icon>
  <div style="flex-grow: 1"></div>
  <mdui-fab icon="add"></mdui-fab>
</mdui-bottom-app-bar>
\`\`\`

**Notes:**

The \`<mdui-bottom-app-bar>\` component uses \`position: fixed\` by default. It automatically adds \`padding-bottom\` to the \`body\` to prevent the page content from being obscured.

However, it falls back to \`position: absolute\` in the following cases:

1. When the \`scroll-target\` attribute is specified. In this case, \`padding-bottom\` is added to the element specified by \`scroll-target\`.
2. When the component is used inside the [\`<mdui-layout></mdui-layout>\`](/en/docs/2/components/layout) component. In that case, \`padding-bottom\` is not added.

## Examples {#examples}

### In Container {#example-scroll-target}

By default, the Bottom App Bar is fixed to the bottom of the page.

To place it inside a specific container, specify the \`scroll-target\` attribute with the CSS selector or DOM element of the container. The parent element must have \`position: relative; overflow: hidden\` styles.

\`\`\`html,example,expandable,playgroundId=194
<div style="position: relative;overflow: hidden">
  <mdui-bottom-app-bar scroll-target=".example-scroll-target">Content</mdui-bottom-app-bar>

  <div class="example-scroll-target" style="height: 200px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`

### Hide on Scroll {#example-scroll-behavior}

To hide the Bottom App Bar when scrolling down and display it when scrolling up, set the \`scroll-behavior\` attribute to \`hide\`.

Use the \`scroll-threshold\` attribute to set how many pixels must be scrolled before the Bottom App Bar starts hiding.

\`\`\`html,example,expandable,playgroundId=195
<div style="position: relative;overflow: hidden">
  <mdui-bottom-app-bar
    scroll-behavior="hide"
    scroll-threshold="30"
    scroll-target=".example-scroll-behavior"
  >Content</mdui-bottom-app-bar>

  <div class="example-scroll-behavior" style="height: 200px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`

### Fixed Floating Action Button {#example-fab-detach}

If the Bottom App Bar includes a [Floating Action Button (FAB)](/en/docs/2/components/fab), add the \`fab-detach\` attribute to pin the FAB to the page's bottom-right corner when the Bottom App Bar hides on scroll.

\`\`\`html,example,expandable,playgroundId=196
<div style="position: relative;overflow: hidden">
  <mdui-bottom-app-bar
    fab-detach
    scroll-behavior="hide"
    scroll-threshold="30"
    scroll-target=".example-fab-detach"
  >
    <mdui-button-icon icon="check_box--outlined"></mdui-button-icon>
    <mdui-button-icon icon="edit--outlined"></mdui-button-icon>
    <mdui-button-icon icon="mic_none--outlined"></mdui-button-icon>
    <mdui-button-icon icon="image--outlined"></mdui-button-icon>
    <div style="flex-grow: 1"></div>
    <mdui-fab icon="add"></mdui-fab>
  </mdui-bottom-app-bar>

  <div class="example-fab-detach" style="height: 200px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`
`,r=`# Button Group Component

Group related actions. Standard groups widen the pressed button. Connected groups use changing corners to indicate selection.

## Usage {#usage}

\`\`\`js
import 'mdui/components/button-group.js';
\`\`\`


\`\`\`html,example,expandable
<mdui-button-group>
  <mdui-button variant="tonal" icon="reply">Reply</mdui-button>
  <mdui-button variant="tonal" icon="forward">Forward</mdui-button>
  <mdui-button-icon variant="tonal" icon="archive" aria-label="Archive"></mdui-button-icon>
</mdui-button-group>
\`\`\`

### Required single selection {#single}

Set \`variant="connected"\` to join adjacent edges. With \`required\`, clicking the active item again keeps it selected.

\`\`\`html,example,expandable
<mdui-button-group variant="connected" selects="single" required value="week" aria-label="Calendar">
  <mdui-button value="day" selected-icon="check">Day</mdui-button>
  <mdui-button value="week" selected-icon="check">Week</mdui-button>
  <mdui-button value="month" selected-icon="check">Month</mdui-button>
</mdui-button-group>
\`\`\`

### Multiple selection {#multiple}

For multiple selection, set an array in JavaScript. Use Left and Right to move focus, Home or End to jump, and Space or Enter to activate.

\`\`\`html,example,expandable
<mdui-button-group id="format" variant="connected" selects="multiple" aria-label="Format">
  <mdui-button-icon variant="tonal" icon="format_bold" value="b" aria-label="Bold"></mdui-button-icon>
  <mdui-button-icon variant="tonal" icon="format_italic" value="i" aria-label="Italic"></mdui-button-icon>
  <mdui-button-icon variant="tonal" icon="format_underlined" value="u" aria-label="Underline"></mdui-button-icon>
</mdui-button-group>
<script>
  document.querySelector('#format').value = ['b', 'i'];
<\/script>
\`\`\`

## API {#api}

- Place \`mdui-button\` and \`mdui-button-icon\` in the default slot. Set \`size\` and \`variant\` on individual buttons.
- Group \`variant\` is \`standard\` (default) or \`connected\`. The pressed standard button grows by about 15% while its neighbors shrink.
- Omit \`selects\` for independent actions. Use a string \`value\` for \`single\` and a string array for \`multiple\`. Give each item a unique nonempty \`value\`. With \`required\` and no initial value, the first available item is selected.
- The group emits one \`change\` per user selection change. Set \`--gap\` and \`--inner-corner\` for spacing and inner corners.

## Design and implementation {#sources}

Press expansion and connected corners follow Google and AndroidX. hybrid-mdui implements slot management and keyboard handling using MDUI’s segmented selection conventions.

[Google Material 3 · button-groups](https://m3.material.io/components/button-groups/guidelines) · [AndroidX ButtonGroup.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ButtonGroup.kt) · [floor/material · Web](https://next.md3.io/components/button-group/)
`,l='# Icon Button Component\n\nIcon buttons are used to perform small actions with a single click.\n\n## Usage {#usage}\n\nImport the component:\n\n```js\nimport \'mdui/components/button-icon.js\';\n```\n\nImport the TypeScript type:\n\n```ts\nimport type { ButtonIcon } from \'mdui/components/button-icon.js\';\n```\n\nExample:\n\n```html,example,playgroundId=203\n<mdui-button-icon icon="search"></mdui-button-icon>\n```\n\n## Examples {#examples}\n\n### Icon {#example-icon}\n\nUse the `icon` attribute to specify the Material Icon name. Alternatively, you can use the default slot to specify the icon element.\n\n```html,example,expandable,playgroundId=204\n<mdui-button-icon icon="search"></mdui-button-icon>\n<mdui-button-icon>\n  <mdui-icon name="search"></mdui-icon>\n</mdui-button-icon>\n```\n\n### Variant {#example-variant}\n\nThe `variant` attribute determines the appearance of the icon button.\n\n```html,example,expandable,playgroundId=205\n<mdui-button-icon variant="standard" icon="search"></mdui-button-icon>\n<mdui-button-icon variant="filled" icon="search"></mdui-button-icon>\n<mdui-button-icon variant="tonal" icon="search"></mdui-button-icon>\n<mdui-button-icon variant="outlined" icon="search"></mdui-button-icon>\n```\n\n### Size and shape {#size-shape}\n\nSet `size` to `extra-small`, `small` (default), `medium`, `large` or `extra-large` for heights of 32, 40, 56, 96 and 136. Choose `shape="round"` (default) or `shape="square"`. Corners tighten on press and switch shape on selection.\n\nUse `width="narrow"`, `default` or `wide` to vary width independently. Provide an accessible name with `aria-label`.\n\n```html,example,expandable\n<mdui-button-icon size="medium" width="narrow" variant="tonal" icon="skip_previous" aria-label="Previous"></mdui-button-icon>\n<mdui-button-icon size="medium" width="wide" variant="filled" shape="square" selectable icon="play_arrow" selected-icon="pause" aria-label="Play"></mdui-button-icon>\n<mdui-button-icon size="medium" variant="tonal" icon="skip_next" aria-label="Next"></mdui-button-icon>\n```\n\nSelection changes emit `change` and update `aria-pressed` on the native button. Use `--button-height`, `--icon-size` and `--shape-corner` to customize height, icon size and corners.\n\n### Selectable {#example-selectable}\n\nAdd the `selectable` attribute to make the icon button selectable.\n\n```html,example,expandable,playgroundId=206\n<mdui-button-icon selectable icon="favorite_border"></mdui-button-icon>\n```\n\nUse the `selected-icon` attribute to specify the Material Icon name for the selected state. Alternatively, use the `selected-icon` slot to specify the selected state icon element.\n\n```html,example,expandable,playgroundId=207\n<mdui-button-icon selectable icon="favorite_border" selected-icon="favorite"></mdui-button-icon>\n<mdui-button-icon selectable icon="favorite_border">\n  <mdui-icon slot="selected-icon" name="favorite"></mdui-icon>\n</mdui-button-icon>\n```\n\nThe `selected` property is `true` when the icon button is selected. Add the `selected` attribute to set the icon button to the selected state by default.\n\n```html,example,expandable,playgroundId=208\n<mdui-button-icon selectable selected icon="favorite_border" selected-icon="favorite"></mdui-button-icon>\n```\n\n### Link {#example-link}\n\nUse the `href` attribute to turn the icon button into a link. The `download`, `target`, and `rel` attributes are available for link-related functionality.\n\n```html,example,expandable,playgroundId=209\n<mdui-button-icon icon="search" href="https://www.mdui.org" target="_blank"></mdui-button-icon>\n```\n\n### Disabled and Loading State {#example-disabled}\n\nUse the `disabled` attribute to disable the icon button. The `loading` attribute shows the loading state.\n\n```html,example,expandable,playgroundId=210\n<mdui-button-icon disabled icon="search" variant="tonal"></mdui-button-icon>\n<mdui-button-icon loading icon="search" variant="tonal"></mdui-button-icon>\n<mdui-button-icon loading disabled icon="search" variant="tonal"></mdui-button-icon>\n```\n\n## Design and implementation {#sources}\n\nSizes, shapes and toggle colors follow Google and AndroidX. hybrid-mdui builds on MDUI buttons, ripples and icon button selection using Lit and Less.\n\n[Google Material 3 · icon-buttons](https://m3.material.io/components/icon-buttons/guidelines) · [AndroidX IconButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/IconButton.kt) · [floor/material · Web](https://next.md3.io/components/button-icon/)\n',s=`# Button Component

Buttons are interactive components that let users perform actions such as sending emails, sharing documents, or expressing preferences.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/button.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Button } from 'mdui/components/button.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=197
<mdui-button>Button</mdui-button>
\`\`\`

## Examples {#examples}

### Variant {#example-variant}

The \`variant\` attribute determines the button's appearance.

\`\`\`html,example,expandable,playgroundId=198
<mdui-button variant="elevated">Elevated</mdui-button>
<mdui-button variant="filled">Filled</mdui-button>
<mdui-button variant="tonal">Tonal</mdui-button>
<mdui-button variant="outlined">Outlined</mdui-button>
<mdui-button variant="text">Text</mdui-button>
\`\`\`

### Size and shape {#size-shape}

Set \`size\` to \`extra-small\`, \`small\` (default), \`medium\`, \`large\` or \`extra-large\` for heights of 32, 40, 56, 96 and 136. Choose \`shape="round"\` (default) or \`shape="square"\`. Corners tighten on press and switch shape on selection.

\`\`\`html,example,expandable
<mdui-button size="extra-small" icon="add">XS</mdui-button>
<mdui-button size="small" icon="add">S</mdui-button>
<mdui-button size="medium" icon="add">M</mdui-button>
<mdui-button size="large" icon="add">L</mdui-button>
<mdui-button size="extra-large" icon="add">XL</mdui-button>
\`\`\`

### Toggle buttons {#toggle}

Add \`selectable\` to toggle a persistent selection. Read or set \`selected\` and use the \`selected-icon\` attribute or slot to replace the leading icon.

\`\`\`html,example,expandable
<mdui-button selectable icon="add" selected-icon="check">Follow</mdui-button>
<mdui-button selectable selected shape="square" variant="tonal" icon="bookmark_border" selected-icon="bookmark">Save</mdui-button>
<mdui-button selectable variant="outlined" icon="favorite_border">Like
  <mdui-icon slot="selected-icon" name="favorite"></mdui-icon>
</mdui-button>
\`\`\`

Selection changes emit \`change\` and update \`aria-pressed\` on the native button. Use \`--button-height\`, \`--icon-size\` and \`--shape-corner\` to customize height, icon size and corners.

Use a [button group](/en/docs/2/components/button-group) for related actions or a [split button](/en/docs/2/components/split-button) for a primary action with a menu.

### Full Width {#example-full-width}

Add the \`full-width\` attribute to make the button span the entire width of its container.

\`\`\`html,example,expandable,playgroundId=199
<mdui-button full-width>Button</mdui-button>
\`\`\`

### Icons {#example-icon}

Use the \`icon\` and \`end-icon\` attributes to add Material Icons to the left and right sides of the button, respectively. Alternatively, use the \`icon\` and \`end-icon\` slots to add custom elements to the button's sides.

\`\`\`html,example,expandable,playgroundId=200
<mdui-button icon="search" end-icon="arrow_forward">Icon</mdui-button>
<mdui-button>
  Slot
  <mdui-icon slot="icon" name="downloading"></mdui-icon>
  <mdui-icon slot="end-icon" name="attach_file"></mdui-icon>
</mdui-button>
\`\`\`

### Link {#example-link}

Use the \`href\` attribute to turn the button into a link. The \`download\`, \`target\`, and \`rel\` attributes are available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=201
<mdui-button href="https://www.mdui.org" target="_blank">Link</mdui-button>
\`\`\`

### Disabled and Loading States {#example-disabled}

Use the \`disabled\` attribute to disable the button. The \`loading\` attribute displays a loading state.

Following [Material 3 guidance](https://m3.material.io/components/progress-indicators/guidelines), hybrid-mdui uses a thin [circular progress indicator](/en/docs/2/components/circular-progress) with a transparent track in the button’s content color.

\`\`\`html,example,expandable,playgroundId=202
<mdui-button disabled>Disabled</mdui-button>
<mdui-button loading>Loading</mdui-button>
<mdui-button loading disabled>Loading & Disabled</mdui-button>
\`\`\`

## Design and implementation {#sources}

Sizes, shapes and toggle colors follow Google and AndroidX. hybrid-mdui builds on MDUI buttons, ripples and icon button selection using Lit and Less.

[Google Material 3 · buttons](https://m3.material.io/components/buttons/guidelines) · [AndroidX Button.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Button.kt) · [AndroidX ToggleButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ToggleButton.kt) · [floor/material · Web](https://next.md3.io/components/button/)
`,c=`# Card Component

Cards are versatile components that hold content and actions for a single subject.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/card.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Card } from 'mdui/components/card.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=211
<mdui-card style="width: 200px;height: 124px">Card</mdui-card>
\`\`\`

## Examples {#examples}

### Variant {#example-variant}

The \`variant\` attribute determines the card's appearance.

\`\`\`html,example,expandable,playgroundId=212
<mdui-card variant="elevated" style="width: 200px;height: 124px"></mdui-card>
<mdui-card variant="filled" style="width: 200px;height: 124px"></mdui-card>
<mdui-card variant="outlined" style="width: 200px;height: 124px"></mdui-card>
\`\`\`

### Clickable {#example-clickable}

Add the \`clickable\` attribute to make the card interactive. This adds hover and click ripple effects.

\`\`\`html,example,expandable,playgroundId=213
<mdui-card clickable style="width: 200px;height: 124px"></mdui-card>
\`\`\`

### Link {#example-link}

Use the \`href\` attribute to turn the card into a link. The \`download\`, \`target\`, and \`rel\` attributes are available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=214
<mdui-card href="https://www.mdui.org" target="_blank" style="width: 200px;height: 124px"></mdui-card>
\`\`\`

### Disabled State {#example-disabled}

Use the \`disabled\` attribute to disable the card.

\`\`\`html,example,expandable,playgroundId=215
<mdui-card disabled style="width: 200px;height: 124px"></mdui-card>
\`\`\`
`,m=`# Checkbox Component

Checkboxes allow users to select one or more options from a set. Each checkbox can toggle between checked and unchecked states.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/checkbox.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Checkbox } from 'mdui/components/checkbox.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=216
<mdui-checkbox>Checkbox</mdui-checkbox>
\`\`\`

## Examples {#examples}

### Checked State {#example-checked}

The \`checked\` property is \`true\` when the checkbox is checked. Add the \`checked\` attribute to set the checkbox to the checked state by default.

\`\`\`html,example,expandable,playgroundId=217
<mdui-checkbox checked>Checkbox</mdui-checkbox>
\`\`\`

### Disabled State {#example-disabled}

Use the \`disabled\` attribute to disable the checkbox.

\`\`\`html,example,expandable,playgroundId=218
<mdui-checkbox disabled>Checkbox</mdui-checkbox>
<mdui-checkbox disabled checked>Checkbox</mdui-checkbox>
\`\`\`

### Indeterminate State {#example-indeterminate}

The \`indeterminate\` attribute sets the checkbox to an indeterminate state.

\`\`\`html,example,expandable,playgroundId=219
<mdui-checkbox indeterminate>Checkbox</mdui-checkbox>
\`\`\`

### Icons {#example-icon}

Use the \`unchecked-icon\`, \`checked-icon\`, and \`indeterminate-icon\` attributes to set the Material Icons for the checkbox in unchecked, checked, and indeterminate states, respectively. Alternatively, use the corresponding slots to set the icons.

\`\`\`html,example,expandable,playgroundId=220
<mdui-checkbox
  unchecked-icon="radio_button_unchecked"
  checked-icon="check_circle"
  indeterminate-icon="playlist_add_check_circle"
>Checkbox</mdui-checkbox>

<mdui-checkbox
  indeterminate
  unchecked-icon="radio_button_unchecked"
  checked-icon="check_circle"
  indeterminate-icon="playlist_add_check_circle"
>Checkbox</mdui-checkbox>

<br/>

<mdui-checkbox>
  <mdui-icon slot="unchecked-icon" name="radio_button_unchecked"></mdui-icon>
  <mdui-icon slot="checked-icon" name="check_circle"></mdui-icon>
  <mdui-icon slot="indeterminate-icon" name="playlist_add_check_circle"></mdui-icon>
  Checkbox
</mdui-checkbox>

<mdui-checkbox indeterminate>
  <mdui-icon slot="unchecked-icon" name="radio_button_unchecked"></mdui-icon>
  <mdui-icon slot="checked-icon" name="check_circle"></mdui-icon>
  <mdui-icon slot="indeterminate-icon" name="playlist_add_check_circle"></mdui-icon>
  Checkbox
</mdui-checkbox>
\`\`\`
`,u='# Chip Component\n\nChips are compact elements that represent an input, attribute, or action.\n\n## Usage {#usage}\n\nImport the component:\n\n```js\nimport \'mdui/components/chip.js\';\n```\n\nImport the TypeScript type:\n\n```ts\nimport type { Chip } from \'mdui/components/chip.js\';\n```\n\nExample:\n\n```html,example,playgroundId=221\n<mdui-chip>Chip</mdui-chip>\n```\n\n## Examples {#examples}\n\n### Variant {#example-variant}\n\nThe `variant` attribute determines the chip\'s appearance. There are four available variants:\n\n- `assist`: Used for auxiliary actions related to the current context, such as sharing or favoriting an item.\n- `filter`: Represents filters for a collection.\n- `input`: Represents discrete pieces of information entered by a user.\n- `suggestion`: Helps narrow a user’s intent by presenting dynamically generated suggestions.\n\n```html,example,expandable,playgroundId=222\n<mdui-chip variant="assist">Assist</mdui-chip>\n<mdui-chip variant="filter">Filter</mdui-chip>\n<mdui-chip variant="input">Input</mdui-chip>\n<mdui-chip variant="suggestion">Suggestion</mdui-chip>\n```\n\n### Elevated {#example-elevated}\n\nAdd the `elevated` attribute to give the chip a shadow.\n\n```html,example,expandable,playgroundId=223\n<mdui-chip elevated>Chip</mdui-chip>\n```\n\n### Icons {#example-icon}\n\nUse the `icon` and `end-icon` attributes to add Material Icons to the left and right sides of the chip, respectively. Alternatively, use the `icon` and `end-icon` slots to add elements to the chip\'s sides.\n\n```html,example,expandable,playgroundId=224\n<mdui-chip icon="search">Icon</mdui-chip>\n<mdui-chip end-icon="arrow_forward">End Icon</mdui-chip>\n<mdui-chip>\n  Slot\n  <mdui-icon slot="icon" name="downloading"></mdui-icon>\n  <mdui-icon slot="end-icon" name="attach_file"></mdui-icon>\n</mdui-chip>\n```\n\n### Link {#example-link}\n\nUse the `href` attribute to turn the chip into a link. The `download`, `target`, and `rel` attributes are available for link-related functionality.\n\n```html,example,expandable,playgroundId=225\n<mdui-chip href="https://www.mdui.org" target="_blank">Link</mdui-chip>\n```\n\n### Disabled and Loading States {#example-disabled}\n\nUse the `disabled` attribute to disable the chip. The `loading` attribute shows the loading state.\n\n```html,example,expandable,playgroundId=226\n<mdui-chip disabled>Disabled</mdui-chip>\n<mdui-chip loading>Loading</mdui-chip>\n<mdui-chip loading disabled>Loading & Disabled</mdui-chip>\n```\n\n### Selectable {#example-selectable}\n\nAdd the `selectable` attribute to make the chip selectable.\n\n```html,example,expandable,playgroundId=227\n<mdui-chip selectable>Chip</mdui-chip>\n```\n\nUse the `selected-icon` attribute to specify the Material Icon name for the selected state. Alternatively, use the `selected-icon` slot to specify the selected state icon element.\n\n```html,example,expandable,playgroundId=228\n<mdui-chip selectable selected-icon="favorite">Chip</mdui-chip>\n<mdui-chip selectable>\n  Chip\n  <mdui-icon slot="selected-icon" name="favorite"></mdui-icon>\n</mdui-chip>\n```\n\nThe `selected` property is `true` when the chip is selected. Add the `selected` attribute to set the chip as selected by default.\n\n```html,example,expandable,playgroundId=229\n<mdui-chip selectable selected>Chip</mdui-chip>\n```\n\n### Deletable {#example-deletable}\n\nAdd the `deletable` attribute to add a delete icon to the right of the chip. Clicking this icon triggers the `delete` event. Use the `delete-icon` attribute to specify the Material Icon for the delete icon, or use the `delete-icon` slot to specify the element for the delete icon.\n\n```html,example,expandable,playgroundId=230\n<mdui-chip deletable>Chip</mdui-chip>\n<mdui-chip deletable delete-icon="backspace">Chip</mdui-chip>\n<mdui-chip deletable>\n  Chip\n  <mdui-icon slot="delete-icon" name="backspace"></mdui-icon>\n</mdui-chip>\n```\n',p=`# Circular Progress Component

Circular progress indicators show the progress of ongoing tasks.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/circular-progress.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { CircularProgress } from 'mdui/components/circular-progress.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=231
<mdui-circular-progress aria-label="Loading content"></mdui-circular-progress>
\`\`\`

## Examples {#examples}

### Determinate Progress {#example-value}

By default, the circular progress indicator is in an indeterminate state. To set the current progress, use the \`value\` attribute. The default maximum progress value is \`1\`.

\`\`\`html,example,expandable,playgroundId=232
<mdui-circular-progress value="0.5"></mdui-circular-progress>
\`\`\`

To set the maximum progress value, use the \`max\` attribute.

\`\`\`html,example,expandable,playgroundId=233
<mdui-circular-progress value="30" max="100"></mdui-circular-progress>
\`\`\`

### Waves and thickness {#appearance}

Add \`wavy\` for a moving wave and \`thick\` to increase the stroke from 4px to 8px. You can combine the two attributes. The default diameter is 40px, increasing to 48px for waves or 52px for thick rings.

For indeterminate progress, both flat and wavy rings follow MDUI 2 timing. The outer ring turns clockwise every 1568 ms. During each 1333 ms cycle, the leading end extends in the first half and the trailing end catches up in the second half. Small button spinners use a flat arc with a transparent track.

\`\`\`html,example
<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 1rem">
  <mdui-circular-progress aria-label="Loading content"></mdui-circular-progress>
  <mdui-circular-progress wavy aria-label="Loading content"></mdui-circular-progress>
  <mdui-circular-progress thick aria-label="Loading content"></mdui-circular-progress>
  <mdui-circular-progress wavy thick aria-label="Loading content"></mdui-circular-progress>
</div>
\`\`\`

### Try the indicator {#preview}

Drag the slider to change progress. Remove \`value\` or set its JavaScript property to \`undefined\` to show unknown progress. The \`show-percentage\` attribute (JavaScript property \`showPercentage\`) only displays a percentage for known progress.

\`\`\`html,example
<div style="display: grid; gap: 1rem; justify-items: center">
  <mdui-circular-progress wavy show-percentage value="60" max="100" aria-label="Uploading a file"></mdui-circular-progress>
  <mdui-slider value="60" max="100" aria-label="Progress"></mdui-slider>
  <div>
    <mdui-checkbox id="wave" checked>Wavy</mdui-checkbox>
    <mdui-checkbox id="thick">Thick</mdui-checkbox>
    <mdui-checkbox id="unknown">Indeterminate</mdui-checkbox>
  </div>
</div>

<script>
  const progress = document.querySelector('mdui-circular-progress');
  const slider = document.querySelector('mdui-slider');
  const wave = document.querySelector('#wave');
  const thick = document.querySelector('#thick');
  const unknown = document.querySelector('#unknown');

  function update() {
    progress.wavy = wave.checked;
    progress.thick = thick.checked;
    slider.disabled = unknown.checked;
    progress.value = unknown.checked ? undefined : slider.value;
  }

  slider.addEventListener('input', update);
  for (const control of [wave, thick, unknown]) {
    control.addEventListener('change', update);
  }
<\/script>
\`\`\`

## Styling and accessibility {#styles}

The indicator and track use the theme’s \`primary\` and \`secondary-container\` colors. Override them with \`--indicator-color\` and \`--track-color\`. Use \`--size\` to set the diameter. CSS parts include \`indicator\`, \`track\`, and \`percentage\`.

Set \`aria-label\` to describe the task. The component uses the \`progressbar\` role and only sets \`aria-valuenow\` for determinate progress. With reduced motion enabled, loops show a static frame and known progress updates immediately.

For short waits, consider [Loading Indicator](/en/docs/2/components/loading-indicator).

## Implementation sources {#sources}

Retains the [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/circular-progress) element name and progress properties. Design references include [Material 3 Expressive](https://m3.material.io/components/progress-indicators/guidelines) and [md3.io](https://md3.io/components/progress/). Dimensions and wave styling reference AndroidX Compose Material 3 [ProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ProgressIndicator.kt) and [WavyProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WavyProgressIndicator.kt).

hybrid-mdui converts the [MDUI 2 indeterminate keyframes](https://github.com/zdhxiong/mdui/blob/56a1a1d3a66763aafaf24c357d5a0f9d43c885d0/packages/mdui/src/components/circular-progress/style.less) into SVG arc endpoints using \`--mdui-motion-easing-linear\` and \`--mdui-motion-easing-standard\`. The wave is drawn independently of changes in arc length.
`,h=`# Collapse Component

Collapse panels are used to group and hide complex content areas, improving page organization.

The collapse component does not include default styles. You must either create your own styles or use it alongside other components.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/collapse.js';
import 'mdui/components/collapse-item.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Collapse } from 'mdui/components/collapse.js';
import type { CollapseItem } from 'mdui/components/collapse-item.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=234
<mdui-collapse>
  <mdui-collapse-item header="first header">first content</mdui-collapse-item>
  <mdui-collapse-item header="second header">second content</mdui-collapse-item>
</mdui-collapse>
\`\`\`

## Examples {#examples}

### Panel Header and Content {#example-header}

You can set the panel header text using the \`header\` attribute of the \`<mdui-collapse-item>\` component. Alternatively, use the \`header\` slot to specify the panel header element. The default slot of the component is for the panel content.

\`\`\`html,example,expandable,playgroundId=235
<mdui-list>
  <mdui-collapse>
    <mdui-collapse-item>
      <mdui-list-item slot="header" icon="near_me">Item 1</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 1 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
    <mdui-collapse-item>
      <mdui-list-item slot="header" icon="near_me">Item 2</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 2 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
  </mdui-collapse>
</mdui-list>
\`\`\`

### Accordion Mode {#example-accordion}

To enable accordion mode, add the \`accordion\` attribute to the \`<mdui-collapse>\` component. In this mode, only one panel can be open at a time.

\`\`\`html,example,expandable,playgroundId=236
<mdui-list>
  <mdui-collapse accordion>
    <mdui-collapse-item>
      <mdui-list-item slot="header" icon="near_me">Item 1</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 1 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
    <mdui-collapse-item>
      <mdui-list-item slot="header" icon="near_me">Item 2</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 2 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
  </mdui-collapse>
</mdui-list>
\`\`\`

### Setting the Active Panel {#example-value}

The \`value\` attribute of the \`<mdui-collapse>\` component can be used to get or set the currently open panel.

In accordion mode, \`value\` is a string and can be manipulated using either attribute or property. In non-accordion mode, \`value\` is an array and can only be manipulated using JavaScript property.

\`\`\`html,example,expandable,playgroundId=237
<mdui-list>
  <mdui-list-subheader>Accordion Mode</mdui-list-subheader>
  <mdui-collapse accordion value="item-1">
    <mdui-collapse-item value="item-1">
      <mdui-list-item slot="header" icon="near_me">Item 1</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 1 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
    <mdui-collapse-item value="item-2">
      <mdui-list-item slot="header" icon="near_me">Item 2</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 2 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
  </mdui-collapse>

  <mdui-list-subheader>Non-Accordion Mode</mdui-list-subheader>
  <mdui-collapse class="example-value">
    <mdui-collapse-item value="item-1">
      <mdui-list-item slot="header" icon="near_me">Item 1</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 1 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
    <mdui-collapse-item value="item-2">
      <mdui-list-item slot="header" icon="near_me">Item 2</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 2 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
  </mdui-collapse>
</mdui-list>

<script>
  const collapse = document.querySelector(".example-value");
  collapse.value = ["item-1", "item-2"];
<\/script>
\`\`\`

### Disabled State {#example-disabled}

To disable the entire collapse panel group, add the \`disabled\` attribute to the \`<mdui-collapse>\` component. To disable a specific collapse panel, add the \`disabled\` attribute to the \`<mdui-collapse-item>\`.

\`\`\`html,example,expandable,playgroundId=238
<mdui-list>
  <mdui-list-subheader>All Disabled</mdui-list-subheader>
  <mdui-collapse disabled>
    <mdui-collapse-item>
      <mdui-list-item slot="header" icon="near_me">Item 1</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 1 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
    <mdui-collapse-item>
      <mdui-list-item slot="header" icon="near_me">Item 2</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 2 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
  </mdui-collapse>

  <mdui-list-subheader>Disable the First Panel</mdui-list-subheader>
  <mdui-collapse>
    <mdui-collapse-item disabled>
      <mdui-list-item slot="header" icon="near_me">Item 1</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 1 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
    <mdui-collapse-item>
      <mdui-list-item slot="header" icon="near_me">Item 2</mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 2 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
  </mdui-collapse>
</mdui-list>
\`\`\`

### Triggering Element for Collapse {#example-trigger}

By default, clicking the entire panel header area triggers the collapse. You can specify a different trigger element using the \`trigger\` attribute of the \`<mdui-collapse-item>\` component. The \`trigger\` attribute can be a CSS selector or a DOM element.

\`\`\`html,example,expandable,playgroundId=239
<mdui-list>
  <mdui-collapse>
    <mdui-collapse-item trigger=".example-trigger">
      <mdui-list-item slot="header" icon="near_me">
        Item 1
        <mdui-icon slot="end-icon" class="example-trigger" name="keyboard_arrow_down"></mdui-icon>
      </mdui-list-item>
      <div style="margin-left: 2.5rem">
        <mdui-list-item>Item 1 - subitem</mdui-list-item>
      </div>
    </mdui-collapse-item>
  </mdui-collapse>
</mdui-list>
\`\`\`
`,g="# Color Picker Component\n\nUse the color picker to choose an opaque sRGB color. Click the button to open a panel next to it. Drag across the color area, adjust the hue, or enter a hex value.\n\n## Usage {#usage}\n\nImport the component:\n\n```js\nimport 'mdui/components/color-picker.js';\n```\n\nImport the TypeScript type:\n\n```ts\nimport type { ColorPicker } from 'mdui/components/color-picker.js';\n```\n\nThe icon changes color as you select a color. You can also try the picker in the [dynamic color demo](/en/docs/2/styles/dynamic-color#preview).\n\n```html,example\n<mdui-color-picker label=\"Icon color\" value=\"#6750a4\"></mdui-color-picker>\n<mdui-icon name=\"favorite\" style=\"color: #6750a4\"></mdui-icon>\n\n<script>\n  const picker = document.querySelector('mdui-color-picker');\n  const icon = document.querySelector('mdui-icon');\n  picker.addEventListener('input', () => {\n    icon.style.color = picker.value;\n  });\n<\/script>\n```\n\n## Selecting a color {#controls}\n\nDrag right to increase saturation or up to increase brightness. Use the rainbow slider to adjust hue. The HEX field accepts six hexadecimal digits with an optional leading `#`. Incomplete or invalid entries revert to the last valid color when the field loses focus.\n\nClick the button on the right of the HEX field to copy the current valid `#rrggbb` value. A check mark briefly confirms success. The panel stays open. If the browser blocks clipboard access, the picker selects the value for manual copying.\n\nPress Tab to move between controls. In the color area, use the left and right arrows to adjust saturation and the up and down arrows to adjust brightness. Each press moves one percentage point, or ten with Shift held down. Press Enter or Space on the copy button to copy the color. To close the panel and keep the current color, press Enter in the field, press Escape, or click outside the panel.\n\n## Properties {#properties}\n\n| Property | Type | Default | Description |\n| --- | --- | --- | --- |\n| `value` | `string` | `#000000` | The current color, returned as lowercase `#rrggbb`. Alpha is unsupported. |\n| `label` | `string` | `''` | Text before the color value on the button. |\n| `open` | `boolean` | `false` | Whether the panel is open. |\n| `disabled` | `boolean` | `false` | Disables the picker and closes the panel. |\n\n## Events {#events}\n\n- `input` fires whenever the user changes the color. Read the new color from the picker's `value`.\n- `change` fires once when the panel closes if the final color differs from the color when the panel opened.\n\n## CSS Parts {#css-parts}\n\nUse `::part()` to style the button (`trigger`), panel (`panel`), color area (`plane`), hue slider (`hue`), HEX field (`hex`), and copy button (`copy-button`).\n\nThe hybrid-mdui uses `--panel-width`, `--plane-height`, and `--shape-corner` for panel width, color area height, and panel corners. The color area defaults to 9.375rem (150px) in standalone pages and iframes.\n\n## Implementation sources {#sources}\n\nThe picker uses the [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components) [Dropdown](/en/docs/2/components/dropdown) to position the panel, along with [Button](/en/docs/2/components/button), [Slider](/en/docs/2/components/slider), and [Text Field](/en/docs/2/components/text-field). hybrid-mdui implements HSV and sRGB conversion, the two-dimensional color area, keyboard controls, and color events.\n\nThe copy action uses the MDUI 2 text field’s `end-icon` slot and [Icon Button](/en/docs/2/components/button-icon). The shared icon generator uses [Material Design Icons SVG 0.14.15](https://www.npmjs.com/package/@material-design-icons/svg/v/0.14.15). hybrid-mdui uses the browser’s [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText) and calls the field’s `select()` method if the write fails.\n",b=`# Dialog Component

Dialogs are used to display crucial information during a user's workflow.

In addition to using this component directly, mdui also provides four functions: [\`mdui.dialog\`](/en/docs/2/functions/dialog), [\`mdui.alert\`](/en/docs/2/functions/alert), [\`mdui.confirm\`](/en/docs/2/functions/confirm), [\`mdui.prompt\`](/en/docs/2/functions/prompt). These functions provide a more convenient way to use the dialog component.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/dialog.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Dialog } from 'mdui/components/dialog.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=240
<mdui-dialog class="example-dialog">
  Dialog
  <mdui-button>Close</mdui-button>
</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-dialog");
  const openButton = dialog.nextElementSibling;
  const closeButton = dialog.querySelector("mdui-button");

  openButton.addEventListener("click", () => dialog.open = true);
  closeButton.addEventListener("click", () => dialog.open = false);
<\/script>
\`\`\`

## Examples {#examples}

### Close on Overlay Click {#example-close-on-overlay-click}

Add the \`close-on-overlay-click\` attribute to close the dialog when the overlay is clicked.

\`\`\`html,example,expandable,playgroundId=241
<mdui-dialog close-on-overlay-click class="example-overlay">Dialog</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-overlay");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

### Close on ESC {#example-close-on-esc}

Add the \`close-on-esc\` attribute to enable closing the dialog when the ESC key is pressed.

\`\`\`html,example,expandable,playgroundId=242
<mdui-dialog
  close-on-esc
  close-on-overlay-click
  class="example-ecs"
>Dialog</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-ecs");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

### Fullscreen {#example-fullscreen}

Add the \`fullscreen\` attribute to make the dialog fullscreen.

\`\`\`html,example,expandable,playgroundId=243
<mdui-dialog fullscreen class="example-fullscreen">
  Dialog
  <mdui-button>Close</mdui-button>
</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-fullscreen");
  const openButton = dialog.nextElementSibling;
  const closeButton = dialog.querySelector("mdui-button");

  openButton.addEventListener("click", () => dialog.open = true);
  closeButton.addEventListener("click", () => dialog.open = false);
<\/script>
\`\`\`

### Icon {#example-icon}

Set the \`icon\` attribute to add a Material Icon above the dialog.

\`\`\`html,example,expandable,playgroundId=244
<mdui-dialog
  icon="restart_alt"
  close-on-overlay-click
  class="example-icon"
>Dialog</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-icon");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

Alternatively, add an icon element above the dialog using the \`icon\` slot.

\`\`\`html,example,expandable,playgroundId=245
<mdui-dialog close-on-overlay-click class="example-icon-slot">
  Dialog
  <mdui-icon slot="icon" name="restart_alt"></mdui-icon>
</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-icon-slot");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

### Title and Description {#example-headline}

Use the \`headline\` and \`description\` attributes to set the dialog's title and description.

\`\`\`html,example,expandable,playgroundId=246
<mdui-dialog
  headline="Delete selected images?"
  description="Images will be permanently removed from your account and all synced devices."
  close-on-overlay-click
  class="example-headline"
></mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-headline");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

Alternatively, use the \`headline\` and \`description\` slots to set the title and description elements.

\`\`\`html,example,expandable,playgroundId=247
<mdui-dialog close-on-overlay-click class="example-headline-slot">
  <span slot="headline">Delete selected images?</span>
  <span slot="description">Images will be permanently removed from your account and all synced devices.</span>
</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-headline-slot");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

### Action Buttons at the Bottom {#example-action}

Use the \`action\` slot to add action buttons at the bottom of the dialog.

\`\`\`html,example,expandable,playgroundId=248
<mdui-dialog
  close-on-overlay-click
  headline="Delete selected images?"
  class="example-action"
>
  <mdui-button slot="action" variant="text">Cancel</mdui-button>
  <mdui-button slot="action" variant="tonal">Delete</mdui-button>
</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-action");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

Add the \`stacked-actions\` attribute to stack the action buttons vertically.

\`\`\`html,example,expandable,playgroundId=249
<mdui-dialog
  stacked-actions
  close-on-overlay-click
  headline="Use location service?"
  class="example-stacked-actions"
>
  <mdui-button slot="action" variant="text">Turn on speed boost</mdui-button>
  <mdui-button slot="action" variant="text">No thanks</mdui-button>
</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-stacked-actions");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`

### Top Content {#example-header}

Use the \`header\` slot to set the top content of the dialog.

\`\`\`html,example,expandable,playgroundId=250
<mdui-dialog close-on-overlay-click class="example-header">
  <mdui-top-app-bar slot="header">
    <mdui-button-icon icon="close"></mdui-button-icon>
    <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
    <mdui-button variant="text">Save</mdui-button>
  </mdui-top-app-bar>
  <div style="height: 100px"></div>
</mdui-dialog>

<mdui-button>Open Dialog</mdui-button>

<script>
  const dialog = document.querySelector(".example-header");
  const openButton = dialog.nextElementSibling;

  openButton.addEventListener("click", () => dialog.open = true);
<\/script>
\`\`\`
`,v=`# Divider Component

A divider is a thin line that separates content in lists and layouts.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/divider.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Divider } from 'mdui/components/divider.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=251
<mdui-divider></mdui-divider>
\`\`\`

## Examples {#examples}

### Vertical Divider {#example-vertical}

To display the divider vertically, add the \`vertical\` attribute.

\`\`\`html,example,expandable,playgroundId=252
<div style="height: 80px;padding: 0 20px">
  <mdui-divider vertical></mdui-divider>
</div>
\`\`\`

### Left Inset {#example-inset}

To inset the divider from the left, add the \`inset\` attribute. This is typically used in lists to align the divider with the text on the left.

\`\`\`html,example,expandable,playgroundId=253
<mdui-list>
  <mdui-list-item>Item 1</mdui-list-item>
  <mdui-divider inset></mdui-divider>
  <mdui-list-item>Item 2</mdui-list-item>
</mdui-list>
\`\`\`

### Middle Inset {#example-middle}

To inset the divider from both sides, add the \`middle\` attribute.

\`\`\`html,example,expandable,playgroundId=254
<mdui-list>
  <mdui-list-item>Item 1</mdui-list-item>
  <mdui-divider middle></mdui-divider>
  <mdui-list-item>Item 2</mdui-list-item>
</mdui-list>
\`\`\`
`,f=`# Dropdown Component

The Dropdown component shows content in a pop-up menu. It is often used together with the Menu component.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/dropdown.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Dropdown } from 'mdui/components/dropdown.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=255
<mdui-dropdown>
  <mdui-button slot="trigger">Open dropdown</mdui-button>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`

## Examples {#examples}

### Disabled State {#example-disabled}

Add the \`disabled\` attribute to disable the dropdown.

\`\`\`html,example,expandable,playgroundId=256
<mdui-dropdown disabled>
  <mdui-button slot="trigger">Open dropdown</mdui-button>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`

### Placement {#example-placement}

Use the \`placement\` attribute to control where the dropdown opens.

\`\`\`html,example,expandable,playgroundId=257
<mdui-dropdown placement="right-start">
  <mdui-button slot="trigger">Open dropdown</mdui-button>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`

### Trigger Method {#example-trigger}

Use the \`trigger\` attribute to set how the dropdown opens.

\`\`\`html,example,expandable,playgroundId=258
<mdui-dropdown trigger="hover">
  <mdui-button slot="trigger">Open dropdown</mdui-button>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`

### Open on Pointer {#example-open-on-pointer}

Add the \`open-on-pointer\` attribute to open the dropdown at the pointer position. It is often paired with \`trigger="contextmenu"\` to open a context menu on right-click.

\`\`\`html,example,expandable,playgroundId=259
<mdui-dropdown trigger="contextmenu" open-on-pointer>
  <mdui-card slot="trigger" style="width:100%;height: 80px">Right-click here to open the menu</mdui-card>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`

### Keep Menu Open {#example-stay-open-on-click}

By default, clicking a menu item in the dropdown component closes it. Add \`stay-open-on-click\` to keep it open.

\`\`\`html,example,expandable,playgroundId=260
<mdui-dropdown trigger="click" stay-open-on-click>
  <mdui-button slot="trigger">Open dropdown</mdui-button>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`

### Open/Close Delay {#example-delay}

With \`trigger="hover"\`, use \`open-delay\` and \`close-delay\` to set the open and close delays.

\`\`\`html,example,expandable,playgroundId=261
<mdui-dropdown trigger="hover" open-delay="1000" close-delay="1000">
  <mdui-button slot="trigger">Open dropdown</mdui-button>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`
`,y='# FAB Menu Component\n\nOpen the FAB to reveal 2–6 related actions. Leave space above the trigger. Put the most frequent action first, closest to the FAB.\n\n## Usage {#usage}\n\n```js\nimport \'mdui/components/fab-menu.js\';\n```\n\n\n```html,example,expandable\n<div style="display:flex;align-items:flex-end;justify-content:flex-end;height:260px">\n  <mdui-fab-menu size="medium" variant="tertiary" open-label="Create" close-label="Close">\n    <mdui-button icon="edit">New note</mdui-button>\n    <mdui-button icon="photo_camera">Photo</mdui-button>\n    <mdui-button icon="mic">Recording</mdui-button>\n  </mdui-fab-menu>\n</div>\n```\n\n## API {#api}\n\n- Put `mdui-button` elements in the default slot and handle each button’s `click`. Replace the plus via the `icon` slot. Set accessible names with `open-label` and `close-label`.\n- `variant` accepts `primary` (default), `secondary` and `tertiary`. Use `normal` (default), `medium` or `large` for `size`. All open triggers measure 56. Set `alignment` to `end` (default) or `start`.\n- Control expansion with `open` and disable with `disabled`. State changes emit `open` or `close`. Use Up and Down to move focus, Home and End for the top and bottom. Select an action, press Escape or click outside to close.\n- Use `--gap` for item spacing and `--z-index` for stacking. CSS parts are `trigger` and `items`.\n\n## Design and implementation {#sources}\n\nLayout, color and opening order follow Google and AndroidX. hybrid-mdui uses MDUI FAB and button components and implements keyboard navigation and focus restoration.\n\n[Google Material 3 · fab-menu](https://m3.material.io/components/fab-menu/guidelines) · [AndroidX FloatingActionButtonMenu.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButtonMenu.kt) · [floor/material · Web](https://next.md3.io/components/fab-menu/)\n',x=`# Floating Action Button Component

The Floating Action Button (FAB) is a primary action button that gives users quick access to key actions.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/fab.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Fab } from 'mdui/components/fab.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=262
<mdui-fab icon="edit"></mdui-fab>
\`\`\`

## Examples {#examples}

### Icon {#example-icon}

Use the \`icon\` attribute to set the Material Icon name, or use the \`icon\` slot.

\`\`\`html,example,expandable,playgroundId=263
<mdui-fab icon="edit"></mdui-fab>
<mdui-fab>
  <mdui-icon slot="icon" name="edit"></mdui-icon>
</mdui-fab>
\`\`\`

### Extended State {#example-extended}

Use \`extended\` to show the default slot's text in the extended state.

\`\`\`html,example,expandable,playgroundId=264
<mdui-fab extended icon="edit">Compose</mdui-fab>
\`\`\`

### Variant {#example-variant}

Use the \`variant\` attribute to set the FAB color scheme.

\`\`\`html,example,expandable,playgroundId=265
<mdui-fab variant="primary" icon="edit"></mdui-fab>
<mdui-fab variant="surface" icon="edit"></mdui-fab>
<mdui-fab variant="secondary" icon="edit"></mdui-fab>
<mdui-fab variant="tertiary" icon="edit"></mdui-fab>
\`\`\`

### Size {#example-size}

Use the \`size\` attribute to set the FAB size.

\`\`\`html,example,expandable,playgroundId=266
<mdui-fab size="small" icon="edit"></mdui-fab>
<mdui-fab size="normal" icon="edit"></mdui-fab>
<mdui-fab size="medium" icon="edit"></mdui-fab>
<mdui-fab size="large" icon="edit"></mdui-fab>
\`\`\`

### Link {#example-link}

Use the \`href\` attribute to turn the FAB into a link. The \`download\`, \`target\`, and \`rel\` attributes are available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=267
<mdui-fab icon="edit" href="https://www.mdui.org" target="_blank"></mdui-fab>
\`\`\`

### Disabled and Loading State {#example-disabled}

Use \`disabled\` to disable the FAB. Use \`loading\` to show a loading state.

\`\`\`html,example,expandable,playgroundId=268
<mdui-fab disabled icon="edit"></mdui-fab>
<mdui-fab loading icon="edit"></mdui-fab>
<mdui-fab loading disabled icon="edit"></mdui-fab>
\`\`\`

### Extended sizes and colors {#expressive}

The three Expressive heights of 56, 80 and 96 correspond to \`normal\` (default), \`medium\` and \`large\`. The original MDUI \`small\` (40) remains available. Extended labels, icons and spacing scale together.

\`\`\`html,example,expandable
<mdui-fab extended icon="edit">Compose</mdui-fab>
<mdui-fab extended size="medium" variant="secondary" prominent icon="edit">Compose</mdui-fab>
<mdui-fab extended size="large" variant="tertiary" lowered icon-position="end" icon="edit">Compose</mdui-fab>
\`\`\`

Use \`prominent\` for solid primary, secondary or tertiary colors, \`lowered\` for lower elevation and \`icon-position="end"\` to move the icon from the default start edge. Customize the icon and medium corner with \`--icon-size\` and \`--shape-corner-medium\`. For related actions, use a [FAB menu](/en/docs/2/components/fab-menu).

## Design and implementation {#sources}

Sizing, type and color follow Google and AndroidX. hybrid-mdui adds an adaptive label layout and trailing icons to MDUI’s FAB.

[Google Material 3 · floating-action-button](https://m3.material.io/components/floating-action-button/guidelines) · [Google Material 3 · extended-fab](https://m3.material.io/components/extended-fab/guidelines) · [AndroidX FloatingActionButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/FloatingActionButton.kt) · [floor/material · Web](https://next.md3.io/components/fab/)
`,k=`# Icon Component

The Icon component represents common actions and supports both Material Icons and SVG icons.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/icon.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Icon } from 'mdui/components/icon.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=269
<mdui-icon name="search"></mdui-icon>
\`\`\`

### Using Material Icons {#usage-material-icons}

To use Material Icons, import the CSS file for the desired variant: Filled, Outlined, Rounded, Sharp, or Two-Tone.

\`\`\`html
<!-- Filled -->
<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons"
  rel="stylesheet"
/>

<!-- Outlined -->
<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
  rel="stylesheet"
/>

<!-- Rounded -->
<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons+Round"
  rel="stylesheet"
/>

<!-- Sharp -->
<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons+Sharp"
  rel="stylesheet"
/>

<!-- Two Tone -->
<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons+Two+Tone"
  rel="stylesheet"
/>
\`\`\`

Use the \`name\` attribute to specify the icon, appending the variant name as a suffix (no suffix needed for Filled). Here's how to use the \`delete\` icon in all 5 variants:

\`\`\`html,example,playgroundId=270
<!-- Filled -->
<mdui-icon name="delete"></mdui-icon>

<!-- Outlined -->
<mdui-icon name="delete--outlined"></mdui-icon>

<!-- Rounded -->
<mdui-icon name="delete--rounded"></mdui-icon>

<!-- Sharp -->
<mdui-icon name="delete--sharp"></mdui-icon>

<!-- Two Tone -->
<mdui-icon name="delete--two-tone"></mdui-icon>
\`\`\`

Search for icons directly using the [Material Icons Search](/en/docs/2/components/icon#search) tool at the page bottom. Click an icon to copy its code to the clipboard.

mdui also provides a standalone package [\`@mdui/icons\`](/en/docs/2/libraries/icons), with each icon component as a separate file. This allows you to import only the icon components you need, without including the entire icon library.

### Using SVG Icon {#usage-svg}

The component supports SVG icons. Pass the SVG icon link to the \`src\` attribute:

\`\`\`html,example,playgroundId=271
<mdui-icon src="https://fonts.gstatic.com/s/i/materialicons/search/v17/24px.svg"></mdui-icon>
\`\`\`

Or, pass the SVG content directly into the component's default slot:

\`\`\`html,example,playgroundId=272
<mdui-icon>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none"/>
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
  </svg>
</mdui-icon>
\`\`\`

## Examples {#examples}

### Set Color {#example-color}

Change the icon color by setting the \`color\` CSS style of the \`<mdui-icon>\` element or its parent.

\`\`\`html,example,expandable,playgroundId=273
<mdui-icon name="delete" style="color: red"></mdui-icon>
<mdui-icon src="https://fonts.gstatic.com/s/i/materialicons/search/v17/24px.svg" style="color: red"></mdui-icon>
\`\`\`

### Set Size {#example-size}

Change the icon size by setting the \`font-size\` CSS style of the \`<mdui-icon>\` element or its parent.

\`\`\`html,example,expandable,playgroundId=274
<mdui-icon name="delete" style="font-size: 32px"></mdui-icon>
<mdui-icon src="https://fonts.gstatic.com/s/i/materialicons/search/v17/24px.svg" style="font-size: 32px"></mdui-icon>
\`\`\`
`,w=`# Layout Component

Layout components provide a flexible system for page-level layout.

<style>
.example-top-app-bar {
  background-color: rgb(var(--mdui-color-surface-container));
}

.example-navigation-drawer::part(panel) {
  background-color: rgb(var(--mdui-color-surface-container-low));
}

.example-layout-item {
  background-color: rgb(var(--mdui-color-surface-container-low));
}

.example-layout-main {
  background-color: rgb(var(--mdui-color-surface-container-lowest));
}

@media (min-width: 840px) {
  .example-md-visible {
    display: none;
  }
}
</style>

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/layout.js';
import 'mdui/components/layout-item.js';
import 'mdui/components/layout-main.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Layout } from 'mdui/components/layout.js';
import type { LayoutItem } from 'mdui/components/layout-item.js';
import type { LayoutMain } from 'mdui/components/layout-main.js';
\`\`\`

**Introduction:**

The layout system is designed to be built from the outside in. Each layout component (\`<mdui-layout-item>\`) occupies space on one of the four sides (top, bottom, left, right). Subsequent layout components fill the remaining space.

The following components inherit from \`<mdui-layout-item>\` and can also be used as layout components:

- [\`<mdui-navigation-bar>\`](/en/docs/2/components/navigation-bar)
- [\`<mdui-navigation-drawer>\`](/en/docs/2/components/navigation-drawer)
- [\`<mdui-navigation-rail>\`](/en/docs/2/components/navigation-rail)
- [\`<mdui-bottom-app-bar>\`](/en/docs/2/components/bottom-app-bar)
- [\`<mdui-top-app-bar>\`](/en/docs/2/components/top-app-bar)

The \`<mdui-layout-main>\` component occupies the remaining space, where you can place page content.

## Examples {#examples}

### Layout Component Order {#layout-default-order}

By default, layout components take up space in the order they appear in the code. The following examples show how order affects [\`<mdui-top-app-bar>\`](/en/docs/2/components/top-app-bar) and [\`<mdui-navigation-drawer>\`](/en/docs/2/components/navigation-drawer).

<p class="example-md-visible">View this example on a large screen.</p>

\`\`\`html,example,expandable,playgroundId=275
<mdui-layout>
  <mdui-top-app-bar class="example-top-app-bar">
    <mdui-top-app-bar-title>Top App Bar</mdui-top-app-bar-title>
  </mdui-top-app-bar>

  <mdui-navigation-drawer open class="example-navigation-drawer">
    <mdui-list>
      <mdui-list-item>Navigation drawer</mdui-list-item>
    </mdui-list>
  </mdui-navigation-drawer>

  <mdui-layout-main class="example-layout-main" style="min-height: 300px">Main</mdui-layout-main>
</mdui-layout>
\`\`\`

\`\`\`html,example,expandable,playgroundId=276
<mdui-layout>
  <mdui-navigation-drawer open class="example-navigation-drawer">
    <mdui-list>
      <mdui-list-item>Navigation drawer</mdui-list-item>
    </mdui-list>
  </mdui-navigation-drawer>

  <mdui-top-app-bar class="example-top-app-bar">
    <mdui-top-app-bar-title>Top App Bar</mdui-top-app-bar-title>
  </mdui-top-app-bar>

  <mdui-layout-main class="example-layout-main" style="min-height: 300px">Main</mdui-layout-main>
</mdui-layout>
\`\`\`

When [\`<mdui-top-app-bar>\`](/en/docs/2/components/top-app-bar) appears before [\`<mdui-navigation-drawer>\`](/en/docs/2/components/navigation-drawer), it takes the full screen width, leaving only the remaining height for \`<mdui-navigation-drawer>\`. If you swap the order, [\`<mdui-navigation-drawer>\`](/en/docs/2/components/navigation-drawer) takes the full screen height first, leaving only the remaining width for [\`<mdui-top-app-bar>\`](/en/docs/2/components/top-app-bar).

### Layout Component Placement {#example-placement}

Use the \`placement\` attribute to specify the position (top, bottom, left, or right) of the \`<mdui-layout-item>\` component in the layout. For [\`<mdui-navigation-drawer>\`](/en/docs/2/components/navigation-drawer) and [\`<mdui-navigation-rail>\`](/en/docs/2/components/navigation-rail), the \`placement\` attribute specifies their left or right position.

In the following example, two \`<mdui-layout-item>\` components are placed on both sides of the application.

\`\`\`html,example,expandable,playgroundId=277
<mdui-layout>
  <mdui-top-app-bar class="example-top-app-bar">
    <mdui-top-app-bar-title>Top App Bar</mdui-top-app-bar-title>
  </mdui-top-app-bar>

  <mdui-layout-item
    placement="left"
    class="example-layout-item"
    style="width: 100px"
  >Layout Item</mdui-layout-item>

  <mdui-layout-item
    placement="right"
    class="example-layout-item"
    style="width: 100px"
  >Layout Item</mdui-layout-item>

  <mdui-layout-main class="example-layout-main" style="min-height: 300px">Main</mdui-layout-main>
</mdui-layout>
\`\`\`

### Custom Layout Component Order {#example-order}

In most cases, the order of layout components in the code will achieve the desired layout.

However, you can use the \`order\` attribute to specify the layout order. Layout components are ordered by ascending \`order\` value. When \`order\` values are the same, source order is used. The default \`order\` for all layout components is \`0\`.

\`\`\`html,example,expandable,playgroundId=278
<mdui-layout class="example-order">
  <mdui-layout-item
    placement="left"
    class="example-layout-item"
    style="width: 100px"
  >Layout Item</mdui-layout-item>

  <mdui-top-app-bar class="example-top-app-bar">
    <mdui-top-app-bar-title>Top App Bar</mdui-top-app-bar-title>
    <div style="flex-grow: 1"></div>
    <mdui-checkbox>order="-1"</mdui-checkbox>
  </mdui-top-app-bar>

  <mdui-layout-main class="example-layout-main" style="min-height: 300px">Main</mdui-layout-main>
</mdui-layout>

<script>
  const topAppBar = document.querySelector(".example-order mdui-top-app-bar");
  const checkbox = document.querySelector(".example-order mdui-checkbox");

  checkbox.addEventListener("change", (event) => {
    topAppBar.order = event.target.checked ? -1 : 0;
  });
<\/script>
\`\`\`
`,T=`# Linear Progress Component

Linear progress indicators are horizontal bars that display the status of ongoing operations, such as data loading or form submission.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/linear-progress.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { LinearProgress } from 'mdui/components/linear-progress.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=279
<mdui-linear-progress aria-label="Loading content"></mdui-linear-progress>
\`\`\`

## Examples {#examples}

### Determinate Progress {#example-value}

By default, the linear progress indicator is in an indeterminate state. Use the \`value\` attribute to set the current progress. The default maximum progress value is \`1\`.

\`\`\`html,example,expandable,playgroundId=280
<mdui-linear-progress value="0.5"></mdui-linear-progress>
\`\`\`

Set the maximum progress value with the \`max\` attribute.

\`\`\`html,example,expandable,playgroundId=281
<mdui-linear-progress value="30" max="100"></mdui-linear-progress>
\`\`\`

### Waves and thickness {#appearance}

Add \`wavy\` for a moving wave and \`thick\` to increase the stroke from 4px to 8px. You can combine the two attributes. A dot marks the end of the track for known progress. The bar follows the writing direction. The default and thick heights are 4px and 8px, or 10px and 14px with waves.

\`\`\`html,example
<div style="display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 1rem">
  <mdui-linear-progress aria-label="Loading content"></mdui-linear-progress>
  <mdui-linear-progress wavy aria-label="Loading content"></mdui-linear-progress>
  <mdui-linear-progress thick aria-label="Loading content"></mdui-linear-progress>
  <mdui-linear-progress wavy thick aria-label="Loading content"></mdui-linear-progress>
</div>
\`\`\`

### Try the indicator {#preview}

Drag the slider to change progress. Remove \`value\` or set its JavaScript property to \`undefined\` to show unknown progress. The \`show-percentage\` attribute (JavaScript property \`showPercentage\`) only displays a percentage for known progress.

\`\`\`html,example
<div style="display: grid; gap: 1rem; justify-items: center">
  <mdui-linear-progress wavy show-percentage value="60" max="100" aria-label="Uploading a file"></mdui-linear-progress>
  <mdui-slider value="60" max="100" aria-label="Progress"></mdui-slider>
  <div>
    <mdui-checkbox id="wave" checked>Wavy</mdui-checkbox>
    <mdui-checkbox id="thick">Thick</mdui-checkbox>
    <mdui-checkbox id="unknown">Indeterminate</mdui-checkbox>
  </div>
</div>

<script>
  const progress = document.querySelector('mdui-linear-progress');
  const slider = document.querySelector('mdui-slider');
  const wave = document.querySelector('#wave');
  const thick = document.querySelector('#thick');
  const unknown = document.querySelector('#unknown');

  function update() {
    progress.wavy = wave.checked;
    progress.thick = thick.checked;
    slider.disabled = unknown.checked;
    progress.value = unknown.checked ? undefined : slider.value;
  }

  slider.addEventListener('input', update);
  for (const control of [wave, thick, unknown]) {
    control.addEventListener('change', update);
  }
<\/script>
\`\`\`

## Styling and accessibility {#styles}

The indicator and track use the theme’s \`primary\` and \`secondary-container\` colors. Override them with \`--indicator-color\` and \`--track-color\`. Use \`--height\` for the overall height and \`--shape-corner\` for the outer corners of a flat bar. CSS parts include \`indicator\`, \`track\`, \`stop\`, and \`percentage\`.

Set \`aria-label\` to describe the task. The component uses the \`progressbar\` role and only sets \`aria-valuenow\` for determinate progress. With reduced motion enabled, loops show a static frame and known progress updates immediately.

For short waits, consider [Loading Indicator](/en/docs/2/components/loading-indicator).

## Implementation sources {#sources}

Retains the [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/linear-progress) element name and progress properties. Design references include [Material 3 Expressive](https://m3.material.io/components/progress-indicators/guidelines) and [md3.io](https://md3.io/components/progress/). Dimensions and motion timing reference AndroidX Compose Material 3 [ProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ProgressIndicator.kt) and [WavyProgressIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WavyProgressIndicator.kt). hybrid-mdui implements the SVG curves, track gaps for both segments, and stop marker.
`,I=`# List Component

A list is a vertical collection of items that can contain text or images.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/list.js';
import 'mdui/components/list-item.js';
import 'mdui/components/list-subheader.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { List } from 'mdui/components/list.js';
import type { ListItem } from 'mdui/components/list-item.js';
import type { ListSubheader } from 'mdui/components/list-subheader.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=282
<mdui-list>
  <mdui-list-subheader>Subheader</mdui-list-subheader>
  <mdui-list-item>Item 1</mdui-list-item>
  <mdui-list-item>Item 2</mdui-list-item>
</mdui-list>
\`\`\`

## Examples {#examples}

### Text Content {#example-text}

The \`headline\` attribute on \`<mdui-list-item>\` sets the primary text, while the \`description\` attribute sets the secondary text.

\`\`\`html,example,expandable,playgroundId=283
<mdui-list>
  <mdui-list-item headline="Headline"></mdui-list-item>
  <mdui-list-item headline="Headline" description="Supporting text"></mdui-list-item>
</mdui-list>
\`\`\`

Alternatively, use the default slot for the primary text and the \`description\` slot for the secondary text.

\`\`\`html,example,expandable,playgroundId=284
<mdui-list>
  <mdui-list-item>Headline</mdui-list-item>
  <mdui-list-item>
    Headline
    <span slot="description">Supporting text</span>
  </mdui-list-item>
</mdui-list>
\`\`\`

By default, both primary and secondary text are shown in full. To limit the number of lines, use the \`headline-line\` and \`description-line\` attributes. The maximum is \`3\` lines.

\`\`\`html,example,expandable,playgroundId=285
<mdui-list>
  <mdui-list-item headline-line="1" description-line="2">
    Headline Headline Headline Headline Headline Headline Headline Headline Headline Headline Headline Headline Headline Headline
    <span slot="description">Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text Supporting text</span>
  </mdui-list-item>
</mdui-list>
\`\`\`

### Side Content {#example-side}

The \`icon\` and \`end-icon\` attributes on \`<mdui-list-item>\` add Material Icons to the left and right sides, respectively.

\`\`\`html,example,expandable,playgroundId=286
<mdui-list>
  <mdui-list-item icon="people" end-icon="arrow_right">Headline</mdui-list-item>
</mdui-list>
\`\`\`

Alternatively, use the \`icon\` and \`end-icon\` slots to add elements to the left and right sides of the list item.

\`\`\`html,example,expandable,playgroundId=287
<mdui-list>
  <mdui-list-item>
    Headline
    <mdui-avatar slot="icon" src="https://avatars.githubusercontent.com/u/3030330?s=40&v=4"></mdui-avatar>
    <mdui-checkbox slot="end-icon"></mdui-checkbox>
  </mdui-list-item>
</mdui-list>
\`\`\`

### Link {#example-link}

The \`href\` attribute turns the list item into a link, with \`download\`, \`target\`, and \`rel\` attributes available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=288
<mdui-list>
  <mdui-list-item href="https://www.mdui.org" target="_blank">Headline</mdui-list-item>
</mdui-list>
\`\`\`

### Disabled State {#example-disabled}

The \`disabled\` attribute on \`<mdui-list-item>\` disables the item. This also disables components within the list item.

\`\`\`html,example,expandable,playgroundId=289
<mdui-list>
  <mdui-list-item disabled>Headline</mdui-list-item>
  <mdui-list-item>Headline</mdui-list-item>
</mdui-list>
\`\`\`

### Active State {#example-active}

The \`active\` attribute on \`<mdui-list-item>\` activates the item.

\`\`\`html,example,expandable,playgroundId=290
<mdui-list>
  <mdui-list-item active>Headline</mdui-list-item>
  <mdui-list-item>Headline</mdui-list-item>
</mdui-list>
\`\`\`

### Nonclickable State {#example-nonclickable}

The \`nonclickable\` attribute on \`<mdui-list-item>\` removes mouse hover and click ripple effects.

\`\`\`html,example,expandable,playgroundId=291
<mdui-list>
  <mdui-list-item nonclickable>Headline</mdui-list-item>
  <mdui-list-item>Headline</mdui-list-item>
</mdui-list>
\`\`\`

### Rounded Shape {#example-rounded}

The \`rounded\` attribute on \`<mdui-list-item>\` gives the item a rounded appearance.

\`\`\`html,example,expandable,playgroundId=292
<mdui-list>
  <mdui-list-item rounded>Headline</mdui-list-item>
  <mdui-list-item rounded>Headline</mdui-list-item>
</mdui-list>
\`\`\`

### Vertical Alignment {#example-alignment}

The \`alignment\` attribute on \`<mdui-list-item>\` controls the vertical alignment of side elements. Possible values:

- \`start\`: align to the top.
- \`center\`: center aligned.
- \`end\`: align to the bottom.

\`\`\`html,example,expandable,playgroundId=293
<mdui-list>
  <mdui-list-item alignment="start" description="Supporting text">
    Headline
    <mdui-icon slot="icon" name="people"></mdui-icon>
  </mdui-list-item>
  <mdui-list-item alignment="center" description="Supporting text">
    Headline
    <mdui-icon slot="icon" name="people"></mdui-icon>
  </mdui-list-item>
  <mdui-list-item alignment="end" description="Supporting text">
    Headline
    <mdui-icon slot="icon" name="people"></mdui-icon>
  </mdui-list-item>
</mdui-list>
\`\`\`

### Custom Content {#example-custom}

The \`custom\` slot in \`<mdui-list-item>\` lets you fully customize the list item content.

\`\`\`html,example,expandable,playgroundId=294
<mdui-list>
  <mdui-list-item>
    <div slot="custom" style="display: flex;">
      <mdui-icon name="people"></mdui-icon>
      <div>test</div>
    </div>
  </mdui-list-item>
</mdui-list>
\`\`\`
`,S=`# Loading Indicator Component

Use a loading indicator for short waits such as refreshing a list. Waits under 200 ms rarely need an indicator. For waits over five seconds or a transition from unknown to known progress, use [Linear Progress](/en/docs/2/components/linear-progress) or [Circular Progress](/en/docs/2/components/circular-progress).

## Usage {#usage}

\`\`\`js
import 'mdui/components/loading-indicator.js';
\`\`\`

\`\`\`ts
import type { LoadingIndicator } from 'mdui/components/loading-indicator.js';
\`\`\`

The indicator cycles through seven shapes. Add \`contained\` to display a circular background for contrast over images or other content.

\`\`\`html,example
<mdui-loading-indicator aria-label="Loading content"></mdui-loading-indicator>
<mdui-loading-indicator contained aria-label="Loading content"></mdui-loading-indicator>
\`\`\`

## Determinate progress {#value}

Set \`value\` to morph from a circle to a ten-point soft burst as progress increases. The default \`max\` is \`1\`. Drag the slider to explore the transition.

\`\`\`html,example
<mdui-loading-indicator contained value="60" max="100" aria-label="Loading content"></mdui-loading-indicator>
<mdui-slider value="60" max="100" aria-label="Progress"></mdui-slider>

<script>
  const indicator = document.querySelector('mdui-loading-indicator');
  const slider = document.querySelector('mdui-slider');
  slider.addEventListener('input', () => {
    indicator.value = slider.value;
  });
<\/script>
\`\`\`

## Size and color {#styles}

Set \`--size\` to scale the indicator. The default size is 3rem (48px) with a 38/48 shape-to-container ratio. Keep it between 24px and 240px. Set \`--indicator-color\` and \`--container-color\` for the shape and container. Use \`::part(indicator)\` to style the SVG shape.

\`\`\`html,example
<mdui-loading-indicator style="--size: 1.5rem" aria-label="Loading content"></mdui-loading-indicator>
<mdui-loading-indicator contained style="--size: 4.5rem; --indicator-color: rgb(var(--mdui-color-on-tertiary-container)); --container-color: rgb(var(--mdui-color-tertiary-container))" aria-label="Loading content"></mdui-loading-indicator>
\`\`\`

Set \`aria-label\` to describe the task. The component uses the \`progressbar\` role and only sets \`aria-valuenow\` for determinate progress. With reduced motion enabled, loops show a static frame and known progress updates immediately.

## Implementation sources {#sources}

Sizing and usage follow [Material 3 Expressive](https://m3.material.io/components/loading-indicator/guidelines), with examples inspired by [md3.io](https://md3.io/components/loading-indicator/). The shape order, 650ms interval, spring parameters and rotation timing follow AndroidX Compose Material 3 [LoadingIndicator.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt) and [MaterialShapes.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/MaterialShapes.kt). hybrid-mdui approximates the contours with polar sampling and SVG interpolation.
`,C=`# Menu Component

Menus present a list of choices in a temporary surface. They appear when users interact with a button, action, or other control.

For dropdown menus, use the [\`<mdui-dropdown>\`](/en/docs/2/components/dropdown) component.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/menu.js';
import 'mdui/components/menu-item.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Menu } from 'mdui/components/menu.js';
import type { MenuItem } from 'mdui/components/menu-item.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=295
<mdui-menu>
  <mdui-menu-item>Item 1</mdui-menu-item>
  <mdui-menu-item>Item 2</mdui-menu-item>
</mdui-menu>
\`\`\`

## Examples {#examples}

### Dropdown Menu {#example-dropdown}

To create a dropdown menu, use the [\`<mdui-dropdown>\`](/en/docs/2/components/dropdown) component.

\`\`\`html,example,expandable,playgroundId=296
<mdui-dropdown>
  <mdui-button slot="trigger">Open dropdown</mdui-button>
  <mdui-menu>
    <mdui-menu-item>Item 1</mdui-menu-item>
    <mdui-menu-item>Item 2</mdui-menu-item>
  </mdui-menu>
</mdui-dropdown>
\`\`\`

### Dense Style {#example-dense}

For a dense menu style, add the \`dense\` attribute to \`<mdui-menu>\`.

\`\`\`html,example,expandable,playgroundId=297
<mdui-menu dense>
  <mdui-menu-item>Item 1</mdui-menu-item>
  <mdui-menu-item>Item 2</mdui-menu-item>
  <mdui-menu-item>Item 3</mdui-menu-item>
</mdui-menu>
\`\`\`

### Disabled Items {#example-disabled}

To disable menu items, add the \`disabled\` attribute to \`<mdui-menu-item>\`.

\`\`\`html,example,expandable,playgroundId=298
<mdui-menu>
  <mdui-menu-item disabled>Item 1</mdui-menu-item>
  <mdui-menu-item>Item 2</mdui-menu-item>
  <mdui-menu-item>Item 3</mdui-menu-item>
</mdui-menu>
\`\`\`

### Single Selection {#example-selects-single}

For single selection, set the \`selects\` attribute to \`single\` on \`<mdui-menu>\`. The \`value\` of \`<mdui-menu>\` is the \`value\` of the selected \`<mdui-menu-item>\`.

\`\`\`html,example,expandable,playgroundId=299
<mdui-menu selects="single" value="item-2">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-menu>
\`\`\`

### Multiple Selection {#example-selects-multiple}

For multiple selection, set the \`selects\` attribute to \`multiple\` on \`<mdui-menu>\`. The \`value\` of \`<mdui-menu>\` is an array of the selected \`<mdui-menu-item>\` values.

Note: For multiple selection, the \`value\` of \`<mdui-menu>\` is an array and can only be accessed and updated in JavaScript.

\`\`\`html,example,expandable,playgroundId=300
<mdui-menu selects="multiple" class="example-multiple">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
  <mdui-menu-item value="item-3">Item 3</mdui-menu-item>
</mdui-menu>

<script>
  // Set default selection to item-1 and item-2
  const menu = document.querySelector(".example-multiple");
  menu.value = ["item-1", "item-2"];
<\/script>
\`\`\`

### Icons {#example-icon}

To add Material Icons on the left and right, add \`icon\`, \`end-icon\` attributes to \`<mdui-menu-item>\`. Use \`end-text\` attribute to add text on the right side. Alternatively, use \`icon\`, \`end-icon\`, \`end-text\` slots for the same purpose.

Setting the \`icon\` attribute to an empty string reserves space for a left-side icon so the item aligns with the others.

\`\`\`html,example,expandable,playgroundId=301
<mdui-menu>
  <mdui-menu-item icon="visibility" end-icon="add_circle" end-text="Ctrl+X">Item 1</mdui-menu-item>
  <mdui-menu-item>
    Item 2
    <mdui-icon slot="icon" name="visibility"></mdui-icon>
    <mdui-icon slot="end-icon" name="add_circle"></mdui-icon>
    <span slot="end-text">Ctrl+X</span>
  </mdui-menu-item>
  <mdui-menu-item icon="">Item 3</mdui-menu-item>
</mdui-menu>
\`\`\`

For single or multiple selection, use the \`selected-icon\` attribute or slot to define the selected-state icon.

\`\`\`html,example,expandable,playgroundId=302
<mdui-menu selects="multiple">
  <mdui-menu-item value="item-1" selected-icon="cloud_done">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">
    <mdui-icon slot="selected-icon" name="done_outline"></mdui-icon>
    Item 2
  </mdui-menu-item>
</mdui-menu>
\`\`\`

### Link {#example-link}

To turn the menu item into a link, use the \`href\` attribute on the \`<mdui-menu-item>\` component. \`download\`, \`target\`, and \`rel\` attributes are available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=303
<mdui-menu>
  <mdui-menu-item href="https://www.mdui.org" target="_blank">Item 1</mdui-menu-item>
  <mdui-menu-item>Item 2</mdui-menu-item>
</mdui-menu>
\`\`\`

### Submenu {#example-submenu}

Use the \`submenu\` slot in \`<mdui-menu-item>\` to define submenu items.

\`\`\`html,example,expandable,playgroundId=304
<mdui-menu>
  <mdui-menu-item>
    Line spacing
    <mdui-menu-item slot="submenu">Single</mdui-menu-item>
    <mdui-menu-item slot="submenu">1.5</mdui-menu-item>
    <mdui-menu-item slot="submenu">Double</mdui-menu-item>
    <mdui-menu-item slot="submenu">Custom: 1.2</mdui-menu-item>
  </mdui-menu-item>
  <mdui-menu-item>Paragraph style</mdui-menu-item>
</mdui-menu>
\`\`\`

Use the \`submenu-trigger\` attribute on \`<mdui-menu>\` to define how the submenu opens.

\`\`\`html,example,expandable,playgroundId=305
<mdui-menu submenu-trigger="click">
  <mdui-menu-item>
    Line spacing
    <mdui-menu-item slot="submenu">Single</mdui-menu-item>
    <mdui-menu-item slot="submenu">1.5</mdui-menu-item>
    <mdui-menu-item slot="submenu">Double</mdui-menu-item>
    <mdui-menu-item slot="submenu">Custom: 1.2</mdui-menu-item>
  </mdui-menu-item>
  <mdui-menu-item>Paragraph style</mdui-menu-item>
</mdui-menu>
\`\`\`

When \`submenu-trigger="hover"\` is set, use \`submenu-open-delay\` and \`submenu-close-delay\` attributes on \`<mdui-menu>\` to set the delay for opening and closing the submenu.

\`\`\`html,example,expandable,playgroundId=306
<mdui-menu submenu-trigger="hover" submenu-open-delay="1000" submenu-close-delay="1000">
  <mdui-menu-item>
    Line spacing
    <mdui-menu-item slot="submenu">Single</mdui-menu-item>
    <mdui-menu-item slot="submenu">1.5</mdui-menu-item>
    <mdui-menu-item slot="submenu">Double</mdui-menu-item>
    <mdui-menu-item slot="submenu">Custom: 1.2</mdui-menu-item>
  </mdui-menu-item>
  <mdui-menu-item>Paragraph style</mdui-menu-item>
</mdui-menu>
\`\`\`

### Custom Content {#example-custom}

To fully customize the menu item content, use the \`custom\` slot in \`<mdui-menu-item>\`.

\`\`\`html,example,expandable,playgroundId=307
<style>
  .custom-item {
    padding: 4px 12px;
  }

  .custom-item .secondary {
    display: none;
    color: #888;
    font-size: 13px;
  }

  .custom-item:hover .secondary {
    display: block
  }
</style>

<mdui-menu>
  <mdui-menu-item>
    <div slot="custom" class="custom-item">
      <div>ABS</div>
      <div class="secondary">Absolute value of the number</div>
    </div>
  </mdui-menu-item>
  <mdui-menu-item>
    <div slot="custom" class="custom-item">
      <div>ACOS</div>
      <div class="secondary">Arc cosine of the number, in radians</div>
    </div>
  </mdui-menu-item>
  <mdui-menu-item>
    <div slot="custom" class="custom-item">
      <div>ACOSH</div>
      <div class="secondary">Inverse hyperbolic cosine of the number</div>
    </div>
  </mdui-menu-item>
</mdui-menu>
\`\`\`
`,j=`# Navigation Bar Component

The navigation bar makes it easy to switch between main pages on mobile devices.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/navigation-bar.js';
import 'mdui/components/navigation-bar-item.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { NavigationBar } from 'mdui/components/navigation-bar.js';
import type { NavigationBarItem } from 'mdui/components/navigation-bar-item.js';
\`\`\`

Example: (Note: The \`style="position: relative"\` in the example is for demonstration purposes. Don't include it in production.)

\`\`\`html,example,playgroundId=308
<mdui-navigation-bar value="item-1" style="position: relative">
  <mdui-navigation-bar-item icon="place" value="item-1">Item 1</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="people" value="item-3">Item 3</mdui-navigation-bar-item>
</mdui-navigation-bar>
\`\`\`

**Note:**

By default, this component uses a \`position: fixed\` style and automatically adds a \`padding-bottom\` style to the \`body\` to prevent page content from being obscured. However, it uses a \`position: absolute\` style in the following cases:

1. When the \`scroll-target\` attribute is specified. In this case, \`padding-bottom\` is added to the specified element.
2. When it's inside the [\`<mdui-layout></mdui-layout>\`](/en/docs/2/components/layout) component. In this case, \`padding-bottom\` is not added.

## Examples {#examples}

### Label Visibility {#example-label-visibility}

With three or fewer items, labels in the navigation bar are always visible. When there are more than three items, only the selected item's label is shown.

\`\`\`html,example,expandable,playgroundId=309
<mdui-navigation-bar value="item-1" style="position: relative">
  <mdui-navigation-bar-item icon="place" value="item-1">Item 1</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="people" value="item-3">Item 3</mdui-navigation-bar-item>
</mdui-navigation-bar>

<br/>

<mdui-navigation-bar value="item-1" style="position: relative">
  <mdui-navigation-bar-item icon="place" value="item-1">Item 1</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="directions_railway" value="item-3">Item 3</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="people" value="item-4">Item 4</mdui-navigation-bar-item>
</mdui-navigation-bar>
\`\`\`

The \`label-visibility\` attribute on \`<mdui-navigation-bar>\` controls the visibility of text labels. Possible values:

- \`selected\`: Only the text of the selected item is displayed.
- \`labeled\`: Text is always displayed.
- \`unlabeled\`: Text is never displayed.

\`\`\`html,example,expandable,playgroundId=310
<mdui-navigation-bar value="item-1" label-visibility="selected" style="position: relative" class="example-label">
  <mdui-navigation-bar-item icon="place" value="item-1">Item 1</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="people" value="item-3">Item 3</mdui-navigation-bar-item>
</mdui-navigation-bar>

<mdui-segmented-button-group value="selected" selects="single" style="margin-top: 16px">
  <mdui-segmented-button value="selected">selected</mdui-segmented-button>
  <mdui-segmented-button value="labeled">labeled</mdui-segmented-button>
  <mdui-segmented-button value="unlabeled">unlabeled</mdui-segmented-button>
</mdui-segmented-button-group>

<script>
  const navigationBar = document.querySelector(".example-label");
  const segmentedButtonGroup = navigationBar.nextElementSibling;

  segmentedButtonGroup.addEventListener("change", (event) => {
    navigationBar.labelVisibility = event.target.value;
  });
<\/script>
\`\`\`

### In Container {#example-scroll-target}

By default, the navigation bar is fixed to the bottom of the viewport.

To place the navigation bar in a specific container, set the \`scroll-target\` attribute on \`<mdui-navigation-bar>\` to the CSS selector or DOM element for the scrollable container. In this case, the navigation bar is positioned relative to its parent element. You must add the styles \`position: relative; overflow: hidden\` to the parent element yourself.

\`\`\`html,example,expandable,playgroundId=311
<div style="position: relative;overflow: hidden">
  <mdui-navigation-bar scroll-target=".example-scroll-target" value="item-1">
    <mdui-navigation-bar-item icon="place" value="item-1">Item 1</mdui-navigation-bar-item>
    <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
    <mdui-navigation-bar-item icon="people" value="item-3">Item 3</mdui-navigation-bar-item>
  </mdui-navigation-bar>

  <div class="example-scroll-target" style="height: 160px;overflow: auto;">
    <div style="height: 1000px">Page content</div>
  </div>
</div>
\`\`\`

### Hide on Scroll {#example-scroll-behavior}

The \`scroll-behavior\` attribute on \`<mdui-navigation-bar>\` controls the visibility of the navigation bar during scrolling. Set its value to \`hide\` to hide the navigation bar when scrolling down and show it when scrolling up.

Use the \`scroll-threshold\` attribute to set how many pixels must be scrolled before the navigation bar starts hiding.

\`\`\`html,example,expandable,playgroundId=312
<div style="position: relative;overflow: hidden">
  <mdui-navigation-bar
    scroll-behavior="hide"
    scroll-threshold="30"
    scroll-target=".example-scroll-behavior"
    value="item-1"
  >
    <mdui-navigation-bar-item icon="place" value="item-1">Item 1</mdui-navigation-bar-item>
    <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
    <mdui-navigation-bar-item icon="people" value="item-3">Item 3</mdui-navigation-bar-item>
  </mdui-navigation-bar>

  <div class="example-scroll-behavior" style="height: 160px;overflow: auto;">
    <div style="height: 1000px">Page content</div>
  </div>
</div>
\`\`\`

### Icons {#example-icon}

The \`icon\` attribute on \`<mdui-navigation-bar-item>\` sets the icon for the inactive state. The \`active-icon\` attribute sets the icon for the active state. Alternatively, use the \`icon\` and \`active-icon\` slots to set the icons for the inactive and active states.

\`\`\`html,example,expandable,playgroundId=313
<mdui-navigation-bar value="item-1" style="position: relative">
  <mdui-navigation-bar-item
    icon="place--outlined"
    active-icon="place"
    value="item-1"
  >Item 1</mdui-navigation-bar-item>
  <mdui-navigation-bar-item value="item-2">
    Item 2
    <mdui-icon slot="icon" name="people--outlined"></mdui-icon>
    <mdui-icon slot="active-icon" name="people"></mdui-icon>
  </mdui-navigation-bar-item>
</mdui-navigation-bar>
\`\`\`

### Link {#example-link}

Use the \`href\` attribute on the \`<mdui-navigation-bar-item>\` component to turn the navigation item into a link. The \`download\`, \`target\`, and \`rel\` attributes are available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=314
<mdui-navigation-bar value="item-1" style="position: relative">
  <mdui-navigation-bar-item icon="place" href="https://www.mdui.org" target="_blank" value="item-1">Item 1</mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
</mdui-navigation-bar>
\`\`\`

### Badge {#example-badge}

You can add a badge to the \`<mdui-navigation-bar-item>\` component using the \`badge\` slot.

\`\`\`html,example,expandable,playgroundId=315
<mdui-navigation-bar value="item-1" style="position: relative">
  <mdui-navigation-bar-item icon="place" value="item-1">
    Item 1
    <mdui-badge slot="badge">99+</mdui-badge>
  </mdui-navigation-bar-item>
  <mdui-navigation-bar-item icon="commute" value="item-2">Item 2</mdui-navigation-bar-item>
</mdui-navigation-bar>
\`\`\`
`,_=`# Navigation Drawer Component

The navigation drawer provides side navigation between pages on a website.

Typically, the [\`<mdui-list>\`](/en/docs/2/components/list) component is used within the navigation drawer to add navigation items.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/navigation-drawer.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { NavigationDrawer } from 'mdui/components/navigation-drawer.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=316
<mdui-navigation-drawer close-on-overlay-click class="example-drawer">
  <mdui-button>Close Navigation Drawer</mdui-button>
</mdui-navigation-drawer>

<mdui-button>Open Navigation Drawer</mdui-button>

<script>
  const navigationDrawer = document.querySelector(".example-drawer");
  const openButton = navigationDrawer.nextElementSibling;
  const closeButton = navigationDrawer.querySelector("mdui-button");

  openButton.addEventListener("click", () => navigationDrawer.open = true);
  closeButton.addEventListener("click", () => navigationDrawer.open = false);
<\/script>
\`\`\`

**Notes:**

By default, this component uses \`position: fixed\`.

When \`modal\` is \`false\` and the breakpoint is at least [\`--mdui-breakpoint-md\`](/en/docs/2/styles/design-tokens#breakpoint), it automatically adds \`padding-left\` or \`padding-right\` to the body to prevent content from being obscured.

However, it uses a \`position: absolute\` style in the following cases:

1. When the \`contained\` property is \`true\`.
2. When the component is used inside the [\`<mdui-layout></mdui-layout>\`](/en/docs/2/components/layout) component. In this case, \`padding-left\` or \`padding-right\` is not added.

## Examples {#examples}

### In Container {#example-contained}

By default, the navigation drawer appears on the left or right side of the viewport. To place it inside a container, add the \`contained\` attribute. This makes the navigation drawer position itself relative to the parent element (you need to add \`position: relative; overflow: hidden;\` styles to the parent element).

\`\`\`html,example,expandable,playgroundId=317
<div class="example-contained" style="position: relative; overflow: hidden">
  <mdui-navigation-drawer contained>
    <mdui-button class="close">Close Navigation Drawer</mdui-button>
  </mdui-navigation-drawer>

  <div style="height: 160px;">
    <mdui-button class="open">Open Navigation Drawer</mdui-button>
  </div>
</div>

<script>
  const example = document.querySelector(".example-contained");
  const navigationDrawer = example.querySelector("mdui-navigation-drawer");
  const openButton = example.querySelector(".open");
  const closeButton = example.querySelector(".close");

  openButton.addEventListener("click", () => navigationDrawer.open = true);
  closeButton.addEventListener("click", () => navigationDrawer.open = false);
<\/script>
\`\`\`

### Modal {#example-modal}

The \`modal\` attribute displays a modal overlay when the navigation drawer is open. Note that if the window or parent element width is less than [\`--mdui-breakpoint-md\`](/en/docs/2/styles/design-tokens#breakpoint), this attribute is ignored and the modal overlay is always displayed.

The \`close-on-esc\` attribute lets the navigation drawer close when the ESC key is pressed.

The \`close-on-overlay-click\` attribute lets the navigation drawer close when the modal overlay is clicked.

\`\`\`html,example,expandable,playgroundId=318
<div class="example-modal" style="position: relative; overflow: hidden">
  <mdui-navigation-drawer modal close-on-esc close-on-overlay-click contained>
    <mdui-button class="close">Close Navigation Drawer</mdui-button>
  </mdui-navigation-drawer>

  <div style="height: 160px;">
    <mdui-button class="open">Open Navigation Drawer</mdui-button>
  </div>
</div>

<script>
  const example = document.querySelector(".example-modal");
  const navigationDrawer = example.querySelector("mdui-navigation-drawer");
  const openButton = example.querySelector(".open");
  const closeButton = example.querySelector(".close");

  openButton.addEventListener("click", () => navigationDrawer.open = true);
  closeButton.addEventListener("click", () => navigationDrawer.open = false);
<\/script>
\`\`\`

### Right Placement {#example-placement}

Use the \`placement\` attribute to place the navigation drawer on the right side.

\`\`\`html,example,expandable,playgroundId=319
<div class="example-placement" style="position: relative; overflow: hidden">
  <mdui-navigation-drawer placement="right" modal close-on-esc close-on-overlay-click contained>
    <mdui-button class="close">Close Navigation Drawer</mdui-button>
  </mdui-navigation-drawer>

  <div style="height: 160px;">
    <mdui-button class="open">Open Navigation Drawer</mdui-button>
  </div>
</div>

<script>
  const example = document.querySelector(".example-placement");
  const navigationDrawer = example.querySelector("mdui-navigation-drawer");
  const openButton = example.querySelector(".open");
  const closeButton = example.querySelector(".close");

  openButton.addEventListener("click", () => navigationDrawer.open = true);
  closeButton.addEventListener("click", () => navigationDrawer.open = false);
<\/script>
\`\`\`
`,M=`# Navigation Rail Component

The navigation rail lets you switch between primary pages on tablets and desktop computers.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/navigation-rail.js';
import 'mdui/components/navigation-rail-item.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { NavigationRail } from 'mdui/components/navigation-rail.js';
import type { NavigationRailItem } from 'mdui/components/navigation-rail-item.js';
\`\`\`

Example: (Note: The \`style="position: relative"\` in the example is for demonstration purposes. Don't include it in production.)

\`\`\`html,example,playgroundId=320
<mdui-navigation-rail value="recent" style="position: relative">
  <mdui-navigation-rail-item icon="watch_later--outlined" value="recent">Recent</mdui-navigation-rail-item>
  <mdui-navigation-rail-item icon="image--outlined" value="images">Images</mdui-navigation-rail-item>
  <mdui-navigation-rail-item icon="library_music--outlined" value="library">Library</mdui-navigation-rail-item>
</mdui-navigation-rail>
\`\`\`

**Notes:**

By default, this component uses the \`position: fixed\` style and automatically adds \`padding-left\` or \`padding-right\` to the \`body\` to prevent content from being obscured.

However, it falls back to \`position: absolute\` in the following cases:

1. When the \`contained\` property of the \`<mdui-navigation-rail>\` component is \`true\`. In this case, it adds \`padding-left\` or \`padding-right\` style to the parent element.
2. When the component is used inside the [\`<mdui-layout></mdui-layout>\`](/en/docs/2/components/layout) component. In this case, \`padding-left\` or \`padding-right\` style is not added.

## Examples {#examples}

### In Container {#example-contained}

By default, the navigation rail appears on the left or right side of the viewport. To place it inside a container, add the \`contained\` attribute to the \`<mdui-navigation-rail>\` component. This makes the navigation rail position itself relative to the parent element (you need to add \`position: relative\` style to the parent element).

\`\`\`html,example,expandable,playgroundId=321
<div style="position: relative">
  <mdui-navigation-rail contained>
    <mdui-navigation-rail-item icon="watch_later--outlined">Recent</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined">Library</mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 260px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`

### Right Placement {#example-placement}

Set the \`placement\` attribute of the \`<mdui-navigation-rail>\` component to \`right\` to display the navigation rail on the right.

\`\`\`html,example,expandable,playgroundId=322
<div style="position: relative">
  <mdui-navigation-rail placement="right" contained>
    <mdui-navigation-rail-item icon="watch_later--outlined">Recent</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined">Library</mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 260px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`

### Display a Divider {#example-divider}

Add the \`divider\` attribute to the \`<mdui-navigation-rail>\` component to add a divider to the navigation rail, distinguishing it from the page content.

\`\`\`html,example,expandable,playgroundId=323
<div style="position: relative">
  <mdui-navigation-rail divider contained>
    <mdui-navigation-rail-item icon="watch_later--outlined">Recent</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined">Library</mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 260px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`

### Top/Bottom Elements {#example-top-bottom}

Inside the \`<mdui-navigation-rail>\` component, you can use the \`top\` and \`bottom\` slots to add elements at the top and bottom.

\`\`\`html,example,expandable,playgroundId=324
<div style="position: relative">
  <mdui-navigation-rail contained>
    <mdui-button-icon icon="menu" slot="top"></mdui-button-icon>
    <mdui-fab lowered icon="edit--outlined" slot="top"></mdui-fab>
    <mdui-button-icon icon="settings" slot="bottom"></mdui-button-icon>

    <mdui-navigation-rail-item icon="watch_later--outlined">Recent</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined">Library</mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 600px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`

### Vertical Alignment {#example-alignment}

Set the \`alignment\` attribute of the \`<mdui-navigation-rail>\` component to modify the vertical alignment of navigation items.

\`\`\`html,example,expandable,playgroundId=325
<div class="example-alignment" style="position: relative">
  <mdui-navigation-rail alignment="start" contained>
    <mdui-navigation-rail-item icon="watch_later--outlined">Recent</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined">Library</mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 360px;overflow: auto">
    <mdui-segmented-button-group value="start" selects="single">
      <mdui-segmented-button value="start">start</mdui-segmented-button>
      <mdui-segmented-button value="center">center</mdui-segmented-button>
      <mdui-segmented-button value="end">end</mdui-segmented-button>
    </mdui-segmented-button-group>
  </div>
</div>

<script>
  const example = document.querySelector(".example-alignment");
  const navigationRail = example.querySelector("mdui-navigation-rail");
  const segmentedButtonGroup = example.querySelector("mdui-segmented-button-group");

  segmentedButtonGroup.addEventListener("change", (event) => {
    navigationRail.alignment = event.target.value;
  });
<\/script>
\`\`\`

### Icons {#example-icon}

Use the \`icon\` attribute on the \`<mdui-navigation-rail-item>\` component to set the icon for the inactive state of the navigation item. The \`active-icon\` attribute sets the icon for the active state. Alternatively, use the \`icon\` and \`active-icon\` slots for the inactive and active states respectively.

\`\`\`html,example,expandable,playgroundId=326
<div style="position: relative">
  <mdui-navigation-rail contained>
    <mdui-navigation-rail-item icon="watch_later--outlined">Recent</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined" active-icon="image--filled">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item>
      Library
      <mdui-icon slot="icon" name="library_music--outlined"></mdui-icon>
      <mdui-icon slot="active-icon" name="library_music--filled"></mdui-icon>
    </mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 260px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`

### Icon Only {#example-no-label}

The \`<mdui-navigation-rail-item>\` component can display icons without labels.

\`\`\`html,example,expandable,playgroundId=327
<div style="position: relative">
  <mdui-navigation-rail contained>
    <mdui-navigation-rail-item icon="watch_later--outlined"></mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined"></mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined"></mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 260px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`

### Link {#example-link}

Use the \`href\` attribute on the \`<mdui-navigation-rail-item>\` component to turn the navigation item into a link. The \`download\`, \`target\`, and \`rel\` attributes are available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=328
<div style="position: relative">
  <mdui-navigation-rail divider contained>
    <mdui-navigation-rail-item
      href="https://www.mdui.org"
      target="_blank"
      icon="watch_later--outlined"
    >Recent</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined">Library</mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 260px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`

### Badge {#example-badge}

Add a badge to the \`<mdui-navigation-rail-item>\` component using the \`badge\` slot.

\`\`\`html,example,expandable,playgroundId=329
<div style="position: relative">
  <mdui-navigation-rail contained>
    <mdui-navigation-rail-item icon="watch_later--outlined">
      Recent
      <mdui-badge slot="badge">99+</mdui-badge>
    </mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="image--outlined">Images</mdui-navigation-rail-item>
    <mdui-navigation-rail-item icon="library_music--outlined">Library</mdui-navigation-rail-item>
  </mdui-navigation-rail>

  <div style="height: 260px;overflow: auto">
    <div style="height: 1000px">Page Content</div>
  </div>
</div>
\`\`\`
`,L=`# Radio Component

The radio group component is designed for selecting one option from a set of choices.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/radio-group.js';
import 'mdui/components/radio.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { RadioGroup } from 'mdui/components/radio-group.js';
import type { Radio } from 'mdui/components/radio.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=330
<mdui-radio-group value="chinese">
  <mdui-radio value="chinese">Chinese</mdui-radio>
  <mdui-radio value="english">English</mdui-radio>
</mdui-radio-group>
\`\`\`

## Examples {#examples}

### Checked State {#example-checked}

The \`value\` property of the \`<mdui-radio-group>\` component corresponds to the \`value\` of the currently selected \`<mdui-radio>\` component. You can change the selected radio button by updating the \`value\` property of the \`<mdui-radio-group>\` component.

\`\`\`html,example,expandable,playgroundId=331
<mdui-radio-group value="chinese">
  <mdui-radio value="chinese">Chinese</mdui-radio>
  <mdui-radio value="english">English</mdui-radio>
</mdui-radio-group>
\`\`\`

The \`<mdui-radio>\` component can also be used independently. In this case, use the \`checked\` property to access and modify the checked state.

\`\`\`html,example,expandable,playgroundId=332
<mdui-radio checked>Radio</mdui-radio>
\`\`\`

### Disabled State {#example-disabled}

To disable the entire radio group, add the \`disabled\` attribute to the \`<mdui-radio-group>\` component.

\`\`\`html,example,expandable,playgroundId=333
<mdui-radio-group disabled>
  <mdui-radio value="chinese">Chinese</mdui-radio>
  <mdui-radio value="english">English</mdui-radio>
</mdui-radio-group>
\`\`\`

To disable a specific radio button, add the \`disabled\` attribute to the \`<mdui-radio>\` component.

\`\`\`html,example,expandable,playgroundId=334
<mdui-radio-group>
  <mdui-radio value="chinese">Chinese</mdui-radio>
  <mdui-radio value="english" disabled>English</mdui-radio>
</mdui-radio-group>
\`\`\`

### Icons {#example-icon}

You can set Material Icons for the unchecked and checked states of the radio button using the \`unchecked-icon\` and \`checked-icon\` attributes, respectively. Alternatively, you can use the \`unchecked-icon\` and \`checked-icon\` slots.

\`\`\`html,example,expandable,playgroundId=335
<mdui-radio-group value="chinese">
  <mdui-radio
    unchecked-icon="check_box_outline_blank"
    checked-icon="lock"
    value="chinese"
  >Chinese</mdui-radio>
  <mdui-radio value="english">
    <mdui-icon slot="unchecked-icon" name="check_box_outline_blank"></mdui-icon>
    <mdui-icon slot="checked-icon" name="lock"></mdui-icon>
    English
  </mdui-radio>
</mdui-radio-group>
\`\`\`
`,E=`# Range Slider Component

The Range Slider component allows users to select a range from a series of values.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/range-slider.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { RangeSlider } from 'mdui/components/range-slider.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=336
<mdui-range-slider></mdui-range-slider>
\`\`\`

## Examples {#examples}

### Default Value {#example-value}

The \`value\` property represents the current value of the range slider. You can set the range slider's value by updating the \`value\` property. Note that the \`value\` property is an array and can only be accessed and updated in JavaScript.

\`\`\`html,example,expandable,playgroundId=337
<mdui-range-slider class="example-value"></mdui-range-slider>

<script>
  const slider = document.querySelector(".example-value");
  slider.value = [30, 70];
<\/script>
\`\`\`

### Disabled State {#example-disabled}

The range slider can be disabled by adding the \`disabled\` attribute.

\`\`\`html,example,expandable,playgroundId=338
<mdui-range-slider disabled></mdui-range-slider>
\`\`\`

### Range {#example-min-max}

The \`min\` and \`max\` attributes allow you to set the minimum and maximum values of the range slider.

\`\`\`html,example,expandable,playgroundId=339
<mdui-range-slider min="10" max="20"></mdui-range-slider>
\`\`\`

### Step Interval {#example-step}

The \`step\` attribute defines the interval of the range slider.

\`\`\`html,example,expandable,playgroundId=340
<mdui-range-slider step="10"></mdui-range-slider>
\`\`\`

### Tickmarks {#example-tickmarks}

Tickmarks can be displayed on the range slider by adding the \`tickmarks\` attribute.

\`\`\`html,example,expandable,playgroundId=341
<mdui-range-slider tickmarks step="10"></mdui-range-slider>
\`\`\`

### Hide Value Label {#example-nolabel}

The value label on the range slider can be hidden by adding the \`nolabel\` attribute.

\`\`\`html,example,expandable,playgroundId=342
<mdui-range-slider nolabel></mdui-range-slider>
\`\`\`

### Customize Value Label {#example-labelFormatter}

The \`labelFormatter\` property lets you customize how the value label is displayed. It receives the current range slider value and returns the text to display.

\`\`\`html,example,expandable,playgroundId=343
<mdui-range-slider class="example-label-formatter"></mdui-range-slider>

<script>
  const slider = document.querySelector(".example-label-formatter");
  slider.labelFormatter = (value) => \`\${value} hours\`;
<\/script>
\`\`\`
`,D=`# Segmented Button Component

Segmented button groups combine buttons into a single control. It can present options, switch views, or sort items.

Existing segmented buttons retain the MDUI API. [Google Material 3 Expressive](https://m3.material.io/components/segmented-buttons/guidelines) recommends a [connected button group](/en/docs/2/components/button-group) for new interfaces. It can mix buttons and icon buttons.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/segmented-button-group.js';
import 'mdui/components/segmented-button.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { SegmentedButtonGroup } from 'mdui/components/segmented-button-group.js';
import type { SegmentedButton } from 'mdui/components/segmented-button.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=344
<mdui-segmented-button-group>
  <mdui-segmented-button>Day</mdui-segmented-button>
  <mdui-segmented-button>Week</mdui-segmented-button>
  <mdui-segmented-button>Month</mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`

## Examples {#examples}

### Full Width {#example-full-width}

To make the component take up the full width of its container, add the \`full-width\` attribute to the \`<mdui-segmented-button-group>\` component.

\`\`\`html,example,expandable,playgroundId=345
<mdui-segmented-button-group full-width>
  <mdui-segmented-button>Day</mdui-segmented-button>
  <mdui-segmented-button>Week</mdui-segmented-button>
  <mdui-segmented-button>Month</mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`

### Single Selection {#example-selects-single}

To enable single selection mode, set the \`selects\` attribute of the \`<mdui-segmented-button-group>\` component to \`single\`. In this mode, the \`value\` property of \`<mdui-segmented-button-group>\` reflects the \`value\` property of the currently selected \`<mdui-segmented-button>\`.

\`\`\`html,example,expandable,playgroundId=346
<mdui-segmented-button-group selects="single">
  <mdui-segmented-button value="day">Day</mdui-segmented-button>
  <mdui-segmented-button value="week">Week</mdui-segmented-button>
  <mdui-segmented-button value="month">Month</mdui-segmented-button>
</mdui-segmented-button-group>

<mdui-segmented-button-group selects="single" value="week">
  <mdui-segmented-button value="day">Day</mdui-segmented-button>
  <mdui-segmented-button value="week">Week</mdui-segmented-button>
  <mdui-segmented-button value="month">Month</mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`

### Multiple Selection {#example-selects-multiple}

To enable multiple selection mode, set the \`selects\` attribute of the \`<mdui-segmented-button-group>\` component to \`multiple\`. In this mode, the \`value\` property of \`<mdui-segmented-button-group>\` is an array consisting of the \`value\` properties of the currently selected \`<mdui-segmented-button>\` components.

When multiple selection is enabled, the \`value\` property of \`<mdui-segmented-button-group>\` is an array and can only be accessed and updated in JavaScript.

\`\`\`html,example,expandable,playgroundId=347
<mdui-segmented-button-group selects="multiple">
  <mdui-segmented-button value="day">Day</mdui-segmented-button>
  <mdui-segmented-button value="week">Week</mdui-segmented-button>
  <mdui-segmented-button value="month">Month</mdui-segmented-button>
</mdui-segmented-button-group>

<mdui-segmented-button-group selects="multiple" class="demo-multiple">
  <mdui-segmented-button value="day">Day</mdui-segmented-button>
  <mdui-segmented-button value="week">Week</mdui-segmented-button>
  <mdui-segmented-button value="month">Month</mdui-segmented-button>
</mdui-segmented-button-group>

<script>
  // Set the default selection to week and month
  const group = document.querySelector(".demo-multiple");
  group.value = ["week", "month"];
<\/script>
\`\`\`

### Icons {#example-icon}

To add Material Icons on the left and right sides of the button, use the \`icon\` and \`end-icon\` attributes on the \`<mdui-segmented-button>\` element. Alternatively, use the \`icon\` and \`end-icon\` slots to add elements on the left and right sides of the button.

\`\`\`html,example,expandable,playgroundId=348
<mdui-segmented-button-group>
  <mdui-segmented-button icon="search">Day</mdui-segmented-button>
  <mdui-segmented-button end-icon="arrow_forward">Week</mdui-segmented-button>
  <mdui-segmented-button>
    Month
    <mdui-icon slot="icon" name="downloading"></mdui-icon>
    <mdui-icon slot="end-icon" name="attach_file"></mdui-icon>
  </mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`

To set the Material Icon for the selected state, use the \`selected-icon\` attribute on the \`<mdui-segmented-button>\` element. Alternatively, use the \`selected-icon\` slot.

\`\`\`html,example,expandable,playgroundId=349
<mdui-segmented-button-group selects="multiple">
  <mdui-segmented-button value="day" selected-icon="cloud_done">Day</mdui-segmented-button>
  <mdui-segmented-button value="week">
    <mdui-icon slot="selected-icon" name="cloud_done"></mdui-icon>
    Week
  </mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`

### Link {#example-link}

To turn the button into a link, use the \`href\` attribute on the \`<mdui-segmented-button>\` component. The \`download\`, \`target\`, and \`rel\` attributes are available for link-related functionality.

\`\`\`html,example,expandable,playgroundId=350
<mdui-segmented-button-group>
  <mdui-segmented-button href="https://www.mdui.org" target="_blank">Link</mdui-segmented-button>
  <mdui-segmented-button>Week</mdui-segmented-button>
  <mdui-segmented-button>Month</mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`

### Disabled and Loading States {#example-disabled}

To disable the entire segmented button group, add the \`disabled\` attribute to the \`<mdui-segmented-button-group>\` element.

\`\`\`html,example,expandable,playgroundId=351
<mdui-segmented-button-group disabled>
  <mdui-segmented-button>Day</mdui-segmented-button>
  <mdui-segmented-button>Week</mdui-segmented-button>
  <mdui-segmented-button>Month</mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`

To disable specific buttons, add the \`disabled\` attribute to the \`<mdui-segmented-button>\` element. To make a button enter the loading state, add the \`loading\` attribute.

\`\`\`html,example,expandable,playgroundId=352
<mdui-segmented-button-group>
  <mdui-segmented-button>Day</mdui-segmented-button>
  <mdui-segmented-button disabled>Week</mdui-segmented-button>
  <mdui-segmented-button loading>Month</mdui-segmented-button>
  <mdui-segmented-button disabled loading>Year</mdui-segmented-button>
</mdui-segmented-button-group>
\`\`\`
`,A=`# Select Component

The Select component presents options in a dropdown menu.

This guide focuses on the usage of the \`<mdui-select>\` component. For information on dropdown menu items, see the [\`<mdui-menu-item>\`](/en/docs/2/components/menu#menu-item-api) section.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/select.js';
import 'mdui/components/menu-item.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Select } from 'mdui/components/select.js';
import type { MenuItem } from 'mdui/components/menu-item.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=353
<mdui-select value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

## Examples {#examples}

### Variants {#example-variant}

Use the \`variant\` attribute to change the select's shape.

\`\`\`html,example,expandable,playgroundId=354
<mdui-select variant="filled" value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>

<mdui-select variant="outlined" value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

### Multiple Selection {#example-multiple}

By default, the component allows only a single selection. The \`value\` of the \`<mdui-select>\` component corresponds to the \`value\` of the currently selected [\`<mdui-menu-item>\`](/en/docs/2/components/menu#menu-item-api).

To allow multiple selections, add the \`multiple\` attribute. In this case, the \`value\` of \`<mdui-select>\` becomes an array containing the \`value\` properties of the currently selected [\`<mdui-menu-item>\`](/en/docs/2/components/menu#menu-item-api) components.

Note: When multiple selection is enabled, the \`value\` property of \`<mdui-select>\` is an array and can only be accessed and accessed and updated in JavaScript.

\`\`\`html,example,expandable,playgroundId=355
<mdui-select multiple class="example-multiple">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
  <mdui-menu-item value="item-3">Item 3</mdui-menu-item>
</mdui-select>

<script>
  // Set default selection to item-1 and item-2
  const select = document.querySelector(".example-multiple");
  select.value = ["item-1", "item-2"];
<\/script>
\`\`\`

### Helper Text {#example-helper-text}

Use the \`label\` attribute to display a label above the select.

\`\`\`html,example,expandable,playgroundId=356
<mdui-select label="Text Field" value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

Use the \`placeholder\` attribute to display placeholder text when no value is selected.

\`\`\`html,example,expandable,playgroundId=357
<mdui-select placeholder="Placeholder">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

Use the \`helper\` attribute to display helper text at the bottom of the select. Alternatively, use the \`helper\` slot to provide helper text.

\`\`\`html,example,expandable,playgroundId=358
<mdui-select helper="Supporting text">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>

<mdui-select>
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
  <span slot="helper" style="color: blue">Supporting text</span>
</mdui-select>
\`\`\`

### Read-Only State {#example-readonly}

To make the select read-only, add the \`readonly\` attribute.

\`\`\`html,example,expandable,playgroundId=359
<mdui-select readonly value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

### Disabled State {#example-disabled}

To disable the select, add the \`disabled\` attribute.

\`\`\`html,example,expandable,playgroundId=360
<mdui-select disabled value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

### Clearable {#example-clearable}

The \`clearable\` attribute displays a clear button on the right when the select has a value.

\`\`\`html,example,expandable,playgroundId=361
<mdui-select clearable value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

You can customize the clear button using the \`clear\` slot.

\`\`\`html,example,expandable,playgroundId=362
<mdui-select clearable value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
  <mdui-icon slot="clear" name="delete"></mdui-icon>
</mdui-select>
\`\`\`

### Dropdown Menu Position {#example-placement}

Use the \`placement\` attribute to set the dropdown menu position.

\`\`\`html,example,expandable,playgroundId=363
<mdui-select placement="top" value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

### Text Alignment {#example-end-aligned}

To align the text to the right, add the \`end-aligned\` attribute.

\`\`\`html,example,expandable,playgroundId=364
<mdui-select end-aligned value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>
\`\`\`

### Prefix, Suffix, and Icons {#example-prefix-suffix}

Use the \`icon\` and \`end-icon\` attributes to add Material Icons to the left and right of the select. Alternatively, use the \`icon\` and \`end-icon\` slots to add elements to the select.

\`\`\`html,example,expandable,playgroundId=365
<mdui-select value="item-1" icon="search" end-icon="mic">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>

<br/><br/>

<mdui-select value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
  <mdui-button-icon slot="icon" icon="search"></mdui-button-icon>
  <mdui-button-icon slot="end-icon" icon="mic"></mdui-button-icon>
</mdui-select>
\`\`\`

Use the \`prefix\` and \`suffix\` attributes to add text to the left and right of the select. Alternatively, use the \`prefix\` and \`suffix\` slots to add text elements. They appear when the select is focused or has a value.

\`\`\`html,example,expandable,playgroundId=366
<mdui-select value="item-1" prefix="$" suffix="/100">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
</mdui-select>

<br/><br/>

<mdui-select value="item-1">
  <mdui-menu-item value="item-1">Item 1</mdui-menu-item>
  <mdui-menu-item value="item-2">Item 2</mdui-menu-item>
  <span slot="prefix" style="color: blue">$</span>
  <span slot="suffix" style="color: blue">/100</span>
</mdui-select>
\`\`\`
`,O=`# Slider Component

Sliders allow users to select from a range of values.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/slider.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Slider } from 'mdui/components/slider.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=367
<mdui-slider></mdui-slider>
\`\`\`

## Examples {#examples}

### Default Value {#example-value}

The \`value\` property lets you read or set the slider's value.

\`\`\`html,example,expandable,playgroundId=368
<mdui-slider value="50"></mdui-slider>
\`\`\`

### Disabled State {#example-disabled}

Add the \`disabled\` attribute to disable the slider.

\`\`\`html,example,expandable,playgroundId=369
<mdui-slider disabled></mdui-slider>
\`\`\`

### Range {#example-min-max}

Use the \`min\` and \`max\` attributes to set the slider's minimum and maximum values.

\`\`\`html,example,expandable,playgroundId=370
<mdui-slider min="10" max="20"></mdui-slider>
\`\`\`

### Step Interval {#example-step}

Use the \`step\` attribute to set the slider's step interval.

\`\`\`html,example,expandable,playgroundId=371
<mdui-slider step="10"></mdui-slider>
\`\`\`

### Tickmarks {#example-tickmarks}

Add the \`tickmarks\` attribute to show tickmarks on the slider.

\`\`\`html,example,expandable,playgroundId=372
<mdui-slider tickmarks step="10"></mdui-slider>
\`\`\`

### Hide Value Label {#example-nolabel}

Add the \`nolabel\` attribute to hide the value label.

\`\`\`html,example,expandable,playgroundId=373
<mdui-slider nolabel></mdui-slider>
\`\`\`

### Customize Value Label {#example-labelFormatter}

The \`labelFormatter\` property lets you customize the value label's display format. It takes the slider's current value and returns the text to display.

\`\`\`html,example,expandable,playgroundId=374
<mdui-slider class="example-label-formatter"></mdui-slider>

<script>
  const slider = document.querySelector(".example-label-formatter");
  slider.labelFormatter = (value) => \`\${value} hours\`;
<\/script>
\`\`\`
`,z=`# Snackbar Component

Snackbars provide brief updates about app processes at the bottom of the screen.

In addition to direct component usage, mdui also offers a [\`mdui.snackbar\`](/en/docs/2/functions/snackbar) function for a simpler way to use the Snackbar component.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/snackbar.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Snackbar } from 'mdui/components/snackbar.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=375
<mdui-snackbar class="example-snackbar">Photo archived</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-snackbar");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

## Examples {#examples}

### Placement {#example-placement}

You can set the snackbar's position using the \`placement\` attribute.

\`\`\`html,example,expandable,playgroundId=376
<div class="example-placement">
  <div class="row">
    <mdui-snackbar placement="top-start">Photo archived</mdui-snackbar>
    <mdui-button variant="outlined">top-start</mdui-button>

    <mdui-snackbar placement="top">Photo archived</mdui-snackbar>
    <mdui-button variant="outlined">top</mdui-button>

    <mdui-snackbar placement="top-end">Photo archived</mdui-snackbar>
    <mdui-button variant="outlined">top-end</mdui-button>
  </div>
  <div class="row">
    <mdui-snackbar placement="bottom-start">Photo archived</mdui-snackbar>
    <mdui-button variant="outlined">bottom-start</mdui-button>

    <mdui-snackbar placement="bottom">Photo archived</mdui-snackbar>
    <mdui-button variant="outlined">bottom</mdui-button>

    <mdui-snackbar placement="bottom-end">Photo archived</mdui-snackbar>
    <mdui-button variant="outlined">bottom-end</mdui-button>
  </div>
</div>

<script>
  const snackbars = document.querySelectorAll(".example-placement mdui-snackbar");

  snackbars.forEach((snackbar) => {
    const button = snackbar.nextElementSibling;
    button.addEventListener("click", () => snackbar.open = true);
  });
<\/script>

<style>
.example-placement mdui-button {
  margin: 0.25rem;
  width: 7.5rem;
}
</style>
\`\`\`

### Action Button {#example-action}

The \`action\` attribute adds an action button on the right side and specifies its text. The \`action-click\` event is triggered when the action button is clicked. The \`action-loading\` attribute displays a loading state on the action button.

\`\`\`html,example,expandable,playgroundId=377
<mdui-snackbar action="Undo" class="example-action">Photo archived</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-action");
  const openButton = snackbar.nextElementSibling;

  snackbar.addEventListener("action-click", () => {
    snackbar.actionLoading = true;
    setTimeout(() => snackbar.actionLoading = false, 2000);
  });

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

The \`action\` slot can also be used to add elements on the right side.

\`\`\`html,example,expandable,playgroundId=378
<mdui-snackbar class="example-action-slot">
  Photo archived
  <mdui-button slot="action" variant="text">Undo</mdui-button>
</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-action-slot");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

### Closeable {#example-closeable}

The \`closeable\` attribute adds a close button on the right. Clicking the button closes the snackbar and triggers the \`close\` event.

\`\`\`html,example,expandable,playgroundId=379
<mdui-snackbar closeable class="example-closeable">Photo archived</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-closeable");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

The \`close-button\` slot specifies the close button's content.

\`\`\`html,example,expandable,playgroundId=380
<mdui-snackbar closeable class="example-close-button-slot">
  Photo archived
  <mdui-avatar slot="close-button" icon="people_alt"></mdui-avatar>
</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-close-button-slot");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

The \`close-icon\` attribute sets the Material Icon in the default close button. The \`close-icon\` slot sets the icon element in the default close button.

\`\`\`html,example,expandable,playgroundId=381
<mdui-snackbar
  closeable
  close-icon="delete"
  class="example-close-icon"
>Photo archived</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-close-icon");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

### Text Lines {#example-message-line}

The \`message-line\` attribute limits the number of lines in the message text, with a maximum of \`2\` lines.

\`\`\`html,example,expandable,playgroundId=382
<mdui-snackbar message-line="1" class="example-line">The item already has the label "travel". You can add a new label. You can add a new label.</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-line");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

### Auto Close Delay {#example-auto-close-delay}

The \`auto-close-delay\` attribute sets the delay for automatic closure, in milliseconds. The default is \`5000\` milliseconds.

\`\`\`html,example,expandable,playgroundId=383
<mdui-snackbar auto-close-delay="2000" class="example-close-delay">Photo archived</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-close-delay");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`

### Closing on Outside Click {#example-close-on-outside-click}

The \`close-on-outside-click\` attribute closes the snackbar when clicking outside of its area.

\`\`\`html,example,expandable,playgroundId=384
<mdui-snackbar close-on-outside-click class="example-outside">Photo archived</mdui-snackbar>

<mdui-button>Open Snackbar</mdui-button>

<script>
  const snackbar = document.querySelector(".example-outside");
  const openButton = snackbar.nextElementSibling;

  openButton.addEventListener("click", () => snackbar.open = true);
<\/script>
\`\`\`
`,P=`# Split Button Component

The primary button runs a frequent action. The arrow opens a menu of related actions. Try both halves.

## Usage {#usage}

\`\`\`js
import 'mdui/components/split-button.js';
\`\`\`


\`\`\`html,example,expandable
<mdui-split-button icon="send" menu-label="More send options">
  Send
  <mdui-menu slot="menu">
    <mdui-menu-item>Schedule send</mdui-menu-item>
    <mdui-menu-item>Save draft</mdui-menu-item>
  </mdui-menu>
</mdui-split-button>
<p role="status"></p>
<script>
  const split = document.querySelector('mdui-split-button');
  const status = document.querySelector('[role="status"]');
  split.addEventListener('action', () => status.textContent = 'Sent');
  split.querySelector('mdui-menu').addEventListener('click', (event) => {
    if (event.target.matches('mdui-menu-item')) status.textContent = event.target.textContent;
  });
<\/script>
\`\`\`

### Variant and size {#size}

Focus the arrow and press Down to open the menu. Press Escape to close it.

\`\`\`html,example,expandable
<mdui-split-button size="medium" variant="tonal" icon="download" menu-label="File type">
  Export
  <mdui-menu slot="menu">
    <mdui-menu-item>PDF</mdui-menu-item>
    <mdui-menu-item>CSV</mdui-menu-item>
  </mdui-menu>
</mdui-split-button>
\`\`\`

## API {#api}

- The default slot provides the primary label. Set \`icon\` for its icon. Supply one \`mdui-menu\` in the \`menu\` slot and name the arrow with \`menu-label\`.
- \`variant\` accepts \`filled\` (default), \`tonal\`, \`outlined\` or \`elevated\`. The five button sizes apply with \`small\` as default. Both \`disabled\` and \`loading\` disable both halves.
- Listen for \`action\` for the main operation. Control the menu with \`open\` and listen for \`open\` and \`close\` events.
- Set \`--gap\` and \`--inner-corner\` for spacing and inner corners. CSS parts are \`leading\` and \`trailing\`.

## Design and implementation {#sources}

Proportions, inner corners and arrow rotation follow Google and AndroidX. hybrid-mdui combines MDUI buttons, an icon button, dropdown and menu with a separate primary action event.

[Google Material 3 · split-button](https://m3.material.io/components/split-button/guidelines) · [AndroidX SplitButton.kt](https://github.com/androidx/androidx/blob/9966710124e9270bdae927716a5dad7646f54545/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SplitButton.kt) · [floor/material · Web](https://next.md3.io/components/split-button/)
`,H=`# Switch Component

The Switch component toggles a single setting on or off.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/switch.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Switch } from 'mdui/components/switch.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=385
<mdui-switch></mdui-switch>
\`\`\`

## Examples {#examples}

### Checked State {#example-checked}

The \`checked\` attribute indicates whether the switch is on or off. Add the \`checked\` attribute to turn it on by default.

\`\`\`html,example,expandable,playgroundId=386
<mdui-switch checked></mdui-switch>
\`\`\`

### Disabled State {#example-disabled}

Use the \`disabled\` attribute to disable the switch.

\`\`\`html,example,expandable,playgroundId=387
<mdui-switch disabled></mdui-switch>
<mdui-switch disabled checked></mdui-switch>
\`\`\`

### Icons {#example-icon}

Use the \`unchecked-icon\` and \`checked-icon\` attributes to set the Material Icons for the unchecked and checked states, respectively. Alternatively, use the \`unchecked-icon\` and \`checked-icon\` slots to set the icons for the unchecked and checked states.

\`\`\`html,example,expandable,playgroundId=388
<mdui-switch unchecked-icon="remove_moderator" checked-icon="verified_user"></mdui-switch>
<mdui-switch>
  <mdui-icon slot="unchecked-icon" name="remove_moderator"></mdui-icon>
  <mdui-icon slot="checked-icon" name="verified_user"></mdui-icon>
</mdui-switch>
\`\`\`
`,$=`# Tabs Component

Tabs organize content across different screens and views.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/tabs.js';
import 'mdui/components/tab.js';
import 'mdui/components/tab-panel.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Tabs } from 'mdui/components/tabs.js';
import type { Tab } from 'mdui/components/tab.js';
import type { TabPanel } from 'mdui/components/tab-panel.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=389
<mdui-tabs value="tab-1">
  <mdui-tab value="tab-1">Tab 1</mdui-tab>
  <mdui-tab value="tab-2">Tab 2</mdui-tab>
  <mdui-tab value="tab-3">Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3">Panel 3</mdui-tab-panel>
</mdui-tabs>
\`\`\`

## Examples {#examples}

### Variant {#example-variant}

The \`variant\` attribute on the \`<mdui-tabs>\` component lets you change the tab style.

\`\`\`html,example,expandable,playgroundId=390
<mdui-tabs value="tab-1" variant="primary">
  <mdui-tab value="tab-1">Tab 1</mdui-tab>
  <mdui-tab value="tab-2">Tab 2</mdui-tab>
  <mdui-tab value="tab-3">Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3">Panel 3</mdui-tab-panel>
</mdui-tabs>

<mdui-tabs value="tab-1" variant="secondary">
  <mdui-tab value="tab-1">Tab 1</mdui-tab>
  <mdui-tab value="tab-2">Tab 2</mdui-tab>
  <mdui-tab value="tab-3">Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3">Panel 3</mdui-tab-panel>
</mdui-tabs>
\`\`\`

### Tab Placement {#example-placement}

Use the \`placement\` attribute on the \`<mdui-tabs>\` component to set the tab positions.

\`\`\`html,example,expandable,playgroundId=391
<mdui-select class="example-change-placement" placeholder="Select placement value" style="width: 180px">
  <mdui-menu-item value="top-start">top-start</mdui-menu-item>
  <mdui-menu-item value="top">top</mdui-menu-item>
  <mdui-menu-item value="top-end">top-end</mdui-menu-item>
  <mdui-menu-item value="bottom-start">bottom-start</mdui-menu-item>
  <mdui-menu-item value="bottom">bottom</mdui-menu-item>
  <mdui-menu-item value="bottom-end">bottom-end</mdui-menu-item>
  <mdui-menu-item value="left-start">left-start</mdui-menu-item>
  <mdui-menu-item value="left">left</mdui-menu-item>
  <mdui-menu-item value="left-end">left-end</mdui-menu-item>
  <mdui-menu-item value="right-start">right-start</mdui-menu-item>
  <mdui-menu-item value="right">right</mdui-menu-item>
  <mdui-menu-item value="right-end">right-end</mdui-menu-item>
</mdui-select>

<mdui-tabs value="tab-1" placement="top-start" class="example-placement">
  <mdui-tab value="tab-1">Tab 1</mdui-tab>
  <mdui-tab value="tab-2">Tab 2</mdui-tab>
  <mdui-tab value="tab-3">Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1" style="height: 260px">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2" style="height: 260px">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3" style="height: 260px">Panel 3</mdui-tab-panel>
</mdui-tabs>

<script>
  const select = document.querySelector(".example-change-placement");
  const tabs = document.querySelector(".example-placement");

  select.addEventListener("change", (event) => {
    tabs.placement = event.target.value;
  });
<\/script>
\`\`\`

### Full Width {#example-full-width}

To make the tabs occupy the entire width and be evenly distributed, add the \`full-width\` attribute to the \`<mdui-tabs>\` component.

\`\`\`html,example,expandable,playgroundId=392
<mdui-tabs value="tab-1" full-width>
  <mdui-tab value="tab-1">Tab 1</mdui-tab>
  <mdui-tab value="tab-2">Tab 2</mdui-tab>
  <mdui-tab value="tab-3">Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3">Panel 3</mdui-tab-panel>
</mdui-tabs>
\`\`\`

### Icons {#example-icon}

Add Material Icons to the tabs by setting the \`icon\` attribute on the \`<mdui-tab>\` component. Alternatively, use the \`icon\` slot to add icon elements.

Arrange the icon and text horizontally by adding the \`inline\` attribute.

\`\`\`html,example,expandable,playgroundId=393
<mdui-tabs value="tab-1">
  <mdui-tab value="tab-1" icon="library_music">Tab 1</mdui-tab>
  <mdui-tab value="tab-2">
    Tab 2
    <mdui-icon slot="icon" name="movie"></mdui-icon>
  </mdui-tab>
  <mdui-tab value="tab-3" icon="menu_book" inline>Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3">Panel 3</mdui-tab-panel>
</mdui-tabs>
\`\`\`

### Badge {#example-badge}

Add a badge to the \`<mdui-tab>\` component using the \`badge\` slot.

\`\`\`html,example,expandable,playgroundId=394
<mdui-tabs value="tab-1">
  <mdui-tab value="tab-1">
    Tab 1
    <mdui-badge slot="badge">99+</mdui-badge>
  </mdui-tab>
  <mdui-tab value="tab-2">Tab 2</mdui-tab>
  <mdui-tab value="tab-3">Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3">Panel 3</mdui-tab-panel>
</mdui-tabs>
\`\`\`

### Custom Content {#example-custom}

Use the \`custom\` slot in the \`<mdui-tab>\` component to fully customize the content of the tabs.

\`\`\`html,example,expandable,playgroundId=395
<mdui-tabs value="tab-1">
  <mdui-tab value="tab-1">
    Tab 1
    <mdui-chip slot="custom" icon="search">Icon</mdui-chip>
  </mdui-tab>
  <mdui-tab value="tab-2">Tab 2</mdui-tab>
  <mdui-tab value="tab-3">Tab 3</mdui-tab>

  <mdui-tab-panel slot="panel" value="tab-1">Panel 1</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-2">Panel 2</mdui-tab-panel>
  <mdui-tab-panel slot="panel" value="tab-3">Panel 3</mdui-tab-panel>
</mdui-tabs>
\`\`\`
`,B=`# Text Field Component

Text fields, typically used in forms and dialogs, allow users to input text.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/text-field.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { TextField } from 'mdui/components/text-field.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=396
<mdui-text-field label="Text Field"></mdui-text-field>
\`\`\`

## Examples {#examples}

### Variant {#example-variant}

The \`variant\` attribute modifies the shape of the text field.

\`\`\`html,example,expandable,playgroundId=397
<mdui-text-field variant="filled" label="Text Field"></mdui-text-field>

<br/><br/>

<mdui-text-field variant="outlined" label="Text Field"></mdui-text-field>
\`\`\`

When an \`outlined\` field has focus or a value, the label floats into a gap in the top border. The label stays transparent so solid colors and gradients show through. Try focusing the field or clearing its value.

\`\`\`html,example
<mdui-card variant="filled" style="display: block; padding: 24px; background: linear-gradient(110deg, rgb(var(--mdui-color-primary-container)), rgb(var(--mdui-color-surface-container)))">
  <mdui-text-field variant="outlined" label="Theme color" value="#6750a4" clearable></mdui-text-field>
</mdui-card>
\`\`\`

hybrid-mdui keeps the floating label and state colors from [MDUI 2 Text Field](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/components/text-field). Its outline uses the native layout of [HTML fieldset and legend](https://html.spec.whatwg.org/multipage/rendering.html#the-fieldset-and-legend-elements) to make the gap.

### Helper Text {#example-helper-text}

Use the \`label\` attribute to display a label above the text field.

\`\`\`html,example,expandable,playgroundId=398
<mdui-text-field label="Text Field"></mdui-text-field>
\`\`\`

Use the \`placeholder\` attribute to display placeholder text when there is no value.

\`\`\`html,example,expandable,playgroundId=399
<mdui-text-field label="Text Field" placeholder="Placeholder"></mdui-text-field>
\`\`\`

Use the \`helper\` attribute or \`helper\` slot to display helper text at the bottom of the text field. To display the helper text only when the input is focused, use the \`helper-on-focus\` attribute.

\`\`\`html,example,expandable,playgroundId=400
<mdui-text-field label="Text Field" helper="Supporting text"></mdui-text-field>

<mdui-text-field label="Text Field">
  <span slot="helper" style="color: blue">Supporting text</span>
</mdui-text-field>

<mdui-text-field label="Text Field" helper="Supporting text" helper-on-focus></mdui-text-field>
\`\`\`

### Clearable {#example-clearable}

The \`clearable\` attribute displays a clear button on the right when the text field has a value.

\`\`\`html,example,expandable,playgroundId=401
<mdui-text-field clearable label="Text Field" value="Input Text"></mdui-text-field>
\`\`\`

### End-Aligned Text {#example-end-aligned}

The \`end-aligned\` attribute aligns the text to the right.

\`\`\`html,example,expandable,playgroundId=402
<mdui-text-field end-aligned label="Text Field" value="Input Text"></mdui-text-field>
\`\`\`

### Prefix, Suffix, Icons {#example-prefix-suffix}

The \`icon\` and \`end-icon\` attributes or slots add Material Icons to the left and right of the text field, respectively.

\`\`\`html,example,expandable,playgroundId=403
<mdui-text-field icon="search" end-icon="mic" label="Text Field"></mdui-text-field>

<br/><br/>

<mdui-text-field label="Text Field">
  <mdui-button-icon slot="icon" icon="search"></mdui-button-icon>
  <mdui-button-icon slot="end-icon" icon="mic"></mdui-button-icon>
</mdui-text-field>
\`\`\`

The \`prefix\` and \`suffix\` attributes or slots add text to the left and right of the text field. They are displayed only when the text field is focused or has a value.

\`\`\`html,example,expandable,playgroundId=404
<mdui-text-field prefix="$" suffix="/100" label="Text Field"></mdui-text-field>

<br/><br/>

<mdui-text-field label="Text Field">
  <span slot="prefix" style="color: blue">$</span>
  <span slot="suffix" style="color: blue">/100</span>
</mdui-text-field>
\`\`\`

### Readonly {#example-readonly}

The \`readonly\` attribute makes the text field read-only.

\`\`\`html,example,expandable,playgroundId=405
<mdui-text-field readonly label="Text Field" value="Input Text"></mdui-text-field>
\`\`\`

### Disabled {#example-disabled}

The \`disabled\` attribute disables the text field.

\`\`\`html,example,expandable,playgroundId=406
<mdui-text-field disabled label="Text Field" value="Input Text"></mdui-text-field>
\`\`\`

### Multi-line Text Field {#example-rows}

The \`rows\` attribute specifies the number of rows for a multi-line text field.

\`\`\`html,example,expandable,playgroundId=407
<mdui-text-field rows="3" label="Text Field"></mdui-text-field>
\`\`\`

To automatically adjust the height of the text field based on the length of the input, use the \`autosize\` attribute. The \`min-rows\` and \`max-rows\` attributes specify the minimum and maximum number of rows.

\`\`\`html,example,expandable,playgroundId=408
<mdui-text-field autosize label="Text Field"></mdui-text-field>

<br/><br/>

<mdui-text-field autosize min-rows="2" max-rows="5" label="Text Field"></mdui-text-field>
\`\`\`

### Character Counter {#example-counter}

The \`maxlength\` attribute sets the maximum number of characters for the text field. To display a character counter below the text field, use the \`counter\` attribute.

\`\`\`html,example,expandable,playgroundId=409
<mdui-text-field maxlength="20" counter label="Text Field"></mdui-text-field>
\`\`\`

### Password Field {#example-password}

For password fields (\`type="password"\`), the \`toggle-password\` attribute adds a button on the right to toggle the visibility of the password.

\`\`\`html,example,expandable,playgroundId=410
<mdui-text-field type="password" toggle-password label="Text Field"></mdui-text-field>
\`\`\`
`,U=`# Tooltip Component

Tooltips display supplementary information about a specific element and help explain its function.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/tooltip.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { Tooltip } from 'mdui/components/tooltip.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=411
<mdui-tooltip content="Plain tooltip">
  <mdui-button>button</mdui-button>
</mdui-tooltip>
\`\`\`

## Examples {#examples}

### Plain Text Tooltip {#example-plain}

By default, the tooltip displays plain text. The \`content\` attribute sets the tooltip content.

\`\`\`html,example,expandable,playgroundId=412
<mdui-tooltip content="Plain tooltip">
  <mdui-button>button</mdui-button>
</mdui-tooltip>
\`\`\`

Alternatively, use the \`content\` slot.

\`\`\`html,example,expandable,playgroundId=413
<mdui-tooltip>
  <mdui-button>button</mdui-button>
  <div slot="content">
    <div style="font-size: 1.4em">title</div>
    <div>content</div>
  </div>
</mdui-tooltip>
\`\`\`

### Rich Text Tooltip {#example-rich}

For a rich text tooltip, set the \`variant\` attribute to \`rich\`. The tooltip's title and content can be specified using the \`headline\` and \`content\` attributes, respectively.

\`\`\`html,example,expandable,playgroundId=414
<mdui-tooltip
  variant="rich"
  headline="Rich tooltip"
  content="Rich tooltips bring attention to a particular element or feature that warrants the user's focus. It supports multiple lines of informational text."
>
  <mdui-button>button</mdui-button>
</mdui-tooltip>
\`\`\`

Alternatively, the \`headline\` and \`content\` slots can be used to specify the tooltip's title and content. The \`action\` slot is used to specify the tooltip's action button.

\`\`\`html,example,expandable,playgroundId=415
<mdui-tooltip variant="rich">
  <mdui-button>button</mdui-button>
  <div slot="headline">Rich tooltip</div>
  <div slot="content">Rich tooltips bring attention to a particular element or feature that warrants the user's focus. It supports multiple lines of informational text.</div>
  <mdui-button slot="action" variant="text">Action</mdui-button>
</mdui-tooltip>
\`\`\`

### Placement {#example-placement}

The \`placement\` attribute sets the tooltip's position.

\`\`\`html,example,expandable,playgroundId=416
<div class="example-placement">
  <div class="row">
    <mdui-tooltip placement="top-left" content="top-left">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="top-start" content="top-start">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="top" content="top">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="top-end" content="top-end">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="top-right" content="top-right">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
  </div>
  <div class="row">
    <mdui-tooltip placement="left-start" content="left-start">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="right-start" content="right-start">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
  </div>
  <div class="row">
    <mdui-tooltip placement="left" content="left">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="right" content="right">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
  </div>
  <div class="row">
    <mdui-tooltip placement="left-end" content="left-end">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="right-end" content="right-end">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
  </div>
  <div class="row">
    <mdui-tooltip placement="bottom-left" content="bottom-left">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="bottom-start" content="bottom-start">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="bottom" content="bottom">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="bottom-end" content="bottom-end">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
    <mdui-tooltip placement="bottom-right" content="bottom-right">
      <mdui-card variant="outlined"></mdui-card>
    </mdui-tooltip>
  </div>
</div>

<style>
.example-placement mdui-card {
  width: 2.5rem;
  height: 2.5rem;
  margin: 0.25rem;
}

.example-placement .row:nth-child(2) mdui-tooltip:last-child mdui-card,
.example-placement .row:nth-child(3) mdui-tooltip:last-child mdui-card,
.example-placement .row:nth-child(4) mdui-tooltip:last-child mdui-card {
  margin-left: 10rem;
}
</style>
\`\`\`

### Trigger Method {#example-trigger}

The \`trigger\` attribute sets how the tooltip is triggered.

\`\`\`html,example,expandable,playgroundId=417
<mdui-tooltip trigger="click" content="tooltip">
  <mdui-button>button</mdui-button>
</mdui-tooltip>
\`\`\`

### Open/Close Delay {#example-delay}

When the trigger method is \`hover\`, the \`open-delay\` and \`close-delay\` attributes set the opening and closing delays, respectively. The values are in milliseconds.

\`\`\`html,example,expandable,playgroundId=418
<mdui-tooltip open-delay="1000" close-delay="1000" content="tooltip">
  <mdui-button>button</mdui-button>
</mdui-tooltip>
\`\`\`

### Disabled State {#example-disabled}

The \`disabled\` attribute disables the tooltip.

\`\`\`html,example,expandable,playgroundId=419
<mdui-tooltip disabled content="tooltip">
  <mdui-button>button</mdui-button>
</mdui-tooltip>
\`\`\`
`,q=`# Top App Bar Component

The Top App Bar provides context and actions for the current screen, supporting branding, navigation, search, and other actions.

## Usage {#usage}

Import the component:

\`\`\`js
import 'mdui/components/top-app-bar.js';
import 'mdui/components/top-app-bar-title.js';
\`\`\`

Import the TypeScript type:

\`\`\`ts
import type { TopAppBar } from 'mdui/components/top-app-bar.js';
import type { TopAppBarTitle } from 'mdui/components/top-app-bar-title.js';
\`\`\`

Example: (Note: The \`style="position: relative"\` in the example is for demonstration purposes. Don't include it in production.)

\`\`\`html,example,playgroundId=420
<mdui-top-app-bar style="position: relative;">
  <mdui-button-icon icon="menu"></mdui-button-icon>
  <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
  <div style="flex-grow: 1"></div>
  <mdui-button-icon icon="more_vert"></mdui-button-icon>
</mdui-top-app-bar>
\`\`\`

**Notes:**

By default, the top app bar uses \`position: fixed\` and automatically adds \`padding-top\` to the \`body\` to prevent the page content from being obscured.

However, it uses \`position: absolute\` in the following cases:

1. When the \`scroll-target\` attribute is specified. In this case, \`padding-top\` is added to the element specified by \`scroll-target\`.
2. When the component is used inside the [\`<mdui-layout></mdui-layout>\`](/en/docs/2/components/layout) component. In this case, \`padding-top\` is not added.

## Examples {#examples}

### In Container {#example-scroll-target}

By default, the top app bar is fixed to the top of the viewport.

To place the top app bar inside a container, set the \`scroll-target\` attribute on the \`<mdui-top-app-bar>\` component to the CSS selector or DOM element of the scrollable container. In this case, the top app bar is positioned relative to its parent element. Be sure to add the styles \`position: relative; overflow: hidden\` to the parent element yourself.

\`\`\`html,example,expandable,playgroundId=421
<div style="position: relative;overflow: hidden">
  <mdui-top-app-bar scroll-target=".example-scroll-target">
    <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
  </mdui-top-app-bar>

  <div class="example-scroll-target" style="height: 160px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`

### Shape {#example-variant}

The \`variant\` attribute on the \`<mdui-top-app-bar>\` component controls the top app bar's shape.

\`\`\`html,example,expandable,playgroundId=422
<div style="position: relative;overflow: hidden">
  <mdui-top-app-bar variant="small" scroll-target=".example-variant" class="example-variant-bar">
    <mdui-button-icon icon="menu"></mdui-button-icon>
    <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
    <div style="flex-grow: 1"></div>
    <mdui-button-icon icon="more_vert"></mdui-button-icon>
  </mdui-top-app-bar>

  <div class="example-variant" style="height: 160px;overflow: auto;">
    <div style="height: 1000px">
      <mdui-segmented-button-group selects="single" value="small">
        <mdui-segmented-button value="center-aligned">center-aligned</mdui-segmented-button>
        <mdui-segmented-button value="small">small</mdui-segmented-button>
        <mdui-segmented-button value="medium">medium</mdui-segmented-button>
        <mdui-segmented-button value="large">large</mdui-segmented-button>
      </mdui-segmented-button-group>
    </div>
  </div>
</div>

<script>
  const topAppBar = document.querySelector(".example-variant-bar");
  const segmentedButtonGroup = document.querySelector(".example-variant");

  segmentedButtonGroup.addEventListener("change", (event) => {
    topAppBar.variant = event.target.value;
  });
<\/script>
\`\`\`

### Scroll Behavior {#example-scroll-behavior}

The \`scroll-behavior\` attribute on the \`<mdui-top-app-bar>\` component defines how the top app bar behaves when the page is scrolled. You can use multiple scroll behaviors at once by separating them with spaces.

Scroll behaviors include:

- \`hide\`: Hides the top app bar on scroll down and shows it on scroll up.
- \`shrink\`: Effective when \`variant\` is \`medium\` or \`large\`. Expands the top app bar on scroll down and shrinks it on scroll up.
- \`elevate\`: Adds a shadow to the top app bar on scroll down and removes the shadow when scrolling back to the top.

The \`scroll-threshold\` attribute sets how many pixels must be scrolled before the top app bar starts reacting. Do not set \`scroll-threshold\` when using \`elevate\`, so it responds immediately.

**Example: Hide on Scroll**

\`\`\`html,example,expandable,playgroundId=423
<div style="position: relative;overflow: hidden">
  <mdui-top-app-bar
    scroll-behavior="hide"
    scroll-threshold="30"
    scroll-target=".example-scroll-behavior-hide"
  >
    <mdui-button-icon icon="menu"></mdui-button-icon>
    <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
    <div style="flex-grow: 1"></div>
    <mdui-button-icon icon="more_vert"></mdui-button-icon>
  </mdui-top-app-bar>

  <div class="example-scroll-behavior-hide" style="height: 160px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`

**Example: Add Shadow on Scroll**

\`\`\`html,example,expandable,playgroundId=424
<div style="position: relative;overflow: hidden">
  <mdui-top-app-bar
    scroll-behavior="elevate"
    scroll-target=".example-scroll-behavior-elevate"
  >
    <mdui-button-icon icon="menu"></mdui-button-icon>
    <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
    <div style="flex-grow: 1"></div>
    <mdui-button-icon icon="more_vert"></mdui-button-icon>
  </mdui-top-app-bar>

  <div class="example-scroll-behavior-elevate" style="height: 160px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`

**Example: Shrink on Scroll**

\`\`\`html,example,expandable,playgroundId=425
<div style="position: relative;overflow: hidden">
  <mdui-top-app-bar
    variant="medium"
    scroll-behavior="shrink"
    scroll-threshold="30"
    scroll-target=".example-scroll-behavior-shrink"
  >
    <mdui-button-icon icon="menu"></mdui-button-icon>
    <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
    <div style="flex-grow: 1"></div>
    <mdui-button-icon icon="more_vert"></mdui-button-icon>
  </mdui-top-app-bar>

  <div class="example-scroll-behavior-shrink" style="height: 160px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`

**Example: Shrink and Add Shadow on Scroll**

\`\`\`html,example,expandable,playgroundId=426
<div style="position: relative;overflow: hidden">
  <mdui-top-app-bar
    variant="medium"
    scroll-behavior="shrink elevate"
    scroll-target=".example-scroll-behavior-shrink-elevate"
  >
    <mdui-button-icon icon="menu"></mdui-button-icon>
    <mdui-top-app-bar-title>Title</mdui-top-app-bar-title>
    <div style="flex-grow: 1"></div>
    <mdui-button-icon icon="more_vert"></mdui-button-icon>
  </mdui-top-app-bar>

  <div class="example-scroll-behavior-shrink-elevate" style="height: 160px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`

### Expanded State Text {#label-large}

For a top app bar with \`variant\` set to \`medium\` or \`large\`, and \`scroll-behavior\` set to \`shrink\`, you can use the \`label-large\` slot within the \`<mdui-top-app-bar-title>\` component to specify the text displayed in the expanded state.

\`\`\`html,example,expandable,playgroundId=427
<div style="position: relative;overflow: hidden">
  <mdui-top-app-bar
    variant="medium"
    scroll-behavior="shrink elevate"
    scroll-target=".example-label-large-slot"
  >
    <mdui-button-icon icon="menu"></mdui-button-icon>
    <mdui-top-app-bar-title>
      This is the collapsed state title
      <span slot="label-large">This is the expanded state title</span>
    </mdui-top-app-bar-title>
    <div style="flex-grow: 1"></div>
    <mdui-button-icon icon="more_vert"></mdui-button-icon>
  </mdui-top-app-bar>

  <div class="example-label-large-slot" style="height: 160px;overflow: auto;">
    <div style="height: 1000px"></div>
  </div>
</div>
\`\`\`
`,F=`# Integrate with Angular

To use mdui in Angular, first complete the [installation](/en/docs/2/getting-started/installation#npm). Then add the configuration below.

## Configuration {#configuration}

First, enable Web Components in Angular by adding the \`CUSTOM_ELEMENTS_SCHEMA\` to the \`schemas\` array in your module.

\`\`\`js
import { BrowserModule } from '@angular/platform-browser';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}
\`\`\`

Once this is set up, you can import mdui components into your Angular component code.

\`\`\`js
import { Dialog } from 'mdui/components/dialog.js';

@Component({
  selector: 'app-dialog-example',
  template: \`<div id="page">
    <button (click)="openDialog()">Open Dialog</button>
    <mdui-dialog #dialog headline="Dialog Title">Dialog Content</mdui-dialog>
  </div>\`
})
export class DialogExampleComponent implements OnInit {

  // Use @ViewChild to get a reference to the #dialog element
  @ViewChild('dialog')
  dialog?: ElementRef<Dialog>;

  ...

  constructor(...) {
  }

  ngOnInit() {
  }

  ...

  openDialog() {
    // Use nativeElement to access the mdui component
    this.dialog?.nativeElement.open = true;
  }
}
\`\`\`
`,R=`# Integrate with Other Frameworks

mdui is built with browser-native Web Components, making it compatible with all web frameworks. Here are a few ways to use mdui with popular frameworks.

## Aurelia {#Aurelia}

After completing the [installation](/en/docs/2/getting-started/installation#npm) of mdui, you'll need to install and configure an additional package (Aurelia 2 only):

\`\`\`bash
npm install aurelia-mdui --save
\`\`\`

Then connect it to your application:

\`\`\`typescript
import { MduiWebTask } from 'aurelia-mdui';

Aurelia.register(MduiWebTask).app(MyApp).start();
\`\`\`

**Notes**

Report bugs at [https://github.com/mreiche/aurelia-mdui](https://github.com/mreiche/aurelia-mdui)

## WebCell {#WebCell}

To integrate mdui with [WebCell](https://web-cell.dev/), start by following the steps on the [installation](/en/docs/2/getting-started/installation#npm) page. Web Components, TypeScript, and JSX support are first-class and available out of the box.

Or you can create a new project with [the official GitHub template repository](https://github.com/EasyWebApp/WebCell-mobile) with [one click](https://github.com/new?template_name=WebCell-mobile&template_owner=EasyWebApp).
`,W=`# Integrate with React

To integrate mdui with React, start by following the steps on the [installation](/en/docs/2/getting-started/installation#npm) page.

## Notes {#notes}

When using mdui in a React environment, keep a few things in mind. These considerations come from the general constraints of Web Components and are not specific to mdui.

### Event Binding {#event-binding}

React does not natively support custom events. Therefore, to use events provided by mdui components, you need to obtain a reference to the component using the \`ref\` attribute. That reference can then be used to add event listeners.

Here's an example of handling mdui component events in React:

\`\`\`js
import { useEffect, useRef } from 'react';
import 'mdui/mdui.css';
import 'mdui/components/switch.js';

function App() {
  const switchRef = useRef(null);

  useEffect(() => {
    const handleToggle = () => {
      console.log('switch is toggled');
    };

    switchRef.current.addEventListener('change', handleToggle);

    return () => {
      switchRef.current.removeEventListener('change', handleToggle);
    };
  }, []);

  return <mdui-switch ref={switchRef}></mdui-switch>;
}

export default App;
\`\`\`

### TypeScript Type Declarations for JSX {#jsx-typescript}

If you're using mdui in TypeScript files (.tsx), it's important to include TypeScript type declarations. You can do this by importing mdui's type declaration files into your project's .d.ts file:

\`\`\`ts
/// <reference types="mdui/jsx.en.d.ts" />
\`\`\`
`,G=`# Integrate with Vue

After [installing mdui](/en/docs/2/getting-started/installation#npm) in Vue, you'll need to make a few additional changes.

## Configuration {#configuration}

To prevent Vue from interpreting mdui components as Vue components, you'll need to adjust the \`compilerOptions.isCustomElement\` option in \`vite.config.js\`:

\`\`\`js
// vite.config.js
import vue from '@vitejs/plugin-vue';

export default {
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Treat all tags starting with mdui- as mdui components
          isCustomElement: (tag) => tag.startsWith('mdui-'),
        },
      },
    }),
  ],
};
\`\`\`

For more information, please refer to the [Vue official documentation](https://vuejs.org/guide/extras/web-components.html#using-custom-elements-in-vue).

## Notes {#notes}

### Two-way Data Binding {#data-binding}

The \`v-model\` directive cannot be used for two-way data binding with mdui components. Instead, you'll need to manually manage data binding and updates. For example:

\`\`\`html
<mdui-text-field
  :value="name"
  @input="name = $event.target.value"
></mdui-text-field>
\`\`\`

### eslint Configuration {#eslint}

If you're using [\`eslint-plugin-vue\`](https://www.npmjs.com/package/eslint-plugin-vue), you'll need to add the following rule to your \`.eslintrc.js\`:

\`\`\`js
rules: {
  'vue/no-deprecated-slot-attribute': 'off'
}
\`\`\`
`,J=`# alert Function

The \`alert\` function wraps the [\`<mdui-dialog>\`](/en/docs/2/components/dialog) component, replaces the native \`window.alert\` function, and lets you create alert dialogs without writing any HTML.

## Usage {#usage}

Import the function:

\`\`\`js
import { alert } from 'mdui/functions/alert.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=429
<mdui-button class="example-button">open</mdui-button>

<script type="module">
  import { alert } from "mdui/functions/alert.js";

  const button = document.querySelector(".example-button");

  button.addEventListener("click", () => {
    alert({
      headline: "Alert Title",
      description: "Alert description",
      confirmText: "OK",
      onConfirm: () => console.log("confirmed"),
    });
  });
<\/script>
\`\`\`

## API {#api}

<pre><code class="nohighlight">alert(options: <a href="#api-options">Options</a>): Promise&lt;void&gt;</code></pre>

The \`alert\` function takes an [Options](#api-options) object and returns a Promise. The Promise resolves when the confirm button closes the dialog and rejects if the dialog is closed any other way.

### Options {#api-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-headline">
      <td><a href="#options-headline"><code>headline</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The title of the dialog.</td>
    </tr>
    <tr id="options-description">
      <td><a href="#options-description"><code>description</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The description of the dialog.</td>
    </tr>
    <tr id="options-icon">
      <td><a href="#options-icon"><code>icon</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The Material Icons name displayed at the top of the dialog.</td>
    </tr>
    <tr id="options-closeOnEsc">
      <td><a href="#options-closeOnEsc"><code>closeOnEsc</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by pressing the Esc key. If set to <code>true</code>, the dialog closes when the Esc key is pressed.</td>
    </tr>
    <tr id="options-closeOnOverlayClick">
      <td><a href="#options-closeOnOverlayClick"><code>closeOnOverlayClick</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by clicking on the overlay.</td>
    </tr>
    <tr id="options-confirmText">
      <td><a href="#options-confirmText"><code>confirmText</code></a></td>
      <td><code>string</code></td>
      <td><code>OK</code></td>
    </tr>
    <tr>
      <td colspan="3">The text for the confirm button.</td>
    </tr>
    <tr id="options-queue">
      <td><a href="#options-queue"><code>queue</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The queue name.</p>
        <p>Queues are disabled by default. If this function is called multiple times, multiple dialogs will appear simultaneously.</p>
        <p>If you provide a queue name, dialogs with the same name open one after another.</p>
        <p>The <a href="/en/docs/2/functions/dialog"><code>dialog()</code></a>, <code>alert()</code>, <a href="/en/docs/2/functions/confirm"><code>confirm()</code></a>, and <a href="/en/docs/2/functions/prompt"><code>prompt()</code></a> functions share the same queue if their queue names match.</p>
      </td>
    </tr>
    <tr id="options-onConfirm">
      <td><a href="#options-onConfirm"><code>onConfirm</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void | boolean | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the confirm button is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
        <p>By default, clicking the confirm button closes the dialog. If the return value is <code>false</code>, the dialog remains open. If the return value is a promise, the dialog closes after the promise resolves.</p>
      </td>
    </tr>
    <tr id="options-onOpen">
      <td><a href="#options-onOpen"><code>onOpen</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to open.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOpened">
      <td><a href="#options-onOpened"><code>onOpened</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's open animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClose">
      <td><a href="#options-onClose"><code>onClose</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to close.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClosed">
      <td><a href="#options-onClosed"><code>onClosed</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's close animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOverlayClick">
      <td><a href="#options-onOverlayClick"><code>onOverlayClick</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the overlay is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
  </tbody>
</table>
`,N=`# breakpoint Function

The \`breakpoint\` function checks the current page width against responsive breakpoints.

mdui provides six breakpoints: \`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, and \`xxl\`. Default values are listed on the [Design Tokens](/en/docs/2/styles/design-tokens#breakpoint) page. This function lets you check whether the current page width is above, below, equal to, or different from a specified breakpoint, or within a specified range.

## Usage {#usage}

Import the function:

\`\`\`js
import { breakpoint } from 'mdui/functions/breakpoint.js';
\`\`\`

Example:

\`\`\`js
const breakpointCondition = breakpoint();

// Check if the current page breakpoint is greater than 'sm'
breakpointCondition.up('sm');

// Check if the current page breakpoint is less than 'lg'
breakpointCondition.down('lg');

// Check if the current page breakpoint is equal to 'md'
breakpointCondition.only('md');

// Check if the current page breakpoint is not equal to 'xl'
breakpointCondition.not('xl');

// Check if the current page breakpoint is between 'sm' and 'lg'
breakpointCondition.between('sm', 'lg');
\`\`\`

## API {#api}

<pre><code class="nohighlight">breakpoint(width?: number | string | HTMLElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;): <a href="#api-breakpointCondition">breakpointCondition</a></code></pre>

This function returns a [\`breakpointCondition\`](#api-breakpointCondition) object. Its behavior depends on the type of argument you pass:

- If no parameter is passed, it returns the \`breakpointCondition\` for the current page width.
- If a number is passed, it returns the \`breakpointCondition\` for the specified width.
- If a CSS selector is passed, it returns the \`breakpointCondition\` for the width of the corresponding element.
- If an HTML element is passed, it returns the \`breakpointCondition\` for the width of the specified element.
- If a [JQ object](/en/docs/2/functions/jq) is passed, it returns the \`breakpointCondition\` for the width of the element within the JQ object.

### Breakpoint {#api-Breakpoint}

\`\`\`ts
type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
\`\`\`

### breakpointCondition {#api-breakpointCondition}

<pre><code class="nohighlight">{
  /**
   * Checks if the current width is greater than the specified breakpoint.
   */
  up(breakpoint: <a href="#api-Breakpoint">Breakpoint</a>): boolean;

  /**
   * Checks if the current width is less than the specified breakpoint.
   */
  down(breakpoint: <a href="#api-Breakpoint">Breakpoint</a>): boolean;

  /**
   * Checks if the current width is equal to the specified breakpoint.
   */
  only(breakpoint: <a href="#api-Breakpoint">Breakpoint</a>): boolean;

  /**
   * Checks if the current width is not equal to the specified breakpoint.
   */
  not(breakpoint: <a href="#api-Breakpoint">Breakpoint</a>): boolean;

  /**
   * Checks if the current width is between the specified breakpoints.
   */
  between(startBreakpoint: <a href="#api-Breakpoint">Breakpoint</a>, endBreakpoint: <a href="#api-Breakpoint">Breakpoint</a>): boolean;
}</code></pre>
`,V=`# confirm Function

The \`confirm\` function wraps the [\`<mdui-dialog>\`](/en/docs/2/components/dialog) component and replaces the native \`window.confirm\` function. With this function, you can open a confirmation dialog without writing any HTML.

## Usage {#usage}

Import the function:

\`\`\`js
import { confirm } from 'mdui/functions/confirm.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=430
<mdui-button class="example-button">open</mdui-button>

<script type="module">
  import { confirm } from "mdui/functions/confirm.js";

  const button = document.querySelector(".example-button");

  button.addEventListener("click", () => {
    confirm({
      headline: "Confirm Title",
      description: "Confirm description",
      confirmText: "OK",
      cancelText: "Cancel",
      onConfirm: () => console.log("confirmed"),
      onCancel: () => console.log("canceled"),
    });
  });
<\/script>
\`\`\`

## API {#api}

<pre><code class="nohighlight">confirm(options: <a href="#api-options">Options</a>): Promise&lt;void&gt;</code></pre>

The function takes an [Options](#api-options) object and returns a Promise. If the dialog is closed by clicking the confirm button, the Promise resolves. If the dialog is closed in any other way, the Promise is rejected.

### Options {#api-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-headline">
      <td><a href="#options-headline"><code>headline</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The title of the dialog.</td>
    </tr>
    <tr id="options-description">
      <td><a href="#options-description"><code>description</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The description of the dialog.</td>
    </tr>
    <tr id="options-icon">
      <td><a href="#options-icon"><code>icon</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The Material Icons name displayed at the top of the dialog.</td>
    </tr>
    <tr id="options-closeOnEsc">
      <td><a href="#options-closeOnEsc"><code>closeOnEsc</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by pressing the Esc key. If set to <code>true</code>, the dialog closes when the Esc key is pressed.</td>
    </tr>
    <tr id="options-closeOnOverlayClick">
      <td><a href="#options-closeOnOverlayClick"><code>closeOnOverlayClick</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by clicking on the overlay.</td>
    </tr>
    <tr id="options-confirmText">
      <td><a href="#options-confirmText"><code>confirmText</code></a></td>
      <td><code>string</code></td>
      <td><code>OK</code></td>
    </tr>
    <tr>
      <td colspan="3">The text for the confirm button.</td>
    </tr>
    <tr id="options-cancelText">
      <td><a href="#options-cancelText"><code>cancelText</code></a></td>
      <td><code>string</code></td>
      <td><code>Cancel</code></td>
    </tr>
    <tr>
      <td colspan="3">The text for the cancel button.</td>
    </tr>
    <tr id="options-stackedActions">
      <td><a href="#options-stackedActions"><code>stackedActions</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether to stack the bottom action buttons vertically.</td>
    </tr>
    <tr id="options-queue">
      <td><a href="#options-queue"><code>queue</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The queue name.</p>
        <p>Queues are disabled by default. If this function is called multiple times, multiple dialogs will appear simultaneously.</p>
        <p>If you provide a queue name, dialogs with the same name open one after another.</p>
        <p>The <a href="/en/docs/2/functions/dialog"><code>dialog()</code></a>, <a href="/en/docs/2/functions/alert"><code>alert()</code></a>, <code>confirm()</code>, and <a href="/en/docs/2/functions/prompt"><code>prompt()</code></a> functions share the same queue if their queue names match.</p>
      </td>
    </tr>
    <tr id="options-onConfirm">
      <td><a href="#options-onConfirm"><code>onConfirm</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void | boolean | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the confirm button is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
        <p>By default, clicking the confirm button closes the dialog. If the return value is <code>false</code>, the dialog remains open. If the return value is a promise, the dialog closes after the promise resolves.</p>
      </td>
    </tr>
    <tr id="options-onCancel">
      <td><a href="#options-onCancel"><code>onCancel</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void | boolean | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the cancel button is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
        <p>By default, clicking the cancel button closes the dialog. If the return value is <code>false</code>, the dialog remains open. If the return value is a promise, the dialog closes after the promise resolves.</p>
      </td>
    </tr>
    <tr id="options-onOpen">
      <td><a href="#options-onOpen"><code>onOpen</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to open.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOpened">
      <td><a href="#options-onOpened"><code>onOpened</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's open animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClose">
      <td><a href="#options-onClose"><code>onClose</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to close.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClosed">
      <td><a href="#options-onClosed"><code>onClosed</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's close animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOverlayClick">
      <td><a href="#options-onOverlayClick"><code>onOverlayClick</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the overlay is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
  </tbody>
</table>
`,Q=`# dialog Function

The \`dialog\` function wraps the [\`<mdui-dialog>\`](/en/docs/2/components/dialog) component. It provides a convenient way to open a dialog without writing any HTML.

## Usage {#usage}

Import the function:

\`\`\`js
import { dialog } from 'mdui/functions/dialog.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=428
<mdui-button class="example-button">open</mdui-button>

<script type="module">
  import { dialog } from "mdui/functions/dialog.js";

  const button = document.querySelector(".example-button");

  button.addEventListener("click", () => {
    dialog({
      headline: "Dialog Title",
      description: "Dialog description",
      actions: [
        {
          text: "Cancel",
        },
        {
          text: "OK",
          onClick: () => {
            console.log("confirmed");
            return false;
          },
        }
      ]
    });
  });
<\/script>
\`\`\`

## API {#api}

<pre><code class="nohighlight">dialog(options: <a href="#api-options">Options</a>): <a href="/en/docs/2/components/dialog">Dialog</a></code></pre>

The \`dialog\` function takes an [Options](#api-options) object and returns the [\`<mdui-dialog>\`](/en/docs/2/components/dialog) instance.

### Options {#api-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-headline">
      <td><a href="#options-headline"><code>headline</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The title of the dialog.</td>
    </tr>
    <tr id="options-description">
      <td><a href="#options-description"><code>description</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The description of the dialog.</td>
    </tr>
    <tr id="options-body">
      <td><a href="#options-body"><code>body</code></a></td>
      <td><code>string</code> | <code>HTMLElement</code> | <code><a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The content of the dialog's body, accepts HTML string, DOM element, or a <a href="/en/docs/2/functions/jq">JQ object</a>.</td>
    </tr>
    <tr id="options-icon">
      <td><a href="#options-icon"><code>icon</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The Material Icons name displayed at the top of the dialog.</td>
    </tr>
    <tr id="options-closeOnEsc">
      <td><a href="#options-closeOnEsc"><code>closeOnEsc</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by pressing the Esc key. If set to <code>true</code>, the dialog closes when the Esc key is pressed.</td>
    </tr>
    <tr id="options-closeOnOverlayClick">
      <td><a href="#options-closeOnOverlayClick"><code>closeOnOverlayClick</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by clicking on the overlay.</td>
    </tr>
    <tr id="options-actions">
      <td><a href="#options-actions"><code>actions</code></a></td>
      <td><code><a href="#api-action">Action</a>[]</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The array of bottom action buttons.</td>
    </tr>
    <tr id="options-stackedActions">
      <td><a href="#options-stackedActions"><code>stackedActions</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether to stack the bottom action buttons vertically.</td>
    </tr>
    <tr id="options-queue">
      <td><a href="#options-queue"><code>queue</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The queue name.</p>
        <p>Queues are disabled by default. If this function is called multiple times, multiple dialogs will appear simultaneously.</p>
        <p>If you provide a queue name, dialogs with the same name open one after another.</p>
        <p>The <code>dialog()</code>, <a href="/en/docs/2/functions/alert"><code>alert()</code></a>, <a href="/en/docs/2/functions/confirm"><code>confirm()</code></a>, and <a href="/en/docs/2/functions/prompt"><code>prompt()</code></a> functions share the same queue if their queue names match.</p>
      </td>
    </tr>
    <tr id="options-onOpen">
      <td><a href="#options-onOpen"><code>onOpen</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to open.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOpened">
      <td><a href="#options-onOpened"><code>onOpened</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's open animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClose">
      <td><a href="#options-onClose"><code>onClose</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to close.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClosed">
      <td><a href="#options-onClosed"><code>onClosed</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's close animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOverlayClick">
      <td><a href="#options-onOverlayClick"><code>onOverlayClick</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the overlay is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
  </tbody>
</table>

### Action {#api-action}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="action-text">
      <td><a href="#action-text"><code>text</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">Button text.</td>
    </tr>
    <tr id="action-onClick">
      <td><a href="#action-onClick"><code>onClick</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void | boolean | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the button is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
        <p>By default, clicking the button closes the dialog. If the return value is <code>false</code>, the dialog remains open. If the return value is a promise, the dialog closes after the promise resolves.</p>
      </td>
    </tr>
  </tbody>
</table>
`,Y=`# getColorFromImage Function

The \`getColorFromImage\` function extracts the dominant color from an image. You can use the extracted color with the [\`setColorScheme\`](/en/docs/2/functions/setColorScheme) function to create [dynamic color](/en/docs/2/styles/dynamic-color) schemes.

Google Material Color Utilities handles quantization and ranking. The candidate API and sampling limit are implemented in hybrid-mdui. [Implementation sources](/en/docs/2/styles/dynamic-color#sources)

## Usage {#usage}

Import the function:

\`\`\`js
import { getColorFromImage } from 'mdui/functions/getColorFromImage.js';
\`\`\`

Example:

\`\`\`js
const image = new Image();
image.src = 'demo.png';

getColorFromImage(image).then((color) => {
  console.log(color);
});
\`\`\`

## API {#api}

<pre><code class="nohighlight">getColorFromImage(image: string | HTMLImageElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLImageElement&gt;): Promise&lt;string&gt;</code></pre>

This function takes a CSS selector for an \`<img>\` element, an \`HTMLImageElement\` object, or a [JQ object](/en/docs/2/functions/jq) representing an \`<img>\` element as its parameter.

It returns a Promise that resolves to the hexadecimal color value of the dominant color in the image (e.g., \`#ff0000\`).

### Extract multiple candidates {#candidates}

Omit options for a single hex string. Pass \`ImageColorOptions\` for a \`Promise<string[]>\` ranked by suitability for theming. Celebi quantizes up to 128 colors. Score selects candidates using chroma, population and hue separation.

- \`desired\` is a required positive integer. The result may contain fewer colors.
- \`filter\` defaults to \`true\`, excluding low-chroma and low-population colors.
- \`fallbackColor\` defaults to \`#4285f4\` when no suitable color remains.
- \`maxPixels\` optionally limits the number of sampled pixels to a positive integer. The default uses the original resolution.

Only fully opaque pixels count. Use \`data-area="x,y,width,height"\` for a region in source pixels. For remote images set \`crossOrigin\` before \`src\` and use an image server that permits CORS.

\`\`\`js
import { getColorFromImage, setColorScheme } from 'mdui';

const [seed, secondaryColor] = await getColorFromImage('#wallpaper', {
  desired: 2,
  maxPixels: 65536,
});
setColorScheme(seed, { variant: 'cmf', secondaryColor });
\`\`\`
`,X=`# getLocale Function

The \`getLocale\` function returns the current locale code. For more details, see [Localization](/en/docs/2/getting-started/localization).

## Usage {#usage}

Import the function:

\`\`\`js
import { getLocale } from 'mdui/functions/getLocale.js';
\`\`\`

Example:

\`\`\`js
// Get the current locale code
getLocale();
\`\`\`

## API {#api}

\`\`\`ts
getLocale(): LocaleCode
\`\`\`

This function returns a locale code. See [Supported Languages](/en/docs/2/getting-started/localization#languages) for the full list of supported locales.
`,K=`# getTheme Function

The \`getTheme\` function returns the current theme applied to the page or a specific element.

The available themes are \`light\`, \`dark\`, and \`auto\`. For more information, see the [Dark Mode](/en/docs/2/styles/dark-mode) section.

## Usage {#usage}

Import the function:

\`\`\`js
import { getTheme } from 'mdui/functions/getTheme.js';
\`\`\`

Example:

\`\`\`js
// Get the theme on <html>
getTheme();

// Get the theme on an element with class="element"
getTheme('.element');

// Get the theme on a specified DOM element
const element = document.querySelector('.element');
getTheme(element);
\`\`\`

## API {#api}

<pre><code class="nohighlight">getTheme(target?: string | HTMLElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;): 'light' | 'dark' | 'auto'</code></pre>

This function retrieves the theme of a specified element. The target can be a CSS selector, a DOM element, or a [JQ object](/en/docs/2/functions/jq). If no target is provided, it defaults to the \`<html>\` element.

The function returns \`light\`, \`dark\`, or \`auto\`. If no theme is set on the element, it defaults to \`light\`.
`,Z=`# JavaScript Library

mdui includes a lightweight JavaScript utility library that provides a jQuery-like API with chainable calls at only a fraction of jQuery's size.

Import the function:

\`\`\`js
import { $ } from 'mdui/jq.js';
\`\`\`

## Core {#api-core}

### \`$()\` {#dollar}

This function has several uses:

Pass a CSS selector to get a JQ object containing the matching elements.

\`\`\`js
$('.box');
\`\`\`

Pass a DOM element, an array, a NodeList, or a JQ object to get a JQ object containing the specified elements.

\`\`\`js
$(document);
\`\`\`

Pass an HTML string to create a JQ object containing the DOM elements created from the HTML.

\`\`\`js
$(\`<div id="wrapper">
  <span id="inner"></span>
</div>\`);
\`\`\`

Pass a function to be called when the DOM is fully loaded.

\`\`\`js
$(function () {
  console.log('DOM Loaded');
});
\`\`\`

## Extension {#api-extend}

### \`$.extend()\` {#d-extend}

Passing a single object merges its properties into the \`$\` object, effectively adding new functionality to the \`$\` namespace.

\`\`\`js
$.extend({
  customFunc: function () {},
});

// Now you can call the custom method like this
$.customFunc();
\`\`\`

Passing two or more objects merges all properties from each object into the first one. The merged object is returned. Note that properties with a value of \`undefined\` are not merged.

\`\`\`js
const object = $.extend({ key1: val1 }, { key2: val2 }, { key3: val3 });

// Both the first object and the returned value are now { key1: val1, key2: val2, key3: val3 }
\`\`\`

### \`$.fn.extend()\` {#fn-extend}

This method extends the prototype chain of \`$\`, adding new methods.

\`\`\`js
$.fn.extend({
  customFunc: function () {},
});

// Now you can use the extended method like this
$(document).customFunc();
\`\`\`

## URL {#api-url}

### \`$.param()\` {#d-param}

This method serializes an array or an object into a string that can be used as a URL query string.

\`\`\`js
$.param({ width: 1680, height: 1050 });
// width=1680&height=1050

$.param({ foo: { one: 1, two: 2 } });
// foo[one]=1&foo[two]=2

$.param({ ids: [1, 2, 3] });
// ids[]=1&ids[]=2&ids[]=3
\`\`\`

If the parameter passed is an array, it should be in the format returned by the [\`.serializeArray()\`](#serializeArray) method.

\`\`\`js
$.param([
  { name: 'name', value: 'mdui' },
  { name: 'password', value: '123456' },
]);
// name=mdui&password=123456
\`\`\`

## Array and Object Operations {#api-array}

### \`$.each()\` {#d-each}

This method iterates over an array or object. It returns the first parameter, which is the array or object being traversed.

The callback function's first parameter is the index for arrays or the key for objects. The second parameter is the value at the corresponding position.

The \`this\` keyword in the callback function refers to the current value. If the callback function returns \`false\`, the iteration stops.

\`\`\`js
// Iterate over an array
$.each(['a', 'b', 'c'], function (index, value) {
  console.log(index + ':' + value);
});

// Result:
// 0:a
// 1:b
// 2:c
\`\`\`

\`\`\`js
// Iterate over an object
$.each({ name: 'mdui', lang: 'zh' }, function (key, value) {
  console.log(key + ':' + value);
});

// Result:
// name:mdui
// lang:zh
\`\`\`

### \`$.merge()\` {#d-merge}

This method appends the elements of the second array to the first array and returns the merged array.

\`\`\`js
const first = ['a', 'b', 'c'];
const second = ['c', 'd', 'e'];
const result = $.merge(first, second);

console.log(first); // ['a', 'b', 'c', 'c', 'd', 'e']
console.log(result); // ['a', 'b', 'c', 'c', 'd', 'e']
\`\`\`

### \`$.unique()\` {#d-unique}

This method removes duplicate elements from an array.

\`\`\`js
const result = $.unique([1, 2, 12, 3, 2, 1, 2, 1, 1, 1, 1]);
console.log(result); // [1, 2, 12, 3]
\`\`\`

### \`$.map()\` {#d-map}

This method iterates over an array or object, applying a function to each element, and returns a new array composed of the function's return values.

The callback function's first parameter is the current element's value, and the second parameter is the index for arrays or the key for objects.

The callback function can return any value. If it returns an array, the array will be flattened. If it returns \`null\` or \`undefined\`, the value will be ignored. The \`this\` keyword inside the function refers to the global window object.

\`\`\`js
// Iterate over an array
const result = $.map(['a', 'b', 'c'], function (value, index) {
  return index + value;
});
console.log(result); // ['0a', '1b', '2c']
\`\`\`

\`\`\`js
// When the callback function returns an array, it will be flattened
const result = $.map([1, 2, 3], function (value, index) {
  return [value, value + 1];
});
console.log(result); // [1, 2, 2, 3, 3, 4]
\`\`\`

\`\`\`js
// Iterate over an object
const result = $.map(
  { name: 'mdui', password: '123456' },
  function (value, key) {
    return key + ':' + value;
  },
);
console.log(result); // ['name:mdui', 'password:123456']
\`\`\`

### \`$.contains()\` {#d-contains}

This method checks if a parent node contains a child node, returning a boolean value.

\`\`\`js
$.contains(document, document.body); // true
$.contains(document.body, document); // false
\`\`\`

## Data Type Checking {#api-type}

### \`.is()\` {#is}

This method checks if at least one element in the collection matches the specified parameter. It returns a boolean value.

The parameter can be a CSS selector, a DOM element, an array of DOM elements, a JQ object, or a function.

When the parameter is a function, it takes the index and current element as arguments. \`this\` refers to the current element. The function should return \`true\` if the element matches, and \`false\` otherwise.

\`\`\`js
$('.box').is('.box'); // true
$('.box').is('.boxss'); // false
$('.box').is($('.box')[0]); // true
\`\`\`

\`\`\`js
// Using a function for comparison
$(document).is(function (index, element) {
  return element === document;
});
// true
\`\`\`

## Object Access {#api-object}

### \`.length\` {#length}

This property returns the number of elements in the current collection.

\`\`\`js
$('body').length; // 1
\`\`\`

### \`.each()\` {#each}

This method iterates over the current collection, executing a function for each element. The iteration stops if the function returns \`false\`.

The function's first parameter is the element's index, and the second is the current element. \`this\` refers to the current element.

\`\`\`js
$('img').each(function (index, element) {
  this.src = 'test' + index + '.jpg';
});
\`\`\`

### \`.map()\` {#map}

This method iterates over the current collection, executing a function for each element. It returns a new collection composed of the function's return values.

The function can return a single value or an array. If it returns an array, the elements are added to the new collection. \`null\` or \`undefined\` returns are ignored.

The function's first parameter is the element's index, and the second is the current element. \`this\` refers to the current element.

\`\`\`js
const result = $('input.checked').map(function (i, element) {
  return element.value;
});

// result is a JQ object of values from matching elements
\`\`\`

### \`.eq()\` {#eq}

This method returns a collection containing only the element at the specified index.

\`\`\`js
$('div').eq(0); // Returns a collection with the first div
$('div').eq(-1); // Returns a collection with the last div
$('div').eq(-2); // Returns a collection with the second-to-last div
\`\`\`

### \`.first()\` {#first}

This method returns a collection containing only the first element of the current collection.

\`\`\`js
$('div').first(); // Returns a collection with the first div
\`\`\`

### \`.last()\` {#last}

This method returns a collection containing only the last element of the current collection.

\`\`\`js
$('div').last(); // Returns a collection with the last div
\`\`\`

### \`.get()\` {#get}

This method returns the element at the specified index. If no parameter is passed, it returns an array of all elements in the collection.

\`\`\`js
$('div').get(); // Returns an array of all div elements
$('div').get(0); // Returns the first div element
$('div').get(-1); // Returns the last div element
\`\`\`

### \`.index()\` {#index}

This method returns the index of the first element in the current collection relative to its sibling elements if no parameter is passed.

If a CSS selector is passed as a parameter, it returns the index relative to the elements matched by the selector.

If a DOM element is passed as a parameter, it returns the index of that element within the current collection.

If a JQ object is passed as a parameter, it returns the index of the first element in the object within the current collection.

\`\`\`html
<div id="child">
  <div id="child1"></div>
  <div id="child2"></div>
  <div id="child3"></div>
  <div id="child4"></div>
</div>
\`\`\`

\`\`\`js
$('#child3').index(); // 2
$('#child3').index('#child div'); // 2
$('#child div').index($('#child3').get(0)); // 2
\`\`\`

### \`.slice()\` {#slice}

This method returns a subset of the current collection.

The first parameter is the start position, and the second is the end position (exclusive). If the second parameter is omitted, the method includes all elements from the start position to the end of the collection.

\`\`\`js
// Returns all elements from the third position (inclusive) onwards
$('div').slice(3);

// Returns elements from the third to the fifth position (inclusive of the third, exclusive of the fifth)
$('div').slice(3, 5);
\`\`\`

### \`.filter()\` {#filter}

This method filters the current collection based on the specified criteria. The parameter can be a CSS selector, a DOM element, an array of DOM elements, or a callback function that returns a boolean.

When the parameter is a callback, it takes the index of the element and the current element as arguments. \`this\` refers to the current element. If the function returns \`true\`, the element is included in the result; if \`false\`, it's excluded.

\`\`\`js
// Filters all div elements that contain the class .box
$('div').filter('.box');

// Filters all selected options
$('#select option').filter(function (index, element) {
  return element.selected;
});
\`\`\`

### \`.not()\` {#not}

This method excludes elements from the current collection that match the specified criteria.

The parameter can be a CSS selector, a DOM element, an array of DOM elements, a JQ object, or a callback function returning a boolean.

When the parameter is a callback, the function's first parameter is the index of the element, the second is the current element, and \`this\` refers to the current element. If the function returns \`true\`, the element is excluded; if \`false\`, it's included.

\`\`\`js
// Exclude all div elements that contain the class .box
$('div').not('.box');

// Exclude all unselected options
$('#select option').not(function (index, element) {
  return element.selected;
});
\`\`\`

## CSS Classes {#api-css}

### \`.hasClass()\` {#hasClass}

This method checks if the first element in the collection has the specified CSS class.

\`\`\`js
// Returns true if the first div has the class .item
$('div').hasClass('item');
\`\`\`

### \`.addClass()\` {#addClass}

This method adds CSS classes to each element in the collection. You can add multiple class names by separating them with spaces.

The parameter can be a string or a callback function that returns a CSS class name. The callback function's first parameter is the element's index, the second is the existing CSS class name, and \`this\` refers to the current element.

\`\`\`js
// Adds .item to all div elements
$('div').addClass('item');

// Adds .item1 and .item2 to all div elements
$('div').addClass('item1 item2');

// Adds CSS classes returned by the callback function to all div elements
$('div').addClass(function (index, currentClassName) {
  return currentClassName + '-' + index;
});
\`\`\`

### \`.removeClass()\` {#removeClass}

This method removes specified CSS classes from each element in the collection. You can remove multiple class names by separating them with spaces.

The parameter can be a string or a callback function that returns a CSS class name. The callback function's first parameter is the element's index, the second is the existing CSS class name, and \`this\` refers to the current element.

If no parameter is passed, it will remove the \`class\` attribute from the elements.

\`\`\`js
// Removes .item from all div elements
$('div').removeClass('item');

// Removes .item1 and .item2 from all div elements
$('div').removeClass('item1 item2');

// Removes CSS classes returned by the callback function from all div elements
$('div').removeClass(function (index, currentClassName) {
  return 'item';
});
\`\`\`

### \`.toggleClass()\` {#toggleClass}

This method toggles CSS classes for each element in the collection. If a class exists, it's removed; if it doesn't exist, it's added. You can toggle multiple class names by separating them with spaces.

The parameter can be a string or a callback function that returns a CSS class name. The callback function's first parameter is the element's index, the second is the existing CSS class name, and \`this\` refers to the current element.

\`\`\`js
// Toggles .item on all div elements
$('div').toggleClass('item');

// Toggles .item1 and .item2 on all div elements
$('div').toggleClass('item1 item2');

// Toggles CSS classes returned by the callback function on all div elements
$('div').toggleClass(function (index, currentClassName) {
  return 'item';
});
\`\`\`

## Element Properties {#api-attr}

### \`.prop()\` {#prop}

This method retrieves the JavaScript property value of the first element in the collection.

\`\`\`js
// Get the 'checked' property value of the first input element
$('input').prop('checked');
\`\`\`

This method can also set JavaScript property values for all elements in the collection.

The property value can be any type, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing property value, and \`this\` refers to the current element.

If the property value or the callback function's return value is \`undefined\`, the original property remains unchanged.

\`\`\`js
// Set the 'checked' property to true for all input elements
$('input').prop('checked', true);

// Toggle the 'checked' property for all input elements
$('input').prop('checked', function (index, oldPropValue) {
  return true;
});
\`\`\`

You can also set multiple properties at once by passing an object.

\`\`\`js
// Set multiple property values for the elements
$('input').prop({
  checked: false,
  disabled: function (index, oldPropValue) {
    return true;
  },
});
\`\`\`

### \`.removeProp()\` {#removeProp}

This method removes the specified JavaScript property from all elements in the collection.

\`\`\`js
$('input').removeProp('disabled');
\`\`\`

### \`.attr()\` {#attr}

This method retrieves the HTML attribute value of the first element in the collection.

\`\`\`js
// Get the 'username' attribute value of the first div element
$('div').attr('username');
\`\`\`

This method can also set HTML attribute values for all elements in the collection.

The attribute value can be a string, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing attribute value, and \`this\` refers to the current element.

If the attribute value or the callback function's return value is \`null\`, the specified attribute will be removed. If it's \`undefined\`, the original attribute remains unchanged.

\`\`\`js
// Set the 'username' attribute to 'mdui' for all div elements
$('div').attr('username', 'mdui');

// Set the 'username' attribute to 'mdui' for all div elements
$('div').attr('username', function (index, oldAttrValue) {
  return 'mdui';
});
\`\`\`

You can also set multiple attributes at once by passing an object.

\`\`\`js
// Set multiple attribute values for all div elements
$('div').attr({
  username: 'mdui',
  lastname: function (index, oldAttrValue) {
    return 'test';
  },
});
\`\`\`

### \`.removeAttr()\` {#removeAttr}

This method removes specified attributes from all elements in the collection. Multiple attribute names can be separated by spaces.

\`\`\`js
// Remove 'username' attribute from all div elements
$('div').removeAttr('username');

// Remove 'username' and 'lastname' attributes from all div elements
$('div').removeAttr('username lastname');
\`\`\`

### \`.val()\` {#val}

This method retrieves the value of the first element in the collection.

For a \`<select multiple="multiple">\` element, it returns an array containing the values of each selected option.

\`\`\`js
// Get the value of the first selected element
$('#input').val();
\`\`\`

This method can also set values for all elements in the collection.

The value can be a string, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing value, and \`this\` refers to the current element.

For \`<input type="checkbox">\`, \`<input type="radio">\`, and \`<option>\`, the value or the return value of the callback function can be an array. In this case, the elements with values in the array will be selected, while those not in the array will be deselected.

If the value or the callback function's return value is \`undefined\`, the element's value will be set to an empty string.

\`\`\`js
// Set the value to 'mdui' for all selected elements
$('#input').val('mdui');

// Set the value to 'mdui' for all selected elements
$('#input').val(function (index, oldValue) {
  return 'mdui';
});
\`\`\`

### \`.text()\` {#text}

This method retrieves the combined text content of all elements in the collection, including their descendants.

\`\`\`js
// Get the text content of all .box elements
$('.box').text();
\`\`\`

This method can also set the text content for all elements in the collection.

The value can be a string, a number, a boolean, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing text content, and \`this\` refers to the current element.

If the value or the callback function's return value is \`undefined\`, the original text content remains unchanged.

\`\`\`js
// Set the text content for all .box elements
$('.box').text('text content');

// Set the text content using the return value of the callback function
$('.box').text(function (index, oldTextContent) {
  return 'new text content';
});
\`\`\`

### \`.html()\` {#html}

This method retrieves the HTML content of the first element in the collection.

\`\`\`js
// Get the HTML content of the first .box element
$('.box').html();
\`\`\`

This method can also set the HTML content for all elements in the collection.

The value can be an HTML string, a DOM element, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing HTML content, and \`this\` refers to the current element.

If the value or the callback function's return value is \`undefined\`, the original HTML content remains unchanged.

\`\`\`js
// Set the HTML content for all .box elements
$('.box').html('<div>new html content</div>');

// Set the HTML content using the return value of the callback function
$('.box').html(function (index, oldHTMLContent) {
  return '<div>new html content</div>';
});
\`\`\`

## Data Storage {#api-data}

### \`$.data()\` {#d-data}

This method stores or retrieves data on a specified element.

If the value is \`undefined\` when storing data, it is equivalent to reading the corresponding data on the element. For example, \`$.data(element, 'key', undefined)\` is equivalent to \`$.data(element, 'key')\`.

Note: This method does not retrieve \`data-*\` attributes on the element.

\`\`\`js
// Store data on the specified element and return the stored value
$.data(document.body, 'layout', 'dark'); // Returns 'dark'

// Store multiple data on the specified element simultaneously
$.data(document.body, {
  primary: 'indigo',
  accent: 'pink',
}); // Returns { primary: 'indigo', accent: 'pink' }

// Retrieve stored data on the specified element
$.data(document.body, 'layout'); // Returns 'dark'

// Retrieve all stored data on the specified element
$.data(document.body); // Returns { layout: 'dark', primary: 'indigo', accent: 'pink' }
\`\`\`

### \`$.removeData()\` {#d-removeData}

This method removes stored data from the specified element.

Multiple keys can be specified either as a space-separated string or as an array. If no keys are provided, all data on the element is removed.

\`\`\`js
// Remove 'name' data from the element
$.removeData(document.body, 'name');

// Remove 'name1' and 'name2' data from the element. The following two methods are equivalent:
$.removeData(document.body, 'name1 name2');
$.removeData(document.body, ['name1', 'name2']);

// Remove all stored data from the element
$.removeData(document.body);
\`\`\`

### \`.data()\` {#data}

This method retrieves or stores data on the elements in the current collection.

If the value is \`undefined\` when storing data, it will not be stored.

Note: This method includes \`data-*\` attributes on the elements when retrieving data.

\`\`\`js
// Store data on elements in the current collection
$('.box').data('layout', 'dark');

// Store multiple data on elements in the current collection simultaneously
$('.box').data({
  primary: 'indigo',
  accent: 'pink',
});

// Retrieve specified data stored on the first element in the current collection
$('.box').data('layout'); // Returns 'dark'

// Retrieve all stored data on the first element in the current collection
$('.box').data(); // Returns { layout: 'dark', primary: 'indigo', accent: 'pink' }
\`\`\`

### \`.removeData()\` {#removeData}

This method removes stored data from elements in the current collection.

Multiple keys can be specified either as a space-separated string or as an array. If no keys are provided, all data is removed.

Note: This method only removes data set by the \`.data()\` method and does not affect \`data-*\` attributes.

\`\`\`js
// Remove 'name' data from elements in the current collection
$('.box').removeData('name');

// Remove 'name1' and 'name2' data from elements in the current collection. The following two methods are equivalent:
$('.box').removeData('name1 name2');
$('.box').removeData(['name1', 'name2']);

// Remove all stored data from elements in the current collection
$('.box').removeData();
\`\`\`

## Styles {#api-style}

### \`.css()\` {#css}

This method retrieves the CSS property value of the first element in the collection.

\`\`\`js
$('.box').css('color');
\`\`\`

This method can also set the CSS property values for all elements in the collection.

The value can be a string, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing CSS property value, and \`this\` refers to the current element.

If the value or the callback function's return value is \`undefined\`, the CSS property value remains unchanged. If it's \`null\`, the corresponding CSS property is removed. If it's a number, \`px\` is automatically added as the unit unless the property doesn't support px.

\`\`\`js
// Set the 'color' CSS property value
$('.box').css('color', 'red');

// Set the 'color' CSS property value using the return value of the callback function
$('.box').css('color', function (index, oldCSSValue) {
  return 'green';
});

// Set multiple styles simultaneously by passing an object
$('.box').css({
  'background-color': 'white',
  color: function (index, oldCSSValue) {
    return 'blue';
  },
});
\`\`\`

### \`.width()\` {#width}

This method retrieves the width (in pixels) of the first element in the collection, excluding \`padding\`, \`border\`, and \`margin\`.

\`\`\`js
$('.box').width();
\`\`\`

This method can also set the width (excluding \`padding\`, \`border\`, and \`margin\`) for all elements in the collection.

The value can be a string with units, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing width, and \`this\` refers to the current element.

If the value or the callback function's return value is \`null\` or \`undefined\`, the width remains unchanged. If it's a number, \`px\` is automatically added as the unit.

\`\`\`js
// Set the width
$('.box').width('20%');

// Numeric values default to 'px' units
$('.box').width(10);

// Set the width using a callback function
$('.box').width(function (index, oldWidth) {
  return 10;
});
\`\`\`

### \`.height()\` {#height}

This method retrieves the height (in pixels) of the first element in the collection, excluding \`padding\`, \`border\`, and \`margin\`.

\`\`\`js
$('.box').height();
\`\`\`

This method can also set the height (excluding \`padding\`, \`border\`, and \`margin\`) for all elements in the collection.

The value can be a string with units, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing height, and \`this\` refers to the current element.

If the value or the callback function's return value is \`null\` or \`undefined\`, the height remains unchanged. If it's a number, \`px\` is automatically added as the unit.

\`\`\`js
// Set the height
$('.box').height('20%');

// Numeric values default to 'px' units
$('.box').height(10);

// Set the height using a callback function
$('.box').height(function (index, oldHeight) {
  return 10;
});
\`\`\`

### \`.innerWidth()\` {#innerWidth}

This method retrieves the width (in pixels) of the first element in the collection, including \`padding\` but excluding \`border\` and \`margin\`.

\`\`\`js
$('.box').innerWidth();
\`\`\`

This method can also set the width (including \`padding\` but excluding \`border\` and \`margin\`) for all elements in the collection.

The value can be a string with units, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing width, and \`this\` refers to the current element.

If the value or the callback function's return value is \`null\` or \`undefined\`, the width remains unchanged. If it's a number, \`px\` is automatically added as the unit.

\`\`\`js
// Set the width
$('.box').innerWidth('20%');

// Numeric values default to 'px' units
$('.box').innerWidth(10);

// Set the width using the return value of a callback function
$('.box').innerWidth(function (index, oldWidth) {
  return 10;
});
\`\`\`

### \`.innerHeight()\` {#innerHeight}

This method retrieves the height (in pixels) of the first element in the collection, including \`padding\` but excluding \`border\` and \`margin\`.

\`\`\`js
$('.box').innerHeight();
\`\`\`

This method can also set the height (including \`padding\`, excluding \`border\` and \`margin\`) for all elements in the collection.

The value can be a string with units, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing height, and \`this\` refers to the current element.

If the value or the callback function's return value is \`null\` or \`undefined\`, the height remains unchanged. If it's a number, \`px\` is automatically added as the unit.

\`\`\`js
// Set the height
$('.box').innerHeight('20%');

// Numeric values default to 'px' units
$('.box').innerHeight(10);

// Set the height using the return value of a callback function
$('.box').innerHeight(function (index, oldHeight) {
  return 10;
});
\`\`\`

### \`.outerWidth()\` {#outerWidth}

This method retrieves the width (in pixels) of the first element in the collection, including \`padding\` and \`border\`, but excluding \`margin\`. If \`true\` is passed as a parameter, the \`margin\` width is included.

\`\`\`js
// Width including padding and border
$('.box').outerWidth();

// Width including padding, border, and margin
$('.box').outerWidth(true);
\`\`\`

This method can also set the width (including \`padding\` and \`border\`, excluding \`margin\`) for all elements in the collection.

The value can be a string with units, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing width, and \`this\` refers to the current element.

If the value or the callback function's return value is \`null\` or \`undefined\`, the width remains unchanged. If it's a number, \`px\` is automatically added as the unit.

\`\`\`js
// Set the width
$('.box').outerWidth('20%');

// Numeric values default to 'px' units
$('.box').outerWidth(10);

// Include margin width by passing true as the second parameter
$('.box').outerWidth(10, true);

// Set width using the return value of a callback function
$('.box').outerWidth(function (index, oldWidth) {
  return 10;
});
\`\`\`

### \`.outerHeight()\` {#outerHeight}

This method retrieves the height (in pixels) of the first element in the collection, including \`padding\` and \`border\`, but excluding \`margin\`. If \`true\` is passed as a parameter, the \`margin\` height is included.

\`\`\`js
// Height including padding and border
$('.box').outerHeight();

// Height including padding, border, and margin
$('.box').outerHeight(true);
\`\`\`

This method can also set the height (including \`padding\` and \`border\`, excluding \`margin\`) for all elements in the collection.

The value can be a string with units, a number, or the return value of a callback function. The callback function's first parameter is the element's index, the second is the existing height, and \`this\` refers to the current element.

If the value or the callback function's return value is \`null\` or \`undefined\`, the height remains unchanged. If it's a number, \`px\` is automatically added as the unit.

\`\`\`js
// Set the height
$('.box').outerHeight('20%');

// Numeric values default to 'px' units
$('.box').outerHeight(10);

// Include margin height by passing true as the second parameter
$('.box').outerHeight(10, true);

// Set height using the return value of a callback function
$('.box').outerHeight(function (index, oldHeight) {
  return 10;
});
\`\`\`

### \`.hide()\` {#hide}

This method hides all elements in the collection.

\`\`\`js
$('.box').hide();
\`\`\`

### \`.show()\` {#show}

This method displays all elements in the collection.

\`\`\`js
$('.box').show();
\`\`\`

### \`.toggle()\` {#toggle}

This method toggles the visibility of all elements in the collection.

\`\`\`js
$('.box').toggle();
\`\`\`

### \`.offset()\` {#offset}

This method retrieves the coordinates of the first element in the collection relative to the \`document\`.

\`\`\`js
$('.box').offset(); // { top: 20, left: 30 }
\`\`\`

This method can also set the coordinates for all elements in the collection relative to the \`document\`.

The parameter can be an object with \`top\` and \`left\` properties, or a callback function returning such an object. The callback function's first parameter is the element's index, the second is the existing coordinates, and \`this\` refers to the current element.

If \`top\` or \`left\` in the parameter object is \`undefined\`, the corresponding value remains unchanged.

\`\`\`js
// Set the coordinates
$('.box').offset({ top: 20, left: 30 });

// Set coordinates using a callback function
$('.box').offset(function (index, oldOffset) {
  return { top: 20, left: 30 };
});
\`\`\`

### \`.offsetParent()\` {#offsetParent}

This method returns the closest parent element with a \`position\` value of \`relative\` or \`absolute\` for the first element in the collection.

\`\`\`js
$('.box').offsetParent();
\`\`\`

### \`.position()\` {#position}

This method retrieves the offset of the first element in the collection relative to its positioned parent.

\`\`\`js
$('.box').position(); // { top: 20, left: 30 }
\`\`\`

## Element Lookup {#api-selector}

### \`.find()\` {#find}

This method finds a collection of specified descendant elements based on a CSS selector within the elements of the current collection.

\`\`\`js
// Find elements with class .box among descendants of #box
$('#box').find('.box');
\`\`\`

### \`.children()\` {#children}

This method retrieves a collection of immediate child elements within the elements of the current collection. A CSS selector can be passed as a parameter to filter the child elements.

\`\`\`js
// Find all immediate child elements of #box
$('#box').children();

// Find elements with class .box among all immediate child elements of #box
$('#box').children('.box');
\`\`\`

### \`.has()\` {#has}

This method filters elements within the current collection that contain a specified child element. The parameter can be a CSS selector or a DOM element.

\`\`\`js
// Add a background color to li elements containing ul
$('li').has('ul').css('background-color', 'red');
\`\`\`

### \`.parent()\` {#parent}

This method retrieves a collection of direct parent elements for all elements in the current collection. A CSS selector can be passed as a parameter to filter the parent elements.

\`\`\`js
// Direct parent elements of .box elements
$('.box').parent();

// Direct parent elements of .box elements with class .parent
$('.box').parent('.parent');
\`\`\`

### \`.parents()\` {#parents}

This method retrieves a collection of ancestor elements for all elements in the current collection. A CSS selector can be passed as a parameter to filter the ancestor elements.

\`\`\`js
// All ancestor elements of span elements
$('span').parents();

// All ancestor elements of span elements that are p elements
$('span').parents('p');
\`\`\`

### \`.parentsUntil()\` {#parentsUntil}

This method retrieves all ancestor elements for each element in the current collection until an element matching the specified parameter is encountered (excluding the matching element).

The first parameter can be a CSS selector, a DOM element, or a JQ object.

An optional second parameter, which must be a CSS selector, can be passed to filter the returned elements.

If no parameters are given, it matches all ancestors, similar to \`.parents()\`.

\`\`\`js
// All ancestor elements of .item elements
$('.item').parentsUntil();

// Ancestor elements of .item elements until .parent
$('.item').parentsUntil('.parent');

// Ancestor div elements of .item elements until .parent
$('.item').parentsUntil('.parent', 'div');
\`\`\`

### \`.prev()\` {#prev}

This method retrieves a collection of the immediately preceding sibling elements for all elements in the current collection. A CSS selector can be passed as a parameter to filter the sibling elements.

\`\`\`js
// Immediately preceding sibling elements of .box elements
$('.box').prev();

// Immediately preceding sibling div elements of .box elements
$('.box').prev('div');
\`\`\`

### \`.prevAll()\` {#prevAll}

This method retrieves a collection of all preceding sibling elements for all elements in the current collection. A CSS selector can be passed as a parameter to filter the sibling elements.

\`\`\`js
// All preceding sibling elements of .box elements
$('.box').prevAll();

// All preceding sibling elements of .box elements with class .selected
$('.box').prevAll('.selected');
\`\`\`

### \`.prevUntil()\` {#prevUntil}

This method retrieves all preceding sibling elements for each element in the current collection until an element matching the specified parameter is encountered (excluding the matching element).

The first parameter can be a CSS selector, a DOM element, or a JQ object. An optional second parameter, a CSS selector, can be passed to filter the returned elements.

If no parameter is given, it returns all preceding siblings, similar to \`.prevAll()\`.

\`\`\`js
// All preceding sibling elements of .box elements
$('.box').prevUntil();

// Preceding sibling elements of .box elements until .until
$('.box').prevUntil('.until');

// Preceding sibling div elements of .box elements until .until
$('.box').prevUntil('.until', 'div');
\`\`\`

### \`.next()\` {#next}

This method retrieves a collection of the immediately following sibling elements for all elements in the current collection. A CSS selector can be passed as a parameter to filter the sibling elements.

\`\`\`js
// Immediately following sibling elements of .box elements
$('.box').next();

// Immediately following sibling div elements of .box elements
$('.box').next('div');
\`\`\`

### \`.nextAll()\` {#nextAll}

This method retrieves a collection of all following sibling elements for all elements in the current collection. A CSS selector can be passed as a parameter to filter the sibling elements.

\`\`\`js
// All following sibling elements of .box elements
$('.box').nextAll();

// All following sibling elements of .box elements with class .selected
$('.box').nextAll('.selected');
\`\`\`

### \`.nextUntil()\` {#nextUntil}

This method retrieves all following sibling elements for each element in the current collection until an element matching the specified parameter is encountered (excluding the matching element).

The first parameter can be a CSS selector, a DOM element, or a JQ object. An optional second parameter, a CSS selector, can be passed to filter the returned elements.

If no parameter is given, it returns all following siblings, similar to \`.nextAll()\`.

\`\`\`js
// All following sibling elements of .box elements
$('.box').nextUntil();

// Following sibling elements of .box elements until .until
$('.box').nextUntil('.until');

// Following sibling div elements of .box elements until .until
$('.box').nextUntil('.until', 'div');
\`\`\`

### \`.closest()\` {#closest}

This method traverses upwards from the current element, returning the closest matching element. The parameter can be a CSS selector, a DOM element, or a JQ object.

\`\`\`js
// Closest .parent element for .box elements
$('.box').closest('.parent');
\`\`\`

### \`.siblings()\` {#siblings}

This method retrieves the siblings for each element in the current collection. A CSS selector can be passed as a parameter to filter the sibling elements.

\`\`\`js
// All siblings for .box elements
$('.box').siblings();

// Siblings with class .selected for .box elements
$('.box').siblings('.selected');
\`\`\`

### \`.add()\` {#add}

This method adds elements to the current collection. The parameter can be an HTML string, CSS selector, JQ object, DOM element, an array of DOM elements, or a NodeList.

\`\`\`js
// Adds elements with class .selected to the current collection
$('.box').add('.selected');
\`\`\`

## Element Manipulation {#api-dom}

### \`.empty()\` {#empty}

This method removes all child elements from the current element.

\`\`\`js
$('.box').empty();
\`\`\`

### \`.remove()\` {#remove}

This method removes elements from the DOM that are in the current collection. A CSS selector can be passed as a parameter to only remove elements that match the parameter.

\`\`\`js
// Removes all p elements
$('p').remove();

// Removes all p elements with class .box
$('p').remove('.box');
\`\`\`

### \`.prepend()\` {#prepend}

This method adds content at the beginning of the elements in the current collection. It accepts an HTML string, DOM element, array of DOM elements, or JQ object as parameters. Multiple parameters can be used.

You can also provide a callback function that returns an HTML string, DOM element, array of DOM elements, or JQ object. The callback function's first parameter is the element's index, the second is its original HTML, and \`this\` refers to the current element.

The method returns the original collection.

\`\`\`js
// Insert a single element
$('<p>I would like to say: </p>').prepend('<b>Hello</b>');
// Result: <p><b>Hello</b>I would like to say: </p>

// Insert multiple elements
$('<p>I would like to say: </p>').prepend('<b>Hello</b>', '<b>World</b>');
// Result: <p><b>Hello</b><b>World</b>I would like to say: </p>

// Insert an element using a callback function
$('<p>Hello</p>').prepend(function (index, oldHTML) {
  return '<b>' + oldHTML + index + '</b>';
});
// Result: <p><b>Hello0</b>Hello</p>
\`\`\`

### \`.prependTo()\` {#prependTo}

This method inserts elements from the current collection at the beginning of the specified element. It accepts a CSS selector, HTML string, DOM element, array of DOM elements, or JQ object as parameters.

The method returns the original collection.

\`\`\`js
$('<p>Hello</p>').prependTo('<p>I would like to say: </p>');
// Result: [ <p><p>Hello</p>I would like to say: </p> ]
\`\`\`

### \`.append()\` {#append}

This method adds content at the end of the elements in the current collection. It accepts an HTML string, DOM element, array of DOM elements, or JQ object as parameters. Multiple parameters can be used.

You can also provide a callback function that returns an HTML string, DOM element, array of DOM elements, or JQ object. The callback function's first parameter is the element's index, the second is its original HTML, and \`this\` refers to the current element.

The method returns the original collection.

\`\`\`js
// Insert a single element
$('<p>I would like to say: </p>').append('<b>Hello</b>');
// Result: <p>I would like to say: <b>Hello</b></p>

// Insert multiple elements
$('<p>I would like to say: </p>').append('<b>Hello</b>', '<b>World</b>');
// Result: <p>I would like to say: <b>Hello</b><b>World</b></p>

// Insert an element using a callback function
$('<p>Hello</p>').append(function (index, oldHTML) {
  return '<b>' + oldHTML + index + '</b>';
});
// Result: <p>Hello<b>Hello0</b></p>
\`\`\`

### \`.appendTo()\` {#appendTo}

This method inserts elements from the current collection at the end of the specified element. It accepts a CSS selector, HTML string, DOM element, array of DOM elements, or JQ object as parameters.

The method returns the original collection.

\`\`\`js
$('<p>Hello</p>').appendTo('<p>I would like to say: </p>');
// Result: <p>I would like to say: <p>Hello</p></p>
\`\`\`

### \`.after()\` {#after}

This method inserts content after the elements in the current collection. It accepts an HTML string, DOM element, array of DOM elements, or JQ object as parameters. Multiple parameters can be used.

You can also provide a callback function that returns an HTML string, DOM element, array of DOM elements, or JQ object. The callback function's first parameter is the element's index, the second is its original HTML, and \`this\` refers to the current element.

The method returns the original collection.

\`\`\`js
// Insert a single element
$('<p>I would like to say: </p>').after('<b>Hello</b>');
// Result: <p>I would like to say: </p><b>Hello</b>

// Insert multiple elements
$('<p>I would like to say: </p>').after('<b>Hello</b>', '<b>World</b>');
// Result: <p>I would like to say: </p><b>Hello</b><b>World</b>

// Insert an element using a callback function
$('<p>Hello</p>').after(function (index, oldHTML) {
  return '<b>' + oldHTML + index + '</b>';
});
// Result: <p>Hello</p><b>Hello0</b>
\`\`\`

### \`.insertAfter()\` {#insertAfter}

This method inserts elements from the current collection after the specified element.

Existing elements in the collection are moved, not copied. If there are multiple targets, the elements are cloned and added after each target.

The method accepts a CSS selector, HTML string, DOM element, array of DOM elements, or JQ object as parameters.

\`\`\`js
$('<b>Hello</b>').insertAfter('<p>I would like to say: </p>');
// Result: <p>I would like to say: </p><b>Hello</b>
\`\`\`

### \`.before()\` {#before}

This method inserts content before the elements in the current collection. It accepts an HTML string, DOM element, array of DOM elements, or JQ object as parameters. Multiple parameters can be used.

You can also provide a callback function that returns an HTML string, DOM element, array of DOM elements, or JQ object. The callback function's first parameter is the element's index, the second is its original HTML, and \`this\` refers to the current element.

The method returns the original collection.

\`\`\`js
// Insert a single element
$('<p>I would like to say: </p>').before('<b>Hello</b>');
// Result: <b>Hello</b><p>I would like to say: </p>

// Insert multiple elements
$('<p>I would like to say: </p>').before('<b>Hello</b>', '<b>World</b>');
// Result: <b>Hello</b><b>World</b><p>I would like to say: </p>

// Insert an element using a callback function
$('<p>Hello</p>').before(function (index, oldHTML) {
  return '<b>' + oldHTML + index + '</b>';
});
// Result: <b>Hello0</b><p>Hello</p>
\`\`\`

### \`.insertBefore()\` {#insertBefore}

This method inserts elements from the current collection before the specified element.

Existing elements in the collection are moved, not copied. If there are multiple targets, the elements are cloned and added before each target.

The method accepts a CSS selector, HTML string, DOM element, array of DOM elements, or JQ object as parameters.

\`\`\`js
$('<p>I would like to say: </p>').insertBefore('<b>Hello</b>');
// Result: <p>I would like to say: </p><b>Hello</b>
\`\`\`

### \`.replaceWith()\` {#replaceWith}

This method replaces the elements in the current collection with the specified content.

It accepts an HTML string, DOM element, array of DOM elements, or JQ object as parameters.

You can also provide a callback function that returns an HTML string, DOM element, array of DOM elements, or JQ object. The callback function's first parameter is the element's index, the second is its original HTML, and \`this\` refers to the current element.

The method returns the original collection, i.e., the elements that were replaced.

\`\`\`js
// Replace all .box elements with <p>Hello</p>
$('.box').replaceWith('<p>Hello</p>');

// Replace all .box elements with the return value of the callback function
$('.box').replaceWith(function (index, oldHTML) {
  return oldHTML + index;
});
\`\`\`

### \`.replaceAll()\` {#replaceAll}

This method replaces the specified content with the elements in the current collection.

The parameter can be a CSS selector, DOM element, array of DOM elements, or JQ object.

The method returns the original collection, i.e., the elements that were used for replacement.

\`\`\`js
// Replace all .box elements with .new elements
$('.new').replaceAll('.box');
\`\`\`

### \`.clone()\` {#clone}

This method creates a deep copy of all elements in the current collection.

It uses the native \`cloneNode\` method and does not copy data and event handlers to the new elements. This behavior differs from jQuery, where a single parameter determines whether to copy data and event handlers.

\`\`\`js
$('body').append($('#box').clone());
\`\`\`

## Form {#api-form}

### \`.serializeArray()\` {#serializeArray}

This method combines the values of form elements into an array of objects with \`name\` and \`value\` key-value pairs.

It can operate on individual form elements or an entire \`<form>\`.

\`\`\`js
$('form').serializeArray();
// [
//   { "name": "golang", "value":"456" },
//   { "name": "name", "value": "mdui" },
//   { "name": "password", "value": "" }
// ]
\`\`\`

### \`.serializeObject()\` {#serializeObject}

This method converts the values of form elements into an object.

If there are duplicate keys, the corresponding values will be converted into an array.

It can operate on individual form elements or an entire <form>.

\`\`\`js
$('form').serializeObject();
// { name: mdui, password: 123456 }
\`\`\`

### \`.serialize()\` {#serialize}

This method compiles the values of form elements into a string.

\`\`\`js
$('form').serialize();
// golang=456&name=mdui&password=
\`\`\`

## Event {#api-event}

### \`.on()\` {#on}

This method binds an event handler to each element in the collection for a specific event. Here are some examples:

\`\`\`js
// Bind a click event
$('.box').on('click', function (e) {
  console.log('Clicked on .box element');
});

// Bind multiple events
$('.box').on('click focus', function (e) {
  console.log(
    'This function will be triggered for both click and focus events',
  );
});

// Event delegation
$(document).on('click', '.box', function (e) {
  console.log('This function will be triggered when a .box element is clicked');
});

// Binding multiple events and handlers
$('.box').on({
  click: function (e) {
    console.log('Clicked on .box element');
  },
  focus: function (e) {
    console.log('Focused on .box element');
  },
});

// Passing parameters
$('.box').on('click', { key1: 'value1', key2: 'value2' }, function (e) {
  console.log(
    'Clicked on .box element and passed parameters to the event handler',
  );
  // e._data is {key1: 'value1', key2: 'value2'}
});

// Binding multiple events and handlers with parameters
$('.box').on(
  {
    click: function (e) {
      console.log('Clicked on .box element');
      // e._data is {key1: 'value1', key2: 'value2'}
    },
    focus: function (e) {
      console.log('Focused on .box element');
      // e._data is {key1: 'value1', key2: 'value2'}
    },
  },
  { key1: 'value1', key2: 'value2' },
);

// Event delegation with parameters
$(document).on(
  'click',
  '.box',
  { key1: 'value1', keys: 'value2' },
  function (e) {
    console.log(
      'Clicked on .box element and passed parameters to the event handler',
    );
    // e._data is {key1: 'value1', key2: 'value2'}
  },
);

// Bind multiple events and handlers with event delegation
$(document).on(
  {
    click: function (e) {
      console.log('Clicked on .box element');
    },
    focus: function (e) {
      console.log('Focused on .box element');
    },
  },
  '.box',
);

// Bind multiple events and handlers with event delegation and parameters
$(document).on(
  {
    click: function (e) {
      console.log('Clicked on .box element');
      // e._data is {key1: 'value1', key2: 'value2'}
    },
    focus: function (e) {
      console.log('Focused on .box element');
      // e._data is {key1: 'value1', key2: 'value2'}
    },
  },
  '.box',
  { key1: 'value1', key2: 'value2' },
);

// Get event parameters
$('.box').on('click', function (e, data) {
  // data is equal to e.detail
});

// Event namespaces
$('.box').on('click.myPlugin', function () {
  console.log('Clicked on .box element');
});
\`\`\`

### \`.one()\` {#one}

This method binds an event handler to each matched element for a specific event, but the event will only be triggered once.

The usage is the same as \`.on()\`.

### \`.off()\` {#off}

This method unbinds one or more event handlers from each element in the collection. Here are some examples:

\`\`\`js
// Unbind all event handlers
$('.box').off();

// Unbind specific event
$('.box').off('click');

// Unbind multiple events
$('.box').off('click focus');

// Unbind a specific event handler
$('.box').off('click', callback);

// Unbind an event with delegated
$(document).off('click', '.box');

// Unbind a specific event handler with delegated
$(document).off('click', '.box', callback);

// Unbind multiple event handlers
$('.box').off({
  click: callback1,
  focus: callback2,
});

// Unbind multiple event handlers with delegated
$(document).off(
  {
    click: callback1,
    focus: callback2,
  },
  '.box',
);

// Event names support namespaces. The following unbinds all events ending with .myPlugin
$(document).off('.myPlugin');
\`\`\`

### \`.trigger()\` {#trigger}

This method triggers a specified event on each element in the collection. Here are some examples:

\`\`\`js
// Trigger a specified event
$('.box').trigger('click');

// Pass parameters when triggering an event
$('.box').trigger('click', { key1: 'value1', key2: 'value2' });

// Event names support namespaces
$('.box').trigger('click.myPlugin');

// CustomEvent parameters
$('.box').trigger('click', undefined, {
  bubbles: true,
  cancelable: true,
  composed: true,
});
\`\`\`

## ajax {#api-ajax}

### \`$.ajaxSetup()\` {#d-ajaxSetup}

This method sets global parameters for AJAX requests.

\`\`\`js
$.ajaxSetup({
  // Disable global Ajax events by default
  global: false,

  // Default to POST request
  method: 'POST',
});
\`\`\`

Refer to [Ajax options](#ajax-options) for a detailed list of parameters.

### \`$.ajax()\` {#d-ajax}

This method initiates an AJAX request and returns a Promise.

\`\`\`js
const promise = $.ajax({
  method: 'POST',
  url: './test.php',
  data: {
    key1: 'val1',
    key2: 'val2',
  },
  success: function (response) {
    console.log(response);
  },
});

promise
  .then((response) => {
    console.log(response);
  })
  .catch((error) => {
    console.log(error);
  });
\`\`\`

Refer to [Ajax options](#ajax-options) for a detailed list of parameters.

You can listen to global AJAX events using the \`.on()\` method.

\`\`\`js
// Triggered when an Ajax request starts
$(document).on('ajaxStart', function (e, { xhr, options }) {
  // xhr: XMLHttpRequest object
  // options: $.ajax() method parameters
});

// Triggered when an Ajax request is successful
$(document).on('ajaxSuccess', function (e, { xhr, options, response }) {
  // xhr: XMLHttpRequest object
  // options: $.ajax() method parameters
  // response: Request response
});

// Triggered when an Ajax request fails
$(document).on('ajaxError', function (e, { xhr, options }) {
  // xhr: XMLHttpRequest object
  // options: $.ajax() method parameters
});

// Triggered when an Ajax request completes
$(document).on('ajaxComplete', function (e, { xhr, options }) {
  // xhr: XMLHttpRequest object
  // options: $.ajax() method parameters
});
\`\`\`

### Ajax Options {#ajax-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="ajax-options-url">
      <td><a href="#ajax-options-url"><code>url</code></a></td>
      <td><code>string</code></td>
      <td>Current page URL</td>
    </tr>
    <tr>
      <td colspan="3">The URL of the request.</td>
    </tr>
    <tr id="ajax-options-method">
      <td><a href="#ajax-options-method"><code>method</code></a></td>
      <td><code>string</code></td>
      <td><code>GET</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The request method.</p>
        <p>It can be one of the following: <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>HEAD</code>, <code>OPTIONS</code>, <code>DELETE</code>.</p>
      </td>
    </tr>
    <tr id="ajax-options-data">
      <td><a href="#ajax-options-data"><code>data</code></a></td>
      <td><code>any</code></td>
      <td><code>''</code></td>
    </tr>
    <tr>
      <td colspan="3">The data to be sent to the server.</td>
    </tr>
    <tr id="ajax-options-processData">
      <td><a href="#ajax-options-processData"><code>processData</code></a></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether to convert the data passed into a query string.</td>
    </tr>
    <tr id="ajax-options-async">
      <td><a href="#ajax-options-async"><code>async</code></a></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the request should be handled asynchronously.</td>
    </tr>
    <tr id="ajax-options-cache">
      <td><a href="#ajax-options-cache"><code>cache</code></a></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether to cache the request. This is only applicable to <code>GET</code> and <code>HEAD</code> requests.</td>
    </tr>
    <tr id="ajax-options-username">
      <td><a href="#ajax-options-username"><code>username</code></a></td>
      <td><code>string</code></td>
      <td><code>''</code></td>
    </tr>
    <tr>
      <td colspan="3">The username for HTTP authentication.</td>
    </tr>
    <tr id="ajax-options-password">
      <td><a href="#ajax-options-password"><code>password</code></a></td>
      <td><code>string</code></td>
      <td><code>''</code></td>
    </tr>
    <tr>
      <td colspan="3">The password for HTTP authentication.</td>
    </tr>
    <tr id="ajax-options-headers">
      <td><a href="#ajax-options-headers"><code>headers</code></a></td>
      <td><code>object</code></td>
      <td><code>{}</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Data to be added to the headers. This can be overridden in the <code>beforeSend</code> callback.</p>
        <p>Fields with string or <code>null</code> values will be sent, fields with <code>undefined</code> values will be removed.</p>
      </td>
    </tr>
    <tr id="ajax-options-xhrFields">
      <td><a href="#ajax-options-xhrFields"><code>xhrFields</code></a></td>
      <td><code>object</code></td>
      <td><code>{}</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>This option allows you to set data on the <code>XMLHttpRequest</code> object.</p>
<pre><code class="language-js">$.ajax({
  url: 'a cross-domain URL',
  xhrFields: {
    withCredentials: true
  }
});</code></pre>
      </td>
    </tr>
    <tr id="ajax-options-statusCode">
      <td><a href="#ajax-options-statusCode"><code>statusCode</code></a></td>
      <td><code>object</code></td>
      <td><code>{}</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>An object of HTTP status codes and corresponding functions.</p>
<pre><code class="language-js">$.ajax({
  statusCode: {
    404: function (xhr, textStatus) {
      alert('Called when the status code is 404');
    },
    200: function (data, textStatus, xhr) {
      alert('Called when the status code is 200');
    }
  }
});</code></pre>
        <p>Status codes between 200 and 299, or status code 304, indicate success. The function parameters are the same as those for the <code>success</code> callback. For other status codes, the function parameters are the same as those for the <code>error</code> callback.</p>
      </td>
    </tr>
    <tr id="ajax-options-dataType">
      <td><a href="#ajax-options-dataType"><code>dataType</code></a></td>
      <td><code>string</code></td>
      <td><code>text</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The type of data expected from the server.</p>
        <p>It can be either <code>text</code> or <code>json</code>.</p>
      </td>
    </tr>
    <tr id="ajax-options-contentType">
      <td><a href="#ajax-options-contentType"><code>contentType</code></a></td>
      <td><code>string</code></td>
      <td><code>application/x-www-form-urlencoded</code></td>
    </tr>
    <tr>
      <td colspan="3">The content encoding type. Set to <code>false</code> to avoid setting the <code>Content-Type</code>.</td>
    </tr>
    <tr id="ajax-options-timeout">
      <td><a href="#ajax-options-timeout"><code>timeout</code></a></td>
      <td><code>number</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td colspan="3">The request timeout in milliseconds. A value of <code>0</code> means no timeout.</td>
    </tr>
    <tr id="ajax-options-global">
      <td><a href="#ajax-options-global"><code>global</code></a></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether to trigger global AJAX events.</td>
    </tr>
    <tr id="ajax-options-beforeSend">
      <td><a href="#ajax-options-beforeSend"><code>beforeSend</code></a></td>
      <td><code>function</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>This function is called before the request is sent. If it returns <code>false</code>, the AJAX request will be canceled.</p>
<pre><code class="language-js">$.ajax({
  beforeSend: function (xhr) {
    // xhr: the XMLHttpRequest object
  }
});</code></pre>
      </td>
    </tr>
    <tr id="ajax-options-success">
      <td><a href="#ajax-options-success"><code>success</code></a></td>
      <td><code>function</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>This function is called after the request is successful.</p>
<pre><code class="language-js">$.ajax({
  success: function (data, textStatus, xhr) {
    // data: data returned by the AJAX request
    // textStatus: a string containing the success code
    // xhr: the XMLHttpRequest object
  }
});</code></pre>
      </td>
    </tr>
    <tr id="ajax-options-error">
      <td><a href="#ajax-options-error"><code>error</code></a></td>
      <td><code>function</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>This function is called when an error occurs in the request.</p>
<pre><code class="language-js">$.ajax({
  error: function (xhr, textStatus) {
    // xhr: the XMLHttpRequest object
    // textStatus: a string containing the error code
  }
});</code></pre>
      </td>
    </tr>
    <tr id="ajax-options-complete">
      <td><a href="#ajax-options-complete"><code>complete</code></a></td>
      <td><code>function</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>This function is called when the request is complete, regardless of success or failure.</p>
<pre><code class="language-js">$.ajax({
  complete: function (xhr, textStatus) {
    // xhr: the XMLHttpRequest object
    // textStatus: a string describing the status
  }
});</code></pre>
      </td>
    </tr>
  </tbody>
</table>
`,ee=`# loadLocale Function

The \`loadLocale\` function loads locale modules. For more details, see [Localization](/en/docs/2/getting-started/localization).

## Usage {#usage}

Import the function:

\`\`\`js
import { loadLocale } from 'mdui/functions/loadLocale.js';
\`\`\`

Here are a few common ways to load locale modules. For detailed explanations, see [Localization](/en/docs/2/getting-started/localization).

Dynamic import (Lazy-load):

\`\`\`js
loadLocale((locale) => import(\`../node_modules/mdui/locales/\${locale}.js\`));
\`\`\`

Dynamic import (Pre-load):

\`\`\`js
const localizedTemplates = new Map([
  ['zh-cn', import(\`../node_modules/mdui/locales/zh-cn.js\`)],
  ['zh-tw', import(\`../node_modules/mdui/locales/zh-tw.js\`)],
]);

loadLocale(async (locale) => localizedTemplates.get(locale));
\`\`\`

Static imports:

\`\`\`js
import * as locale_zh_cn from 'mdui/locales/zh-cn.js';
import * as locale_zh_tw from 'mdui/locales/zh-tw.js';

const localizedTemplates = new Map([
  ['zh-cn', locale_zh_cn],
  ['zh-tw', locale_zh_tw],
]);

loadLocale(async (locale) => localizedTemplates.get(locale));
\`\`\`

## API {#api}

\`\`\`ts
loadLocale((LocaleTargetCode) => Promise<LocaleModule>): void;
\`\`\`

This function accepts a function that defines how to load the locale modules. The loader function takes a locale code and returns a Promise that resolves to the matching locale module.

Refer to [Supported Languages](/en/docs/2/getting-started/localization#languages) for a list of locale codes. \`en-us\` is the built-in locale module and does not need to be loaded.
`,ne=`# observeResize Function

The \`observeResize\` function lets you watch an element's size and run a callback when it changes.

This function uses the [\`ResizeObserver\`](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver) API and follows a singleton pattern for better performance.

## Usage {#usage}

Import the function:

\`\`\`js
import { observeResize } from 'mdui/functions/observeResize.js';
\`\`\`

Example:

\`\`\`js
// Listen for size changes on document.body
const observer = observeResize(document.body, function (entry, observer) {
  // At this point, document.body's size has changed. You can get the new size from entry.
  console.log(entry);

  // Call this method to stop observing
  observer.unobserve();
});

// You can also call the unobserve method on the function's return value to stop observing
observer.unobserve();
\`\`\`

## API {#api}

<pre><code class="nohighlight">observeResize(target: string | HTMLElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;, callback: <a href="#api-callback">Callback</a>): <a href="#api-ObserveResize">ObserveResize</a></code></pre>

The \`target\` parameter can be a CSS selector, a DOM element, or a <a href="/en/docs/2/functions/jq">JQ object</a>.

### Callback {#api-Callback}

<pre><code class="nohighlight">(entry: <a href="https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry" target="_blank" rel="noopener nofollow">ResizeObserverEntry</a>, observer: <a href="#api-ObserveResize">ObserveResize</a>) => void</code></pre>

In this function, \`this\` also refers to [ObserveResize](#api-ObserveResize).

### ObserveResize {#api-ObserveResize}

\`\`\`ts
{
  unobserve: () => void;
}
\`\`\`
`,te=`# prompt Function

The \`prompt\` function wraps the [\`<mdui-dialog>\`](/en/docs/2/components/dialog) component and replaces the native \`window.prompt\` function. With this function, you can open a text input dialog without writing any HTML.

## Usage {#usage}

Import the function:

\`\`\`js
import { prompt } from 'mdui/functions/prompt.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=431
<mdui-button class="example-button">open</mdui-button>

<script type="module">
  import { prompt } from "mdui/functions/prompt.js";

  const button = document.querySelector(".example-button");

  button.addEventListener("click", () => {
    prompt({
      headline: "Prompt Title",
      description: "Prompt description",
      confirmText: "OK",
      cancelText: "Cancel",
      onConfirm: (value) => console.log("confirmed: " + value),
      onCancel: () => console.log("canceled"),
    });
  });
<\/script>
\`\`\`

## API {#api}

<pre><code class="nohighlight">prompt(options: <a href="#api-options">Options</a>): Promise&lt;string&gt;</code></pre>

The function takes an [Options](#api-options) object and returns a Promise. The Promise resolves with the value entered in the text field when the dialog is closed by clicking the confirm button and rejects otherwise.

### Options {#api-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-headline">
      <td><a href="#options-headline"><code>headline</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The title of the dialog.</td>
    </tr>
    <tr id="options-description">
      <td><a href="#options-description"><code>description</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The description of the dialog.</td>
    </tr>
    <tr id="options-icon">
      <td><a href="#options-icon"><code>icon</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The Material Icons name displayed at the top of the dialog.</td>
    </tr>
    <tr id="options-closeOnEsc">
      <td><a href="#options-closeOnEsc"><code>closeOnEsc</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by pressing the Esc key. If set to <code>true</code>, the dialog closes when the Esc key is pressed.</td>
    </tr>
    <tr id="options-closeOnOverlayClick">
      <td><a href="#options-closeOnOverlayClick"><code>closeOnOverlayClick</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the dialog can be closed by clicking on the overlay.</td>
    </tr>
    <tr id="options-confirmText">
      <td><a href="#options-confirmText"><code>confirmText</code></a></td>
      <td><code>string</code></td>
      <td><code>OK</code></td>
    </tr>
    <tr>
      <td colspan="3">The text for the confirm button.</td>
    </tr>
    <tr id="options-cancelText">
      <td><a href="#options-cancelText"><code>cancelText</code></a></td>
      <td><code>string</code></td>
      <td><code>Cancel</code></td>
    </tr>
    <tr>
      <td colspan="3">The text for the cancel button.</td>
    </tr>
    <tr id="options-stackedActions">
      <td><a href="#options-stackedActions"><code>stackedActions</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether to stack the bottom action buttons vertically.</td>
    </tr>
    <tr id="options-queue">
      <td><a href="#options-queue"><code>queue</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The queue name.</p>
        <p>Queues are disabled by default. If this function is called multiple times, multiple dialogs will appear simultaneously.</p>
        <p>If you provide a queue name, dialogs with the same name open one after another.</p>
        <p>The <a href="/en/docs/2/functions/dialog"><code>dialog()</code></a>, <a href="/en/docs/2/functions/alert"><code>alert()</code></a>, <a href="/en/docs/2/functions/confirm"><code>confirm()</code></a>, and <code>prompt()</code> functions share the same queue if their queue names match.</p>
      </td>
    </tr>
    <tr id="options-onConfirm">
      <td><a href="#options-onConfirm"><code>onConfirm</code></a></td>
      <td><code>(value: string, dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void | boolean | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the confirm button is clicked.</p>
        <p>The callback receives the text field value and the dialog instance as its arguments, and <code>this</code> refers to the dialog instance.</p>
        <p>By default, clicking the confirm button closes the dialog. If the return value is <code>false</code>, the dialog remains open. If the return value is a promise, the dialog closes after the promise resolves.</p>
      </td>
    </tr>
    <tr id="options-onCancel">
      <td><a href="#options-onCancel"><code>onCancel</code></a></td>
      <td><code>(value: string, dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void | boolean | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the cancel button is clicked.</p>
        <p>The callback receives the text field value and the dialog instance as its arguments, and <code>this</code> refers to the dialog instance.</p>
        <p>By default, clicking the cancel button closes the dialog. If the return value is <code>false</code>, the dialog remains open. If the return value is a promise, the dialog closes after the promise resolves.</p>
      </td>
    </tr>
    <tr id="options-onOpen">
      <td><a href="#options-onOpen"><code>onOpen</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to open.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOpened">
      <td><a href="#options-onOpened"><code>onOpened</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's opening animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClose">
      <td><a href="#options-onClose"><code>onClose</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog starts to close.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onClosed">
      <td><a href="#options-onClosed"><code>onClosed</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the dialog's closing animation completes.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-onOverlayClick">
      <td><a href="#options-onOverlayClick"><code>onOverlayClick</code></a></td>
      <td><code>(dialog: <a href="/en/docs/2/components/dialog">Dialog</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Called when the overlay is clicked.</p>
        <p>The callback receives the dialog instance as its argument, and <code>this</code> also refers to it.</p>
      </td>
    </tr>
    <tr id="options-validator">
      <td><a href="#options-validator"><code>validator</code></a></td>
      <td><code>(value: string) => boolean | string | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>A validation function for the text field that takes the field value as its parameter. <code>this</code> refers to the TextField instance.</p>
        <p>It runs only after native browser validation succeeds.</p>
        <p>If it returns a <code>boolean</code> value, <code>false</code> indicates a validation failure, and <code>true</code> indicates a validation success.</p>
        <p>If it returns a string, a non-empty string indicates a validation failure, with the returned string serving as the error message.</p>
        <p>If it returns a Promise, a resolved Promise indicates success and a rejected Promise indicates failure. The rejection reason is used as the error message.</p>
      </td>
    </tr>
    <tr id="options-textFieldOptions">
      <td><a href="#options-textFieldOptions"><code>textFieldOptions</code></a></td>
      <td><code>Partial&lt;<a href="/en/docs/2/components/text-field#attributes">TextField</a>&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The internal text field is a <a href="/en/docs/2/components/text-field"><code>&lt;mdui-text-field&gt;</code></a> component. You can configure the <a href="/en/docs/2/components/text-field"><code>&lt;mdui-text-field&gt;</code></a> component using this parameter.</td>
    </tr>
  </tbody>
</table>
`,oe=`# removeColorScheme Function

The \`removeColorScheme\` function removes the color scheme from the current page or a specified element. For more details, see [Dynamic Color](/en/docs/2/styles/dynamic-color).

Based on MDUI 2 scope cleanup. hybrid-mdui skips cleanup when no dynamic scheme exists. [Implementation sources](/en/docs/2/styles/dynamic-color#sources)

## Usage {#usage}

Import the function:

\`\`\`js
import { removeColorScheme } from 'mdui/functions/removeColorScheme.js';
\`\`\`

Example:

\`\`\`js
// Remove the color scheme from <html>
removeColorScheme();

// Remove the color scheme from an element with class="element"
removeColorScheme('.element');

// Remove the color scheme from a specified DOM element
const element = document.querySelector('.element');
removeColorScheme(element);
\`\`\`

## API {#api}

<pre><code class="nohighlight">removeColorScheme(target?: string | HTMLElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;): void</code></pre>

This function accepts an optional parameter, target, which specifies the element from which to remove the color scheme. The target can be a CSS selector, a DOM element, or a [JQ object](/en/docs/2/functions/jq). If no parameter is provided, the function defaults to \`document.documentElement\`, the \`<html>\` element.
`,ie=`# setColorScheme Function

The \`setColorScheme\` function sets the color scheme for the current page or a specific element based on a provided hexadecimal color value.

This function affects all mdui components on the page. For more information, refer to the [Dynamic Color](/en/docs/2/styles/dynamic-color) section.

Variants and contrast use Google Material Color Utilities. Scoping and CSS variables follow MDUI 2. [Implementation sources](/en/docs/2/styles/dynamic-color#sources)

## Usage {#usage}

Import the function:

\`\`\`js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';
\`\`\`

Example:

\`\`\`js
setColorScheme('#ff0000');
\`\`\`

## API {#api}

<pre><code class="nohighlight">setColorScheme(color: string, options?: <a href="#api-options">ColorSchemeOptions</a>): void;</code></pre>

### ColorSchemeOptions {#api-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-target">
      <td><a href="#options-target"><code>target</code></a></td>
      <td><code>string | HTMLElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;</code></td>
      <td><code>document.documentElement</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The element to which the color scheme should be applied. The value can be a CSS selector, a DOM element, or a <a href="/en/docs/2/functions/jq">JQ object</a>. If this parameter is set, the color scheme will only take effect within the specified element.</p>
        <p>The default value is <code>document.documentElement</code>, which refers to the <code>&lt;html&gt;</code> element and affects the entire page.</p>
      </td>
    </tr>
    <tr id="options-variant">
      <td><a href="#options-variant"><code>variant</code></a></td>
      <td><code>string</code></td>
      <td><code>'tonal-spot'</code></td>
    </tr>
    <tr>
      <td colspan="3">See the variant and specification table below.</td>
    </tr>
    <tr id="options-specVersion">
      <td><a href="#options-specVersion"><code>specVersion</code></a></td>
      <td><code>'2021' | '2025' | '2026'</code></td>
      <td><code>'2026'</code></td>
    </tr>
    <tr>
      <td colspan="3">Requested version. MCU selects the supported version for each variant and platform.</td>
    </tr>
    <tr id="options-platform">
      <td><a href="#options-platform"><code>platform</code></a></td>
      <td><code>'phone' | 'watch'</code></td>
      <td><code>'phone'</code></td>
    </tr>
    <tr>
      <td colspan="3">Use phone or watch color rules.</td>
    </tr>
    <tr id="options-contrastLevel">
      <td><a href="#options-contrastLevel"><code>contrastLevel</code></a></td>
      <td><code>number</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td colspan="3">Continuous contrast from -1 (minimum) through 0 (standard) and 0.5 (medium) to 1 (maximum). Out-of-range values throw a RangeError.</td>
    </tr>
    <tr id="options-secondaryColor">
      <td><a href="#options-secondaryColor"><code>secondaryColor</code></a></td>
      <td><code>string</code></td>
      <td><code>-</code></td>
    </tr>
    <tr>
      <td colspan="3">Second seed for cmf or watch content. It influences the tertiary palette. Other combinations throw a RangeError.</td>
    </tr>
    <tr id="options-customColors">
      <td><a href="#options-customColors"><code>customColors</code></a></td>
      <td><code><a href="#api-custom-color">CustomColor</a>[]</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">An array of custom colors. For usage, please refer to the <a href="/en/docs/2/styles/dynamic-color#color-scheme">Dynamic Color</a> section.</td>
    </tr>
  </tbody>
</table>

### Variants and specification versions {#variants}

| variant | Effective default specification |
| --- | --- |
| \`tonal-spot\`, \`expressive\`, \`vibrant\`, \`neutral\` | 2025 |
| \`cmf\` | 2026 only. Other versions throw an error. |
| \`content\` | 2021 on phones, 2025 on watches |
| \`monochrome\`, \`fidelity\`, \`rainbow\`, \`fruit-salad\` | 2021 |

The \`expressive\` variant is one of several styles covered by Material 3 Expressive dynamic color. Request \`'2021'\` for the older dynamic rules on any variant except CMF. Existing one-argument calls still work. Generated colors change with the updated algorithm.

Seeds accept RGB, RRGGBB or AARRGGBB with an optional \`#\`. Alpha is ignored.

### CustomColor {#api-custom-color}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="custom-color-name">
      <td><a href="#custom-color-name"><code>name</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The name of the custom color.</td>
    </tr>
    <tr id="custom-color-value">
      <td><a href="#custom-color-value"><code>value</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The hexadecimal value of the custom color, such as <code>#f82506</code>.</td>
    </tr>
    <tr id="custom-color-blend">
      <td><a href="#custom-color-blend"><code>blend</code></a></td>
      <td><code>boolean</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td colspan="3">Harmonize the hue with the main seed. With false, value directly seeds the custom group. The selected variant and contrast still apply.</td>
    </tr>
  </tbody>
</table>
`,ae=`# setLocale Function

The \`setLocale\` function sets the current locale code. For more details, see [Localization](/en/docs/2/getting-started/localization).

## Usage {#usage}

Import the function:

\`\`\`js
import { setLocale } from 'mdui/functions/setLocale.js';
\`\`\`

Example:

\`\`\`js
setLocale('zh-cn').then(() => {
  // The locale switch is complete once the promise resolves
});
\`\`\`

## API {#api}

\`\`\`ts
setLocale(LocaleCode): Promise<void>
\`\`\`

This function accepts a locale code as an argument and returns a Promise. The locale switch is complete once the Promise resolves.

Refer to [Supported Languages](/en/docs/2/getting-started/localization#languages) for a list of locale codes.
`,de=`# setTheme Function

The \`setTheme\` function applies a specific theme to the current page or a designated element.

The available themes are \`light\`, \`dark\`, and \`auto\`. For more information, please refer to the [Dark Mode](/en/docs/2/styles/dark-mode) section.

## Usage {#usage}

Import the function:

\`\`\`js
import { setTheme } from 'mdui/functions/setTheme.js';
\`\`\`

Example:

\`\`\`js
// Set the entire page to dark mode
setTheme('dark');

// Set an element with class="element" to dark mode
setTheme('dark', '.element');

// Set a specified DOM element to dark mode
const element = document.querySelector('.element');
setTheme('dark', element);
\`\`\`

## API {#api}

<pre><code class="nohighlight">setTheme(theme: 'light' | 'dark' | 'auto', target?: string | HTMLElement | <a href="/en/docs/2/functions/jq">JQ</a>&lt;HTMLElement&gt;): void</code></pre>

The function accepts two parameters. The first parameter specifies the theme to be applied. It can be \`light\`, \`dark\`, or \`auto\`.

The second parameter is optional and determines the element to which the theme will be applied. The target can be a CSS selector, a DOM element, or a [JQ object](/en/docs/2/functions/jq). If no target is provided, the function defaults to \`document.documentElement\`, the \`<html>\` element.
`,re=`# snackbar Function

The \`snackbar\` function provides a simple way to use the [\`<mdui-snackbar>\`](/en/docs/2/components/snackbar) component without writing HTML.

## Usage {#usage}

Import the function:

\`\`\`js
import { snackbar } from 'mdui/functions/snackbar.js';
\`\`\`

Example:

\`\`\`html,example,playgroundId=432
<mdui-button class="example-button">open</mdui-button>

<script type="module">
  import { snackbar } from "mdui/functions/snackbar.js";

  const button = document.querySelector(".example-button");

  button.addEventListener("click", () => {
    snackbar({
      message: "Photo archived",
      action: "Undo",
      onActionClick: () => console.log("click action button")
    });
  });
<\/script>
\`\`\`

## API {#api}

<pre><code class="nohighlight">snackbar(options: <a href="#api-options">Options</a>): <a href="/en/docs/2/components/snackbar">Snackbar</a></code></pre>

The snackbar function takes an [Options](#api-options) object and returns an instance of the [\`<mdui-snackbar>\`](/en/docs/2/components/snackbar) component.

### Options {#api-options}

<table>
  <thead>
    <tr>
      <th>Property</th>
      <th>Type</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr id="options-message">
      <td><a href="#options-message"><code>message</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The text to display in the snackbar.</td>
    </tr>
    <tr id="options-placement">
      <td><a href="#options-placement"><code>placement</code></a></td>
      <td><code>'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'</code></td>
      <td><code>bottom</code></td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The position of the snackbar. The default is <code>bottom</code>. Options include:</p>
        <ul>
          <li><code>top</code>: Top, center-aligned.</li>
          <li><code>top-start</code>: Top, left-aligned.</li>
          <li><code>top-end</code>: Top, right-aligned.</li>
          <li><code>bottom</code>: Bottom, center-aligned.</li>
          <li><code>bottom-start</code>: Bottom, left-aligned.</li>
          <li><code>bottom-end</code>: Bottom, right-aligned.</li>
        </ul>
      </td>
    </tr>
    <tr id="options-action">
      <td><a href="#options-action"><code>action</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">The text for the action button.</td>
    </tr>
    <tr id="options-closeable">
      <td><a href="#options-closeable"><code>closeable</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether a close button is displayed on the right side.</td>
    </tr>
    <tr id="options-messageLine">
      <td><a href="#options-messageLine"><code>messageLine</code></a></td>
      <td><code>1 | 2</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Sets the maximum number of lines for the message text. The default is unlimited. Options include:</p>
        <ul>
          <li><code>1</code>: Single line.</li>
          <li><code>2</code>: Two lines.</li>
        </ul>
      </td>
    </tr>
    <tr id="options-autoCloseDelay">
      <td><a href="#options-autoCloseDelay"><code>autoCloseDelay</code></a></td>
      <td><code>number</code></td>
      <td><code>5000</code></td>
    </tr>
    <tr>
      <td colspan="3">The delay in milliseconds before the snackbar automatically closes. Set to <code>0</code> to disable auto-close. The default is <code>5000</code> milliseconds (5 seconds).</td>
    </tr>
    <tr id="options-closeOnOutsideClick">
      <td><a href="#options-closeOnOutsideClick"><code>closeOnOutsideClick</code></a></td>
      <td><code>boolean</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td colspan="3">Whether the snackbar should close on outside clicks or touches.</td>
    </tr>
    <tr id="options-queue">
      <td><a href="#options-queue"><code>queue</code></a></td>
      <td><code>string</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>The queue name.</p>
        <p>Queues are disabled by default. If this function is called multiple times, multiple snackbars will be displayed simultaneously.</p>
        <p>If you provide a queue name, snackbars with the same name open one after another.</p>
      </td>
    </tr>
    <tr id="options-onClick">
      <td><a href="#options-onClick"><code>onClick</code></a></td>
      <td><code>(snackbar: <a href="/en/docs/2/components/snackbar">Snackbar</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Callback invoked when the snackbar is clicked.</p>
        <p>The snackbar instance is passed as a parameter and is also the context of <code>this</code>.</p>
      </td>
    </tr>
    <tr id="options-onActionClick">
      <td><a href="#options-onActionClick"><code>onActionClick</code></a></td>
      <td><code>(snackbar: <a href="/en/docs/2/components/snackbar">Snackbar</a>) => void | boolean | Promise&lt;void&gt;</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Callback invoked when the action button is clicked.</p>
        <p>The snackbar instance is passed as a parameter and is also the context of <code>this</code>.</p>
        <p>By default, the snackbar closes when the action button is clicked. Return <code>false</code> to prevent this. If a promise is returned, the snackbar closes once the promise resolves.</p>
      </td>
    </tr>
    <tr id="options-onOpen">
      <td><a href="#options-onOpen"><code>onOpen</code></a></td>
      <td><code>(snackbar: <a href="/en/docs/2/components/snackbar">Snackbar</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Callback invoked when the snackbar starts to open.</p>
        <p>The snackbar instance is passed as a parameter and is also the context of <code>this</code>.</p>
      </td>
    </tr>
    <tr id="options-onOpened">
      <td><a href="#options-onOpened"><code>onOpened</code></a></td>
      <td><code>(snackbar: <a href="/en/docs/2/components/snackbar">Snackbar</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Callback invoked when the snackbar opening animation completes.</p>
        <p>The snackbar instance is passed as a parameter and is also the context of <code>this</code>.</p>
      </td>
    </tr>
    <tr id="options-onClose">
      <td><a href="#options-onClose"><code>onClose</code></a></td>
      <td><code>(snackbar: <a href="/en/docs/2/components/snackbar">Snackbar</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Callback invoked when the snackbar starts to close.</p>
        <p>The snackbar instance is passed as a parameter and is also the context of <code>this</code>.</p>
      </td>
    </tr>
    <tr id="options-onClosed">
      <td><a href="#options-onClosed"><code>onClosed</code></a></td>
      <td><code>(snackbar: <a href="/en/docs/2/components/snackbar">Snackbar</a>) => void</code></td>
      <td>-</td>
    </tr>
    <tr>
      <td colspan="3">
        <p>Callback invoked when the snackbar closing animation completes.</p>
        <p>The snackbar instance is passed as a parameter and is also the context of <code>this</code>.</p>
      </td>
    </tr>
  </tbody>
</table>
`,le=`# throttle Function

The \`throttle\` function creates a throttled function that can be executed at most once within a specified time interval.

## Usage {#usage}

Import the function:

\`\`\`js
import { throttle } from 'mdui/functions/throttle.js';
\`\`\`

Example:

\`\`\`js
// This function executes at most once within 100 milliseconds, preventing frequent calls during scrolling
window.addEventListener(
  'scroll',
  throttle(() => {
    console.log('update');
  }, 100),
);
\`\`\`

## API {#api}

\`\`\`ts
throttle(func: Function, wait: number): Function
\`\`\`

The function accepts two parameters. The first parameter is the function to throttle. The second parameter is the number of milliseconds to delay before the function can be invoked again. The function returns the throttled version of the provided function.
`,se=`# Frequently Asked Questions

These are some frequently asked questions about mdui. Check them before posting in the community or opening a new issue.

## Why Don't Components Display with Self-Closing Tags? {#no-self-closing}

mdui is a library based on Web Components. Web Components do not support self-closing tags, so you should always use closing tags with mdui components.

\`\`\`html
<!-- Incorrect usage -->
<mdui-text-field />

<!-- Correct usage -->
<mdui-text-field></mdui-text-field>
\`\`\`

## How to Prevent Unstyled Components from Appearing Before They Load? {#waiting-load}

mdui components are registered via JavaScript, which can briefly leave them unstyled until the script loads and registers them. Here are two solutions:

One solution is to use the [\`:defined\`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:defined) pseudo-class to hide unregistered mdui components. The following CSS hides all unregistered mdui components and shows them once registered:

\`\`\`css
:not(:defined) {
  visibility: hidden;
}
\`\`\`

Another solution is to use the [\`customElements.whenDefined()\`](https://developer.mozilla.org/en-US/docs/Web/API/CustomElementRegistry/whenDefined) method. This method returns a promise that resolves when the specified component is registered. To handle cases where some components may fail to load, use [\`Promise.allSettled()\`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled).

In the following example, the \`<body>\` element is initially hidden using \`opacity: 0\` and fades in after the components are registered. \`Promise.allSettled()\` is used to wait for all promises to complete, ensuring the page displays properly even if a component fails to load.

\`\`\`html
<style>
  body {
    opacity: 0;
  }

  body.ready {
    opacity: 1;
    transition: 0.25s opacity;
  }
</style>

<script type="module">
  await Promise.allSettled([
    customElements.whenDefined('mdui-button'),
    customElements.whenDefined('mdui-card'),
    customElements.whenDefined('mdui-checkbox'),
  ]);

  // After registering the button, card, and checkbox components, add the 'ready' class to fade in the page
  document.body.classList.add('ready');
<\/script>
\`\`\`
`,ce=`# IDE Support

mdui is optimized for VS Code and WebStorm, offering features such as code autocompletion and hover hints.

<style>
.ide-support-icon {
  user-select: none;
  font-size: 1rem;
}
</style>

## VS Code {#vscode}

### For npm-installed mdui {#vscode-npm}

If you've installed mdui via npm, you can enable VS Code IDE support for your project by following these steps:

1. Create a \`.vscode\` directory at your project root.
2. Inside the \`.vscode\` directory, create a \`settings.json\` file.
3. Add the following code to \`settings.json\`:
   \`\`\`json
   {
     "html.customData": ["./node_modules/mdui/html-data.en.json"],
     "css.customData": ["./node_modules/mdui/css-data.en.json"]
   }
   \`\`\`

If \`settings.json\` already exists, simply add the above lines to the root of the JSON document. Restart VS Code after making these changes.

### For mdui Used via CDN {#vscode-cdn}

If you're using mdui through a CDN, you can install the mdui VS Code extension for IDE support.

Search for \`mdui\` in the VS Code extension marketplace, select the first result and install it, or [click here to install](vscode:extension/zdhxiong.mdui). This will enable mdui IDE support for all projects.

Prioritize npm installation and \`settings.json\` setup over the VS Code extension to ensure IDE support aligns with the mdui version in use.

## WebStorm {#webstorm}

### For npm-installed mdui {#webstorm-npm}

To enable WebStorm IDE support for mdui installed via npm:

1. Add the following property to the root of your project's \`package.json\` file:
   \`\`\`json
   {
     "web-types": ["./node_modules/mdui/web-types.en.json"]
   }
   \`\`\`

If \`package.json\` already has a \`web-types\` property, add \`./node_modules/mdui/web-types.en.json\` to the \`web-types\` array. Restart WebStorm after these changes.

### For mdui Used via CDN {#webstorm-cdn}

If you're using mdui through a CDN, you can install the mdui WebStorm plugin for IDE support.

Search for \`mdui\` in the WebStorm plugin marketplace, select the first result and install it. This will enable mdui IDE support for all projects.

Prioritize npm installation and \`package.json\` setup over the WebStorm plugin to ensure IDE support aligns with the mdui version in use.

## Differences in VS Code and WebStorm Support {#difference}

mdui support varies between VS Code and WebStorm. The table below details the differences:

| Code Autocompletion and Hover Hints Location            | VS Code                                                                | WebStorm                                                                                                                        |
| ------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| HTML tag names                                          | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon> | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon>                                                          |
| Attribute names within HTML tags                        | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon> | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon>                                                          |
| Enumeration values within HTML tag attributes           | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon> | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon> (Does not support displaying enumeration value comments) |
| Event names within HTML tags                            |                                                                        | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon>                                                          |
| \`name\` attribute values within HTML slots               |                                                                        |                                                                                                                                 |
| \`part\` attribute names within CSS \`::part()\` selectors  |                                                                        | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon>                                                          |
| CSS custom property names within component-specific CSS |                                                                        | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon>                                                          |
| Global CSS custom property names                        | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon> | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon>                                                          |
| Global CSS class names                                  |                                                                        | <mdui-icon name="check--rounded" class="ide-support-icon"></mdui-icon>                                                          |
`,me=`# Installation

mdui can be installed via npm or directly included from a CDN. The recommended method is npm.

## Install via npm {#npm}

\`\`\`bash
npm install mdui --save
\`\`\`

### Full Import {#full-import}

To use all mdui components, import the following two files in your project's entry file:

\`\`\`js
import 'mdui/mdui.css';
import 'mdui';
\`\`\`

You can also import specific functions from mdui. For example, to import the [\`snackbar\`](/en/docs/2/functions/snackbar) function:

\`\`\`js
import { snackbar } from 'mdui';
\`\`\`

<mdui-collapse>
  <mdui-collapse-item>
    <mdui-button slot="header" variant="text">List all importable functions from mdui</mdui-button>
    <pre class="language-js"><code>import {
  $,
  dialog,
  alert,
  confirm,
  prompt,
  snackbar,
  getTheme,
  setTheme,
  getColorFromImage,
  setColorScheme,
  removeColorScheme,
  loadLocale,
  setLocale,
  getLocale,
  throttle,
  observeResize,
  breakpoint
} from 'mdui';</code></pre>
  </mdui-collapse-item>
</mdui-collapse>

### Cherry-picking Import {#cherry-picking}

To keep your bundle size down, import only the components and functions you need. For example, if you only need the [\`<mdui-button>\`](/en/docs/2/components/button) component and [\`snackbar\`](/en/docs/2/functions/snackbar) function, import them as follows:

\`\`\`js
// Always import the CSS file
import 'mdui/mdui.css';
// Import the <mdui-button> component
import 'mdui/components/button.js';
// Import the snackbar function
import { snackbar } from 'mdui/functions/snackbar.js';
\`\`\`

Each component or function documentation page provides details on how to cherry-pick imports.

<mdui-collapse>
  <mdui-collapse-item>
    <mdui-button slot="header" variant="text">List all components and functions supported for cherry-picking import</mdui-button>
    <pre class="language-js"><code>import 'mdui/components/avatar.js';
import 'mdui/components/badge.js';
import 'mdui/components/bottom-app-bar.js';
import 'mdui/components/button.js';
import 'mdui/components/button-icon.js';
import 'mdui/components/card.js';
import 'mdui/components/checkbox.js';
import 'mdui/components/chip.js';
import 'mdui/components/circular-progress.js';
import 'mdui/components/collapse.js';
import 'mdui/components/collapse-item.js';
import 'mdui/components/dialog.js';
import 'mdui/components/divider.js';
import 'mdui/components/dropdown.js';
import 'mdui/components/fab.js';
import 'mdui/components/icon.js';
import 'mdui/components/layout.js';
import 'mdui/components/layout-item.js';
import 'mdui/components/layout-main.js';
import 'mdui/components/linear-progress.js';
import 'mdui/components/list.js';
import 'mdui/components/list-item.js';
import 'mdui/components/list-subheader.js';
import 'mdui/components/menu.js';
import 'mdui/components/menu-item.js';
import 'mdui/components/navigation-bar.js';
import 'mdui/components/navigation-bar-item.js';
import 'mdui/components/navigation-drawer.js';
import 'mdui/components/navigation-rail.js';
import 'mdui/components/navigation-rail-item.js';
import 'mdui/components/radio.js';
import 'mdui/components/radio-group.js';
import 'mdui/components/range-slider.js';
import 'mdui/components/ripple.js';
import 'mdui/components/segmented-button.js';
import 'mdui/components/segmented-button-group.js';
import 'mdui/components/select.js';
import 'mdui/components/slider.js';
import 'mdui/components/snackbar.js';
import 'mdui/components/switch.js';
import 'mdui/components/tab.js';
import 'mdui/components/tab-panel.js';
import 'mdui/components/tabs.js';
import 'mdui/components/text-field.js';
import 'mdui/components/tooltip.js';
import 'mdui/components/top-app-bar.js';
import 'mdui/components/top-app-bar-title.js';
import { $ } from 'mdui/jq.js';
import { alert } from 'mdui/functions/alert.js';
import { breakpoint } from 'mdui/functions/breakpoint.js';
import { confirm } from 'mdui/functions/confirm.js';
import { dialog } from 'mdui/functions/dialog.js';
import { getColorFromImage } from 'mdui/functions/getColorFromImage.js';
import { getLocale } from 'mdui/functions/getLocale.js';
import { getTheme } from 'mdui/functions/getTheme.js';
import { loadLocale } from 'mdui/functions/loadLocale.js';
import { observeResize } from 'mdui/functions/observeResize.js';
import { prompt } from 'mdui/functions/prompt.js';
import { removeColorScheme } from 'mdui/functions/removeColorScheme.js';
import { setColorScheme } from 'mdui/functions/setColorScheme.js';
import { setLocale } from 'mdui/functions/setLocale.js';
import { setTheme } from 'mdui/functions/setTheme.js';
import { snackbar } from 'mdui/functions/snackbar.js';
import { throttle } from 'mdui/functions/throttle.js';</code></pre>
  </mdui-collapse-item>
</mdui-collapse>

## CDN {#cdn}

mdui can also be included directly via a CDN using \`<link>\` and \`<script>\` tags. Alternatively, you can download the CSS and JavaScript files for server deployment. Once included, all mdui components are available for use.

### Global Build {#global-build}

The global build of mdui exposes its functions as properties on the global \`mdui\` object.

\`\`\`html,playgroundId=184
<link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css">
<script src="https://unpkg.com/mdui@2/mdui.global.js"><\/script>

<mdui-button class="btn">Click me</mdui-button>

<script>
  document.querySelector('.btn').addEventListener('click', () => {
    mdui.snackbar({ message: 'Button clicked' });
  });
<\/script>
\`\`\`

### ES Module Build {#es-module}

The ES module build of mdui allows you to import it using ES module syntax from the CDN.

\`\`\`html,playgroundId=185
<link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css">

<mdui-button class="btn">Click me</mdui-button>

<script type="module">
  import { snackbar } from 'https://unpkg.com/mdui@2/mdui.esm.js';

  document.querySelector('.btn').addEventListener('click', () => {
    snackbar({ message: 'Button clicked' });
  });
<\/script>
\`\`\`
`,ue=`# Localization

mdui defaults to English. To support other languages, configure localization.

## Usage {#usage}

mdui provides three functions for localization:

- [\`loadLocale\`](/en/docs/2/functions/loadLocale): Loads locale modules. Accepts a loader function that takes a locale code and returns a Promise that resolves to the matching locale module. Call this function in your project's entry file.
- [\`setLocale\`](/en/docs/2/functions/setLocale): Starts switching to the given locale code and returns a promise that resolves once the new locale has loaded.
- [\`getLocale\`](/en/docs/2/functions/getLocale): Returns the active locale code.

Example usage:

\`\`\`js
import { loadLocale } from 'mdui/functions/loadLocale.js';
import { setLocale } from 'mdui/functions/setLocale.js';
import { getLocale } from 'mdui/functions/getLocale.js';

// Load locale modules in the entry point of your project
loadLocale((locale) => import(\`../node_modules/mdui/locales/\${locale}.js\`));

// Switch the locale and return a promise that resolves once the new locale has loaded
setLocale('zh-cn').then(() => {
  // You can use getLocale() to get the current locale code
  console.log(getLocale()); // zh-cn
});
\`\`\`

## Status Events {#event}

The \`mdui-localize-status\` event fires on \`window\` whenever a locale switch starts, finishes, or fails. You can listen to this event to execute custom operations, such as setting a locale preference cookie.

The \`detail.status\` string property tells you what kind of status change has occurred, and can be either \`loading\`, \`ready\`, or \`error\`:

<table>
  <thead>
    <tr>
      <th><code>detail.status</code></th>
      <th>description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>loading</code></td>
      <td>
        <p>A new locale has started to load.</p>
        <p>The <code>detail</code> object contains:</p>
        <ul>
          <li><code>loadingLocale</code>: Code of the locale that has started loading.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><code>ready</code></td>
      <td>
        <p>A new locale has successfully loaded.</p>
        <p>The <code>detail</code> object contains:</p>
        <ul>
          <li><code>readyLocale</code>: Code of the locale that has successfully loaded.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td><code>error</code></td>
      <td>
        <p>A new locale failed to load.</p>
        <p>The <code>detail</code> object contains:</p>
        <ul>
          <li><code>errorLocale</code>: Code of the locale that failed to load.</li>
          <li><code>errorMessage</code>: Error message from locale load failure.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

Example of using the status event:

\`\`\`js
window.addEventListener('mdui-localize-status', (event) => {
  if (event.detail.status === 'loading') {
    console.log(\`Loading new locale: \${event.detail.loadingLocale}\`);
  } else if (event.detail.status === 'ready') {
    console.log(\`Loaded new locale: \${event.detail.readyLocale}\`);
  } else if (event.detail.status === 'error') {
    console.error(
      \`Error loading locale \${event.detail.errorLocale}: \${event.detail.errorMessage}\`,
    );
  }
});
\`\`\`

## Approaches for loading locale modules {#load-locale}

### Lazy-load {#lazy-load}

Use [dynamic imports](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) to load each locale only when it becomes active. This is a good default because it minimizes the amount of code that your users will download and execute.

\`\`\`js
import { loadLocale } from 'mdui/functions/loadLocale.js';

loadLocale((locale) => import(\`../node_modules/mdui/locales/\${locale}.js\`));
\`\`\`

### Pre-load {#pre-load}

Download all required locale modules when the page loads. This eliminates additional downloads when switching languages, making language switching faster.

\`\`\`js
import { loadLocale } from 'mdui/functions/loadLocale.js';

const localizedTemplates = new Map([
  ['zh-cn', import(\`../node_modules/mdui/locales/zh-cn.js\`)],
  ['zh-tw', import(\`../node_modules/mdui/locales/zh-tw.js\`)],
]);

loadLocale(async (locale) => localizedTemplates.get(locale));
\`\`\`

### Static imports {#static-imports}

This method bundles all required locale modules into the same file as your project code, eliminating the need for separate locale downloads.

\`\`\`js
import { loadLocale } from 'mdui/functions/loadLocale.js';
import * as locale_zh_cn from 'mdui/locales/zh-cn.js';
import * as locale_zh_tw from 'mdui/locales/zh-tw.js';

const localizedTemplates = new Map([
  ['zh-cn', locale_zh_cn],
  ['zh-tw', locale_zh_tw],
]);

loadLocale(async (locale) => localizedTemplates.get(locale));
\`\`\`

## Loading Locale Modules via CDN {#cdn}

When using mdui via CDN, you can directly load locale modules from the CDN:

\`\`\`html
<script src="https://unpkg.com/mdui@2/mdui.global.js"><\/script>

<script>
  mdui.loadLocale(
    (locale) => import(\`https://unpkg.com/mdui@2/locales/\${locale}.js\`),
  );
  mdui.setLocale('zh-cn');
<\/script>
\`\`\`

## Supported Languages {#languages}

mdui supports the following locales:

| Language                         | Locale Code |
| -------------------------------- | ----------- |
| Arabic                           | ar-eg       |
| Azerbaijani                      | az-az       |
| Bulgarian                        | bg-bg       |
| Bangla (Bangladesh)              | bn-bd       |
| Belarusian                       | be-by       |
| Catalan                          | ca-es       |
| Czech                            | cs-cz       |
| Danish                           | da-dk       |
| German                           | de-de       |
| Greek                            | el-gr       |
| English (United Kingdom)         | en-gb       |
| English                          | en-us       |
| Spanish                          | es-es       |
| Estonian                         | et-ee       |
| Persian                          | fa-ir       |
| Finnish                          | fi-fi       |
| French (Belgium)                 | fr-be       |
| French (Canada)                  | fr-ca       |
| French (France)                  | fr-fr       |
| Irish (Ireland)                  | ga-ie       |
| Galician (Spain)                 | gl-es       |
| Hebrew                           | he-il       |
| Hindi                            | hi-in       |
| Croatian                         | hr-hr       |
| Hungarian                        | hu-hu       |
| Armenian                         | hy-am       |
| Indonesian                       | id-id       |
| Italian                          | it-it       |
| Icelandic                        | is-is       |
| Japanese                         | ja-jp       |
| Georgian                         | ka-ge       |
| Khmer                            | km-kh       |
| Kurdish (Kurmanji)               | kmr-iq      |
| Kannada                          | kn-in       |
| Kazakh                           | kk-kz       |
| Korean                           | ko-kr       |
| Lithuanian                       | lt-lt       |
| Latvian                          | lv-lv       |
| Macedonian                       | mk-mk       |
| Malayalam (India)                | ml-in       |
| Mongolian                        | mn-mn       |
| Malay (Malaysia)                 | ms-my       |
| Norwegian                        | nb-no       |
| Nepali                           | ne-np       |
| Dutch (Belgium)                  | nl-be       |
| Dutch                            | nl-nl       |
| Polish                           | pl-pl       |
| Portuguese (Brazil)              | pt-br       |
| Portuguese                       | pt-pt       |
| Romanian                         | ro-ro       |
| Russian                          | ru-ru       |
| Slovak                           | sk-sk       |
| Serbian                          | sr-rs       |
| Slovenian                        | sl-si       |
| Swedish                          | sv-se       |
| Tamil                            | ta-in       |
| Thai                             | th-th       |
| Turkish                          | tr-tr       |
| Urdu (Pakistan)                  | ur-pk       |
| Ukrainian                        | uk-ua       |
| Vietnamese                       | vi-vn       |
| Chinese (Simplified)             | zh-cn       |
| Chinese (Traditional, Hong Kong) | zh-hk       |
| Chinese (Traditional, Taiwan)    | zh-tw       |

## Submitting New Translations or Improvements {#contribute}

To contribute new translations or improvements to existing translations, please submit a pull request on GitHub. Translations are located in [\`packages/mdui/src/xliff\`](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/xliff) and can be edited directly on GitHub.
`,pe=`# TypeScript Support

mdui is developed with TypeScript, offering robust TypeScript support. All official mdui libraries include type declaration files for immediate use.

## Component Instance Types {#instance}

Occasionally, you may need to assert a JavaScript variable as an mdui component instance. You can import the corresponding component type directly from mdui.

For example, to import the Tooltip component type from the component file:

\`\`\`ts
import type { Tooltip } from 'mdui/components/tooltip.js';
\`\`\`

Alternatively, import the Tooltip component type directly from mdui:

\`\`\`ts
import type { Tooltip } from 'mdui';
\`\`\`

Then, you can assert a JavaScript variable as the Tooltip type:

\`\`\`ts
const tooltip = document.querySelector('mdui-tooltip') as Tooltip;
\`\`\`

Your IDE will automatically suggest the properties and methods of the \`tooltip\` variable.

When adding an event listener to the \`tooltip\` variable, the IDE will also suggest event names, event types, and the \`this\` context in the callback function:

\`\`\`ts
tooltip.addEventListener('open', function (event) {});
\`\`\`

## Event Types {#event}

Each component exports an interface mapping the component's event names to their corresponding event object types. The interface is named \`\${componentName}EventMap\`.

For example, the Tooltip component exports an interface named \`TooltipEventMap\`:

\`\`\`ts
export interface TooltipEventMap {
  open: CustomEvent<void>;
  opened: CustomEvent<void>;
  close: CustomEvent<void>;
  closed: CustomEvent<void>;
}
\`\`\`

You can import the \`TooltipEventMap\` interface from the component file:

\`\`\`ts
import type { TooltipEventMap } from 'mdui/components/tooltip.js';
\`\`\`

Or directly from mdui:

\`\`\`ts
import type { TooltipEventMap } from 'mdui';
\`\`\`

This interface only includes component-specific events. Since mdui components inherit from \`HTMLElement\`, they also support \`HTMLElement\` events. Use intersection types to get all event types for a component:

\`\`\`ts
type TooltipAndHTMLElementEventMap = TooltipEventMap & HTMLElementEventMap;
\`\`\`
`,he=`# Usage

mdui components are standard Web Components and can be used like \`<div>\` elements. Each component's documentation provides a comprehensive API, including attributes, methods, events, slots, CSS parts, and CSS custom properties.

This guide focuses on how to use Web Components.

## Attributes {#attribute}

Attributes are divided into HTML attributes and JavaScript properties. They usually correspond one-to-one and are synchronized. This means that updating an HTML attribute value also updates the JavaScript property value, and vice versa.

HTML attributes can be set directly in the component's HTML string. They can be read or modified using the \`getAttribute\` and \`setAttribute\` methods:

\`\`\`html
<mdui-button variant="text">Click me</mdui-button>

<script>
  const button = document.querySelector('mdui-button');

  // Modify HTML attribute
  button.setAttribute('variant', 'outlined');

  // Read HTML attribute
  console.log(button.getAttribute('variant')); // outlined
<\/script>
\`\`\`

JavaScript properties can be accessed directly on the component instance or set to modify the property value:

\`\`\`html
<mdui-button variant="text">Click me</mdui-button>

<script>
  const button = document.querySelector('mdui-button');

  // Set JavaScript property
  button.variant = 'outlined';

  // Read JavaScript property
  console.log(button.variant); // outlined
<\/script>
\`\`\`

Boolean attributes map to JavaScript properties that are \`true\` when the HTML attribute is present and \`false\` otherwise. However, mdui treats the string value \`false\` as the boolean value \`false\` for compatibility with certain frameworks.

\`\`\`html
<!-- This component has the disabled attribute, so the disabled property is true by default -->
<mdui-button disabled></mdui-button>

<script>
  const button = document.querySelector('mdui-button');

  button.removeAttribute('disabled'); // Equivalent to button.disabled = false;
  button.setAttribute('disabled', ''); // Equivalent to button.disabled = true;

  // Exception: setting to the string "false" value is equivalent to setting to the boolean value false
  button.setAttribute('disabled', 'false'); // Equivalent to button.disabled = false;
<\/script>
\`\`\`

For properties that are arrays, objects, or functions, there is only a JavaScript property; there is no corresponding HTML attribute. For example, the [\`<mdui-slider>\`](/en/docs/2/components/slider) component's [\`labelFormatter\`](/en/docs/2/components/slider#attributes-labelFormatter) property is a function, which can only be set using JavaScript property:

\`\`\`html
<mdui-slider></mdui-slider>

<script>
  const slider = document.querySelector('mdui-slider');
  slider.labelFormatter = (value) => \`\${value}%\`;
<\/script>
\`\`\`

Here's an example from the attribute documentation of the [\`<mdui-slider>\`](/en/docs/2/components/slider) component:

| HTML Attribute | JavaScript Property | reflect                                                                                |
| -------------- | ------------------- | -------------------------------------------------------------------------------------- |
| \`name\`         | \`name\`              | <mdui-icon name="check--rounded" style="user-select:none;font-size:1rem;"></mdui-icon> |
| \`value\`        | \`value\`             |                                                                                        |
|                | \`labelFormatter\`    |                                                                                        |

The \`name\` attribute of this component has both HTML and JavaScript properties, and the reflect column means that updating the JavaScript property also updates the HTML attribute. However, the \`value\` attribute does not reflect changes from the JavaScript property to the HTML attribute. The \`labelFormatter\` property only exists as a JavaScript property.

## Methods {#method}

Components provide public methods that trigger specific behaviors. For example, the [\`focus()\`](/en/docs/2/components/text-field#methods-focus) method of the [\`<mdui-text-field>\`](/en/docs/2/components/text-field) component sets the focus on the text field.

\`\`\`html
<mdui-text-field></mdui-text-field>

<script>
  const textField = document.querySelector('mdui-text-field');
  textField.focus();
<\/script>
\`\`\`

Refer to each component's documentation for a complete list of methods and parameters.

## Events {#event}

Components emit events in response to specific actions. For example, the [\`<mdui-dialog>\`](/en/docs/2/components/dialog) component emits an [\`open\`](/en/docs/2/components/dialog#events-open) event when it begins to open. These events can be listened to, enabling the execution of custom actions.

\`\`\`html
<mdui-dialog>Dialog</mdui-dialog>

<script>
  const dialog = document.querySelector('mdui-dialog');

  dialog.addEventListener('open', () => {
    console.log('This event is triggered when the dialog starts opening');
  });
<\/script>
\`\`\`

A comprehensive list of events and their parameters for each component can be found in their respective documentation pages.

When integrating mdui with other frameworks such as Vue, React, or Angular, you can use the framework's syntax to bind events. However, some frameworks, like React, may only support standard events like \`click\` and not custom events like \`open\`. In these cases, you may need to manually bind the event using \`addEventListener\` by obtaining a reference to the element.

For more information on using mdui with React, see the [Frameworks - React](/en/docs/2/frameworks/react) section.

## Slot {#slot}

Components often provide slots for inserting custom HTML content.

The default slot is the most common, used for plain HTML or text within the component. For example, the default slot of the [\`<mdui-button>\`](/en/docs/2/components/button) component sets the button's text:

\`\`\`html
<mdui-button>Click me</mdui-button>
\`\`\`

Some components also offer named slots. You should specify the slot name in the HTML's \`slot\` attribute. For example, the [\`<mdui-icon>\`](/en/docs/2/components/icon) component uses \`slot="start"\` to indicate a named slot called [\`start\`](/en/docs/2/components/button#slots-icon), positioning the icon on the left inside the component:

\`\`\`html
<mdui-button>
  <mdui-icon slot="start" name="settings"></mdui-icon>
  Settings
</mdui-button>
\`\`\`

For components with multiple named slots, the order doesn't matter. They just need to be inside the component, and the browser will automatically place them in the correct positions.

Refer to each component's documentation for a list of supported slots.

## CSS Custom Properties {#css-custom-properties}

mdui uses CSS Custom Properties, also known as CSS variables, to establish a series of [global design tokens](/en/docs/2/styles/design-tokens). These tokens are referenced by various components, enabling you to adjust the styles of mdui components globally.

For example, you can reduce the corner radius of all components by modifying the relevant CSS custom properties:

\`\`\`css
:root {
  --mdui-shape-corner-extra-small: 0.125rem;
  --mdui-shape-corner-small: 0.25rem;
  --mdui-shape-corner-medium: 0.375rem;
  --mdui-shape-corner-large: 0.5rem;
  --mdui-shape-corner-extra-large: 0.875rem;
}
\`\`\`

CSS custom properties can also be adjusted within a local scope. For example, you can reduce the corner radius for elements with the \`class="sharp"\` and their child elements by setting the appropriate CSS custom properties:

\`\`\`css
.sharp {
  --mdui-shape-corner-extra-small: 0.125rem;
  --mdui-shape-corner-small: 0.25rem;
  --mdui-shape-corner-medium: 0.375rem;
  --mdui-shape-corner-large: 0.5rem;
  --mdui-shape-corner-extra-large: 0.875rem;
}
\`\`\`

Certain components also provide unique CSS custom properties. These are scoped to specific components and do not include the \`--mdui\` prefix. For example, you can modify the \`z-index\` style of the [\`<mdui-dialog>\`](/en/docs/2/components/dialog) component by adjusting its \`--z-index\` property.

\`\`\`css
mdui-dialog {
  --z-index: 3000;
}
\`\`\`

Please refer to the documentation of each component for a list of supported CSS custom properties.

## CSS Part {#css-part}

mdui components use the shadow DOM for encapsulating styles and behaviors. However, standard CSS selectors cannot select elements within the shadow DOM. To overcome this, some components add a \`part\` attribute to elements within the shadow DOM. These elements can then be selected and styled using the \`::part\` CSS selector.

For example, the [\`button\`](/en/docs/2/components/button#cssParts-button) part modifies the inner padding of the button, while the [\`label\`](/en/docs/2/components/button#cssParts-label), [\`icon\`](/en/docs/2/components/button#cssParts-icon), and [\`end-icon\`](/en/docs/2/components/button#cssParts-end-icon) parts adjust the text color, left icon color, and right icon color, respectively:

\`\`\`html,example,playgroundId=186
<mdui-button class="custom-button" icon="explore" end-icon="flight">Button</mdui-button>

<style>
  .custom-button::part(button) {
    padding: 0 2rem;
  }

  .custom-button::part(label) {
    color: blue;
  }

  .custom-button::part(icon) {
    color: red;
  }

  .custom-button::part(end-icon) {
    color: yellow;
  }
</style>
\`\`\`

You can inspect component shadow DOM elements in your browser's developer tools to see their structure and default styles.

Before using CSS Part, check whether global CSS custom properties or component-specific CSS custom properties already cover your needs. If they do, prefer them for style customization.

For a list of publicly exposed \`part\` properties, please refer to the documentation of each component.

## Component Update Mechanism {#update-mechanism}

mdui components are built using [Lit](https://lit.dev/), a lightweight library that streamlines the development of Web Components. Understanding how components render and update can improve your experience with mdui components.

When you modify the properties of mdui components, the components will re-render. However, this re-rendering is not synchronous. When multiple property values change at the same time, Lit batches these changes until the next update cycle. This approach ensures that each component re-renders only once, regardless of how many properties change. Only the parts of the shadow DOM that actually change will be re-rendered.

In the example below, we set the \`disabled\` JavaScript property of a button to \`true\` and immediately query its HTML attribute. However, the component hasn't had a chance to re-render yet, so the queried HTML attribute remains \`false\`:

\`\`\`js
const button = document.querySelector('mdui-button');
button.disabled = true;

console.log(button.hasAttribute('disabled')); // false
\`\`\`

To ensure a component has completed re-rendering after a property value change, you can use the \`updateComplete\` property. This property returns a Promise that resolves once the component finishes re-rendering.

\`\`\`js
const button = document.querySelector('mdui-button');
button.disabled = true;

button.updateComplete.then(() => {
  console.log(button.hasAttribute('disabled')); // true
});
\`\`\`
`,ge=`# Introduction

hybrid-mdui extends MDUI 2 with Web Components from other projects and Material Design 3 Expressive features. The CDN examples below use upstream MDUI 2. Live component examples use the local build.

> You are currently reading the documentation for mdui 2!
>
> For mdui 1 documentation, please visit [www.mdui.org/docs/](https://www.mdui.org/docs/).

## Getting Started {#getting-started}

To use mdui, import the CSS and JS files from the CDN.

For npm installation instructions, refer to the [Installation](/en/docs/2/getting-started/installation) section.

**Importing Files**

Add the following lines to your page's \`<head>\` tag:

\`\`\`html
<link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css" />
<script src="https://unpkg.com/mdui@2/mdui.global.js"><\/script>
\`\`\`

To use the icon attribute (for example, \`icon="search"\` in \`<mdui-button icon="search"></mdui-button>\`), include the CSS file for the icon. Refer to [Using Material Icons](/en/docs/2/components/icon#usage-material-icons) for more information.

mdui works independently of third-party libraries and is ready to use once the files are included.

## Simplest Page Template {#template}

Below is the simplest page template. You can add more components and content to build your website.

\`\`\`html,playgroundId=183
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, shrink-to-fit=no"/>
    <meta name="renderer" content="webkit"/>

    <link rel="stylesheet" href="https://unpkg.com/mdui@2/mdui.css">
    <script src="https://unpkg.com/mdui@2/mdui.global.js"><\/script>
    <!-- Include the icon's CSS file if using the icon attribute -->

    <title>Hello, world!</title>
  </head>
  <body>
    <mdui-button>Hello, world!</mdui-button>
  </body>
</html>
\`\`\`

## Documentation sources {#sources}

The articles, component examples, logo and typography come from [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2). hybrid-mdui renders Markdown with [markdown-it](https://github.com/markdown-it/markdown-it) and implements the navigation, search and isolated previews. Search uses the [MDUI text field](/en/docs/2/components/text-field). The menu, theme toggle and copy actions use [MDUI icon buttons](/en/docs/2/components/button-icon).
`,be=`# @mdui/icons

\`@mdui/icons\` is a standalone package that contains all the Material Icons as individual files.

You can import only the icons you need without having to import the entire icon library. Therefore, using \`@mdui/icons\` can significantly reduce the size of your project bundle compared to using the [\`<mdui-icon>\`](/en/docs/2/components/icon) component.

## Installation {#installation}

You can install the package independently:

\`\`\`bash
npm install @mdui/icons --save
\`\`\`

## Usage {#usage}

After installation, you can import the necessary icon files:

\`\`\`js
import '@mdui/icons/search.js';
\`\`\`

Then, you can use the corresponding icon component in your HTML:

\`\`\`html
<mdui-icon-search></mdui-icon-search>
\`\`\`
`,ve=`# Dark Mode

All mdui components support dark mode and can automatically switch themes based on the operating system's settings.

<style>
.dark-mode-light-visible,
.dark-mode-dark-visible {
  display: none;
}

.mdui-theme-light {
  .dark-mode-light-visible {
    display: inline-block;
  }
}
.mdui-theme-dark {
  .dark-mode-dark-visible {
    display: inline-block;
  }
}

@media (prefers-color-scheme: light) {
  .mdui-theme-auto .dark-mode-light-visible {
    display: inline-block;
  }
}
@media (prefers-color-scheme: dark) {
  .mdui-theme-auto .dark-mode-dark-visible {
    display: inline-block;
  }
}
</style>

Click the <mdui-icon class="dark-mode-light-visible" name="light_mode--outlined" style="vertical-align: middle"></mdui-icon><mdui-icon class="dark-mode-dark-visible" name="dark_mode--outlined" style="vertical-align: middle"></mdui-icon> icons in the top-right corner of the documentation page to switch between light and dark themes and preview components in both modes.

To enable dark mode, add the \`mdui-theme-dark\` class to the \`<html>\` tag:

\`\`\`html
<html class="mdui-theme-dark"></html>
\`\`\`

For automatic theme switching based on the operating system settings, use the \`mdui-theme-auto\` class:

\`\`\`html
<html class="mdui-theme-auto"></html>
\`\`\`

You can apply different themes to different containers within a page. For example, the following example sets dark mode on the \`<html>\` tag, but a nested \`<div>\` uses the \`mdui-theme-light\` class. As a result, elements within this div display in light mode, while the rest of the page remains in dark mode:

\`\`\`html
<html class="mdui-theme-dark">
  <body>
    <div class="mdui-theme-light">
      <!-- Elements in light mode here -->
    </div>

    <!-- Elements in dark mode here -->
  </body>
</html>
\`\`\`

mdui also provides two functions for convenient theme manipulation:

- [\`getTheme\`](/en/docs/2/functions/getTheme): Retrieves the current theme on the entire page or a specified element.
- [\`setTheme\`](/en/docs/2/functions/setTheme): Applies a theme to the entire page or a specified element.

---

Note: mdui sets \`color\` and \`background-color\` styles on \`:root\`, \`.mdui-theme-light\`, \`.mdui-theme-dark\`, and \`.mdui-theme-auto\` selectors. If you prefer different styles, feel free to override these defaults.

For example, to set the background color to pure white and text color to pure black in light mode, and vice versa in dark mode, use the following CSS:

\`\`\`css
:root,
.mdui-theme-light {
  color: #000;
  background-color: #fff;
}

.mdui-theme-dark {
  color: #fff;
  background-color: #000;
}

@media (prefers-color-scheme: dark) {
  .mdui-theme-auto {
    color: #fff;
    background-color: #000;
  }
}
\`\`\`
`,fe=`# Design Tokens

Design tokens are a common way to organize and manage design systems.

They turn reusable values such as colors, fonts, and spacing into variables that can be used consistently across a design system.

<style>
.design-tokens-color {
  display: inline-block;
  vertical-align: middle;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: var(--mdui-shape-corner-extra-small);
}

.design-tokens-shape-corner {
  display: inline-block;
  vertical-align: middle;
  width: 5rem;
  height: 5rem;
  background-color: rgb(var(--mdui-color-primary));
}

.design-tokens-typescale-display-large {
  line-height: var(--mdui-typescale-display-large-line-height);
  font-size: var(--mdui-typescale-display-large-size);
  letter-spacing: var(--mdui-typescale-display-large-tracking);
  font-weight: var(--mdui-typescale-display-large-weight);
}

.design-tokens-typescale-display-medium {
  line-height: var(--mdui-typescale-display-medium-line-height);
  font-size: var(--mdui-typescale-display-medium-size);
  letter-spacing: var(--mdui-typescale-display-medium-tracking);
  font-weight: var(--mdui-typescale-display-medium-weight);
}

.design-tokens-typescale-display-small {
  line-height: var(--mdui-typescale-display-small-line-height);
  font-size: var(--mdui-typescale-display-small-size);
  letter-spacing: var(--mdui-typescale-display-small-tracking);
  font-weight: var(--mdui-typescale-display-small-weight);
}

.design-tokens-typescale-headline-large {
  line-height: var(--mdui-typescale-headline-large-line-height);
  font-size: var(--mdui-typescale-headline-large-size);
  letter-spacing: var(--mdui-typescale-headline-large-tracking);
  font-weight: var(--mdui-typescale-headline-large-weight);
}

.design-tokens-typescale-headline-medium {
  line-height: var(--mdui-typescale-headline-medium-line-height);
  font-size: var(--mdui-typescale-headline-medium-size);
  letter-spacing: var(--mdui-typescale-headline-medium-tracking);
  font-weight: var(--mdui-typescale-headline-medium-weight);
}

.design-tokens-typescale-headline-small {
  line-height: var(--mdui-typescale-headline-small-line-height);
  font-size: var(--mdui-typescale-headline-small-size);
  letter-spacing: var(--mdui-typescale-headline-small-tracking);
  font-weight: var(--mdui-typescale-headline-small-weight);
}

.design-tokens-typescale-title-large {
  line-height: var(--mdui-typescale-title-large-line-height);
  font-size: var(--mdui-typescale-title-large-size);
  letter-spacing: var(--mdui-typescale-title-large-tracking);
  font-weight: var(--mdui-typescale-title-large-weight);
}

.design-tokens-typescale-title-medium {
  line-height: var(--mdui-typescale-title-medium-line-height);
  font-size: var(--mdui-typescale-title-medium-size);
  letter-spacing: var(--mdui-typescale-title-medium-tracking);
  font-weight: var(--mdui-typescale-title-medium-weight);
}

.design-tokens-typescale-title-small {
  line-height: var(--mdui-typescale-title-small-line-height);
  font-size: var(--mdui-typescale-title-small-size);
  letter-spacing: var(--mdui-typescale-title-small-tracking);
  font-weight: var(--mdui-typescale-title-small-weight);
}

.design-tokens-typescale-label-large {
  line-height: var(--mdui-typescale-label-large-line-height);
  font-size: var(--mdui-typescale-label-large-size);
  letter-spacing: var(--mdui-typescale-label-large-tracking);
  font-weight: var(--mdui-typescale-label-large-weight);
}

.design-tokens-typescale-label-medium {
  line-height: var(--mdui-typescale-label-medium-line-height);
  font-size: var(--mdui-typescale-label-medium-size);
  letter-spacing: var(--mdui-typescale-label-medium-tracking);
  font-weight: var(--mdui-typescale-label-medium-weight);
}

.design-tokens-typescale-label-small {
  line-height: var(--mdui-typescale-label-small-line-height);
  font-size: var(--mdui-typescale-label-small-size);
  letter-spacing: var(--mdui-typescale-label-small-tracking);
  font-weight: var(--mdui-typescale-label-small-weight);
}

.design-tokens-typescale-body-large {
  line-height: var(--mdui-typescale-body-large-line-height);
  font-size: var(--mdui-typescale-body-large-size);
  letter-spacing: var(--mdui-typescale-body-large-tracking);
  font-weight: var(--mdui-typescale-body-large-weight);
}

.design-tokens-typescale-body-medium {
  line-height: var(--mdui-typescale-body-medium-line-height);
  font-size: var(--mdui-typescale-body-medium-size);
  letter-spacing: var(--mdui-typescale-body-medium-tracking);
  font-weight: var(--mdui-typescale-body-medium-weight);
}

.design-tokens-typescale-body-small {
  line-height: var(--mdui-typescale-body-small-line-height);
  font-size: var(--mdui-typescale-body-small-size);
  letter-spacing: var(--mdui-typescale-body-small-tracking);
  font-weight: var(--mdui-typescale-body-small-weight);
}

.design-tokens-state-layer {
  display: inline-block;
  vertical-align: middle;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: var(--mdui-shape-corner-extra-small);
}

.design-tokens-elevation {
  display: inline-block;
  vertical-align: middle;
  width: 3rem;
  height: 3rem;
  border-radius: var(--mdui-shape-corner-extra-small);
}
</style>

mdui uses global CSS custom properties to implement Design Tokens, keeping styles consistent across all components. By modifying these properties, you can globally adjust the styles of all mdui components. For your own styles, prioritize using these CSS custom properties to maintain consistency with mdui component styles. This also ensures your styles update synchronously when modifying dynamic color schemes.

## Color {#color}

mdui provides CSS custom properties for both light and dark modes. In light mode, the property is named \`--mdui-color-{name}-light\`, and in dark mode, it's \`--mdui-color-{name}-dark\`.

Additionally, mdui provides CSS custom properties named \`--mdui-color-{name}\`. This property references \`--mdui-color-{name}-light\` in light mode and \`--mdui-color-{name}-dark\` in dark mode, enabling automatic color switching based on the current mode.

To modify specific colors, adjust both \`--mdui-color-{name}-light\` and \`--mdui-color-{name}-dark\`. When reading CSS custom properties, use the \`--mdui-color-{name}\` property.

These CSS custom properties store three comma-separated RGB channel values. Here's an example of how to use color CSS custom properties:

\`\`\`css
/* Modify the color value of primary */
:root {
  --mdui-color-primary-light: 103, 80, 164;
  --mdui-color-primary-dark: 208, 188, 255;
}

/* Set the background color of the foo element to primary */
.foo {
  background-color: rgb(var(--mdui-color-primary));
}

/* Set the background color of the bar element to primary with 0.8 opacity */
.bar {
  background-color: rgba(var(--mdui-color-primary), 0.8);
}
\`\`\`

To generate a new color scheme, use the [\`setColorScheme\`](/en/docs/2/functions/setColorScheme) function. This function generates a complete color scheme based on the provided color.

<table>
  <thead>
    <tr>
      <th>Color Name</th>
      <th>CSS Custom Property</th>
      <th>Default</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowspan="3">Primary</th>
      <td><code>--mdui-color-primary-light</code></td>
      <td><code>103, 80, 164</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-primary-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-primary-dark</code></td>
      <td><code>208, 188, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-primary-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-primary</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-primary))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Primary container</th>
      <td><code>--mdui-color-primary-container-light</code></td>
      <td><code>234, 221, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-primary-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-primary-container-dark</code></td>
      <td><code>79, 55, 139</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-primary-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-primary-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-primary-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On primary</th>
      <td><code>--mdui-color-on-primary-light</code></td>
      <td><code>255, 255, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-primary-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-primary-dark</code></td>
      <td><code>55, 30, 115</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-primary-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-primary</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-primary))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On primary container</th>
      <td><code>--mdui-color-on-primary-container-light</code></td>
      <td><code>33, 0, 94</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-primary-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-primary-container-dark</code></td>
      <td><code>234, 221, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-primary-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-primary-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-primary-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Inverse primary</th>
      <td><code>--mdui-color-inverse-primary-light</code></td>
      <td><code>208, 188, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-primary-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-inverse-primary-dark</code></td>
      <td><code>103, 80, 164</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-primary-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-inverse-primary</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-primary))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Secondary</th>
      <td><code>--mdui-color-secondary-light</code></td>
      <td><code>98, 91, 113</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-secondary-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-secondary-dark</code></td>
      <td><code>204, 194, 220</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-secondary-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-secondary</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-secondary))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Secondary container</th>
      <td><code>--mdui-color-secondary-container-light</code></td>
      <td><code>232, 222, 248</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-secondary-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-secondary-container-dark</code></td>
      <td><code>74, 68, 88</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-secondary-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-secondary-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-secondary-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On secondary</th>
      <td><code>--mdui-color-on-secondary-light</code></td>
      <td><code>255, 255, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-secondary-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-secondary-dark</code></td>
      <td><code>51, 45, 65</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-secondary-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-secondary</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-secondary))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On secondary container</th>
      <td><code>--mdui-color-on-secondary-container-light</code></td>
      <td><code>30, 25, 43</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-secondary-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-secondary-container-dark</code></td>
      <td><code>232, 222, 248</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-secondary-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-secondary-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-secondary-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Tertiary</th>
      <td><code>--mdui-color-tertiary-light</code></td>
      <td><code>125, 82, 96</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-tertiary-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-tertiary-dark</code></td>
      <td><code>239, 184, 200</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-tertiary-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-tertiary</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-tertiary))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Tertiary container</th>
      <td><code>--mdui-color-tertiary-container-light</code></td>
      <td><code>255, 216, 228</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-tertiary-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-tertiary-container-dark</code></td>
      <td><code>99, 59, 72</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-tertiary-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-tertiary-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-tertiary-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On tertiary</th>
      <td><code>--mdui-color-on-tertiary-light</code></td>
      <td><code>255, 255, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-tertiary-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-tertiary-dark</code></td>
      <td><code>73, 37, 50</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-tertiary-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-tertiary</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-tertiary))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On tertiary container</th>
      <td><code>--mdui-color-on-tertiary-container-light</code></td>
      <td><code>55, 11, 30</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-tertiary-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-tertiary-container-dark</code></td>
      <td><code>255, 216, 228</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-tertiary-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-tertiary-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-tertiary-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface</th>
      <td><code>--mdui-color-surface-light</code></td>
      <td><code>254, 247, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-dark</code></td>
      <td><code>20, 18, 24</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface dim</th>
      <td><code>--mdui-color-surface-dim-light</code></td>
      <td><code>222, 216, 225</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-dim-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-dim-dark</code></td>
      <td><code>20, 18, 24</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-dim-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-dim</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-dim))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface bright</th>
      <td><code>--mdui-color-surface-bright-light</code></td>
      <td><code>254, 247, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-bright-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-bright-dark</code></td>
      <td><code>59, 56, 62</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-bright-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-bright</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-bright))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface container lowest</th>
      <td><code>--mdui-color-surface-container-lowest-light</code></td>
      <td><code>255, 255, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-lowest-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-lowest-dark</code></td>
      <td><code>15, 13, 19</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-lowest-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-lowest</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-lowest))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface container low</th>
      <td><code>--mdui-color-surface-container-low-light</code></td>
      <td><code>247, 242, 250</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-low-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-low-dark</code></td>
      <td><code>29, 27, 32</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-low-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-low</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-low))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface container</th>
      <td><code>--mdui-color-surface-container-light</code></td>
      <td><code>243, 237, 247</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-dark</code></td>
      <td><code>33, 31, 38</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface container high</th>
      <td><code>--mdui-color-surface-container-high-light</code></td>
      <td><code>236, 230, 240</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-high-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-high-dark</code></td>
      <td><code>43, 41, 48</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-high-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-high</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-high))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface container highest</th>
      <td><code>--mdui-color-surface-container-highest-light</code></td>
      <td><code>230, 224, 233</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-highest-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-highest-dark</code></td>
      <td><code>54, 52, 59</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-highest-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-container-highest</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-container-highest))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface variant</th>
      <td><code>--mdui-color-surface-variant-light</code></td>
      <td><code>231, 224, 236</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-variant-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-variant-dark</code></td>
      <td><code>73, 69, 79</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-variant-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-variant</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-variant))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On surface</th>
      <td><code>--mdui-color-on-surface-light</code></td>
      <td><code>28, 27, 31</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-surface-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-surface-dark</code></td>
      <td><code>230, 225, 229</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-surface-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-surface</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-surface))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On surface variant</th>
      <td><code>--mdui-color-on-surface-variant-light</code></td>
      <td><code>73, 69, 78</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-surface-variant-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-surface-variant-dark</code></td>
      <td><code>202, 196, 208</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-surface-variant-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-surface-variant</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-surface-variant))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Inverse surface</th>
      <td><code>--mdui-color-inverse-surface-light</code></td>
      <td><code>49, 48, 51</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-surface-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-inverse-surface-dark</code></td>
      <td><code>230, 225, 229</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-surface-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-inverse-surface</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-surface))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Inverse on surface</th>
      <td><code>--mdui-color-inverse-on-surface-light</code></td>
      <td><code>244, 239, 244</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-on-surface-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-inverse-on-surface-dark</code></td>
      <td><code>49, 48, 51</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-on-surface-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-inverse-on-surface</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-inverse-on-surface))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Background</th>
      <td><code>--mdui-color-background-light</code></td>
      <td><code>254, 247, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-background-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-background-dark</code></td>
      <td><code>20, 18, 24</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-background-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-background</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-background))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On background</th>
      <td><code>--mdui-color-on-background-light</code></td>
      <td><code>28, 27, 31</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-background-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-background-dark</code></td>
      <td><code>230, 225, 229</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-background-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-background</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-background))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Error</th>
      <td><code>--mdui-color-error-light</code></td>
      <td><code>179, 38, 30</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-error-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-error-dark</code></td>
      <td><code>242, 184, 181</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-error-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-error</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-error))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Error container</th>
      <td><code>--mdui-color-error-container-light</code></td>
      <td><code>249, 222, 220</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-error-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-error-container-dark</code></td>
      <td><code>140, 29, 24</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-error-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-error-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-error-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On error</th>
      <td><code>--mdui-color-on-error-light</code></td>
      <td><code>255, 255, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-error-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-error-dark</code></td>
      <td><code>96, 20, 16</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-error-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-error</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-error))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">On error container</th>
      <td><code>--mdui-color-on-error-container-light</code></td>
      <td><code>65, 14, 11</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-error-container-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-error-container-dark</code></td>
      <td><code>249, 222, 220</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-error-container-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-on-error-container</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-on-error-container))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Outline</th>
      <td><code>--mdui-color-outline-light</code></td>
      <td><code>121, 116, 126</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-outline-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-outline-dark</code></td>
      <td><code>147, 143, 153</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-outline-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-outline</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-outline))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Outline variant</th>
      <td><code>--mdui-color-outline-variant-light</code></td>
      <td><code>196, 199, 197</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-outline-variant-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-outline-variant-dark</code></td>
      <td><code>68, 71, 70</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-outline-variant-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-outline-variant</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-outline-variant))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Shadow</th>
      <td><code>--mdui-color-shadow-light</code></td>
      <td><code>0, 0, 0</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-shadow-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-shadow-dark</code></td>
      <td><code>0, 0, 0</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-shadow-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-shadow</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-shadow))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Surface tint</th>
      <td><code>--mdui-color-surface-tint-color-light</code></td>
      <td><code>103, 80, 164</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-tint-color-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-tint-color-dark</code></td>
      <td><code>208, 188, 255</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-tint-color-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-surface-tint-color</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-surface-tint-color))"></div></td>
    </tr>
    <tr>
      <th rowspan="3">Scrim</th>
      <td><code>--mdui-color-scrim-light</code></td>
      <td><code>0, 0, 0</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-scrim-light))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-scrim-dark</code></td>
      <td><code>0, 0, 0</code></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-scrim-dark))"></div></td>
    </tr>
    <tr>
      <td><code>--mdui-color-scrim</code></td>
      <td></td>
      <td><div class="design-tokens-color" style="background-color:rgb(var(--mdui-color-scrim))"></div></td>
    </tr>
  </tbody>
</table>

### Additional dynamic color roles {#dynamic-roles}

After [setColorScheme](/en/docs/2/functions/setColorScheme), the following roles are also available in the target scope. Each has a current value and explicit \`-light\` and \`-dark\` RGB values.

- \`--mdui-color-{primary|secondary|tertiary}-fixed\`, \`--mdui-color-{primary|secondary|tertiary}-fixed-dim\`
- \`--mdui-color-on-{primary|secondary|tertiary}-fixed\`, \`--mdui-color-on-{primary|secondary|tertiary}-fixed-variant\`
- \`--mdui-color-{primary|secondary|tertiary|error}-dim\`
- \`--mdui-color-{primary|secondary|tertiary|error|neutral|neutral-variant}-palette-key-color\`
- \`--mdui-color-surface-tint\` = \`--mdui-color-surface-tint-color\`

[Color role sources and AndroidX references](/en/docs/2/styles/dynamic-color#sources)

## Corner Radius {#shape-corner}

mdui provides 7 corner radius sizes. These CSS custom properties allow you to adjust the corner radius:

\`\`\`css
/* Modify the corner radius size of extra-small */
:root {
  --mdui-shape-corner-extra-small: 0.3rem;
}

/* Set the corner radius of the foo element to extra-small */
.foo {
  border-radius: var(--mdui-shape-corner-extra-small);
}
\`\`\`

| CSS Custom Property               | Default   | Example                                                                                                   |
| --------------------------------- | --------- | --------------------------------------------------------------------------------------------------------- |
| \`--mdui-shape-corner-none\`        | \`0\`       | <div class="design-tokens-shape-corner" style="border-radius:var(--mdui-shape-corner-none)"></div>        |
| \`--mdui-shape-corner-extra-small\` | \`0.25rem\` | <div class="design-tokens-shape-corner" style="border-radius:var(--mdui-shape-corner-extra-small)"></div> |
| \`--mdui-shape-corner-small\`       | \`0.5rem\`  | <div class="design-tokens-shape-corner" style="border-radius:var(--mdui-shape-corner-small)"></div>       |
| \`--mdui-shape-corner-medium\`      | \`0.75rem\` | <div class="design-tokens-shape-corner" style="border-radius:var(--mdui-shape-corner-medium)"></div>      |
| \`--mdui-shape-corner-large\`       | \`1rem\`    | <div class="design-tokens-shape-corner" style="border-radius:var(--mdui-shape-corner-large)"></div>       |
| \`--mdui-shape-corner-extra-large\` | \`1.75rem\` | <div class="design-tokens-shape-corner" style="border-radius:var(--mdui-shape-corner-extra-large)"></div> |
| \`--mdui-shape-corner-full\`        | \`1000rem\` | <div class="design-tokens-shape-corner" style="border-radius:var(--mdui-shape-corner-full)"></div>        |

## Typography {#typescale}

mdui provides 15 typography styles. Each style includes properties for line height, font size, letter spacing, and font weight.

Here's an example of how to use these properties:

\`\`\`css
/* Modify the text style of Body large */
:root {
  --mdui-typescale-body-large-line-height: 1.6rem;
  --mdui-typescale-body-large-size: 1.2rem;
  --mdui-typescale-body-large-tracking: 0.01rem;
  --mdui-typescale-body-large-weight: 400;
}

/* Set the text style of the foo element to Body large */
.foo {
  line-height: var(--mdui-typescale-body-large-line-height);
  font-size: var(--mdui-typescale-body-large-size);
  letter-spacing: var(--mdui-typescale-body-large-tracking);
  font-weight: var(--mdui-typescale-body-large-weight);
}
\`\`\`

<table>
  <thead>
    <tr>
      <th>CSS Custom Property</th>
      <th>Default</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>--mdui-typescale-display-large-line-height</code></td>
      <td><code>4rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-display-large">Display large</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-large-size</code></td>
      <td><code>3.5625rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-large-tracking</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-large-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-medium-line-height</code></td>
      <td><code>3.25rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-display-medium">Display medium</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-medium-size</code></td>
      <td><code>2.8125rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-medium-tracking</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-medium-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-small-line-height</code></td>
      <td><code>2.75rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-display-small">Display small</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-small-size</code></td>
      <td><code>2.25rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-small-tracking</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-display-small-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-large-line-height</code></td>
      <td><code>2.5rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-headline-large">Headline large</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-large-size</code></td>
      <td><code>2rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-large-tracking</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-large-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-medium-line-height</code></td>
      <td><code>2.25rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-headline-medium">Headline medium</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-medium-size</code></td>
      <td><code>1.75rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-medium-tracking</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-medium-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-small-line-height</code></td>
      <td><code>2rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-headline-small">Headline small</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-small-size</code></td>
      <td><code>1.5rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-small-tracking</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-headline-small-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-large-line-height</code></td>
      <td><code>1.75rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-title-large">Title large</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-large-size</code></td>
      <td><code>1.375rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-large-tracking</code></td>
      <td><code>0</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-large-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-medium-line-height</code></td>
      <td><code>1.5rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-title-medium">Title medium</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-medium-size</code></td>
      <td><code>1rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-medium-tracking</code></td>
      <td><code>0.009375rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-medium-weight</code></td>
      <td><code>500</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-small-line-height</code></td>
      <td><code>1.25rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-title-small">Title small</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-small-size</code></td>
      <td><code>0.875rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-small-tracking</code></td>
      <td><code>0.00625rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-title-small-weight</code></td>
      <td><code>500</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-large-line-height</code></td>
      <td><code>1.25rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-label-large">Label large</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-large-size</code></td>
      <td><code>0.875rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-large-tracking</code></td>
      <td><code>0.00625rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-large-weight</code></td>
      <td><code>500</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-medium-line-height</code></td>
      <td><code>1rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-label-medium">Label medium</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-medium-size</code></td>
      <td><code>0.75rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-medium-tracking</code></td>
      <td><code>0.03125rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-medium-weight</code></td>
      <td><code>500</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-small-line-height</code></td>
      <td><code>0.375rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-label-small">Label small</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-small-size</code></td>
      <td><code>0.6875rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-small-tracking</code></td>
      <td><code>0.03125rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-label-small-weight</code></td>
      <td><code>500</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-large-line-height</code></td>
      <td><code>1.5rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-body-large">Body large</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-large-size</code></td>
      <td><code>1rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-large-tracking</code></td>
      <td><code>0.009375rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-large-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-medium-line-height</code></td>
      <td><code>1.25rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-body-medium">Body medium</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-medium-size</code></td>
      <td><code>0.875rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-medium-tracking</code></td>
      <td><code>0.015625rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-medium-weight</code></td>
      <td><code>400</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-small-line-height</code></td>
      <td><code>1rem</code></td>
      <th rowspan="4"><div class="design-tokens-typescale-body-small">Body small</div></th>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-small-size</code></td>
      <td><code>0.75rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-small-tracking</code></td>
      <td><code>0.025rem</code></td>
    </tr>
    <tr>
      <td><code>--mdui-typescale-body-small-weight</code></td>
      <td><code>400</code></td>
    </tr>
  </tbody>
</table>

## State Layer Opacity {#state-layer}

mdui components, such as [\`<mdui-button>\`](/en/docs/2/components/button), use a semi-transparent overlay layer during interaction states like hover, focus, press, and drag. The opacity of this layer can be adjusted by modifying the following CSS custom properties:

\`\`\`css
/* Modify the opacity of the state layer */
:root {
  --mdui-state-layer-hover: 0.08;
  --mdui-state-layer-focus: 0.12;
  --mdui-state-layer-pressed: 0.12;
  --mdui-state-layer-dragged: 0.16;
}
\`\`\`

| CSS Custom Property          | Default | Example                                                                                                      |
| ---------------------------- | ------- | ------------------------------------------------------------------------------------------------------------ |
| \`--mdui-state-layer-hover\`   | \`0.08\`  | <div class="design-tokens-state-layer" style="background-color:rgba(var(--mdui-color-primary), 0.08)"></div> |
| \`--mdui-state-layer-focus\`   | \`0.12\`  | <div class="design-tokens-state-layer" style="background-color:rgba(var(--mdui-color-primary), 0.12)"></div> |
| \`--mdui-state-layer-pressed\` | \`0.12\`  | <div class="design-tokens-state-layer" style="background-color:rgba(var(--mdui-color-primary), 0.12)"></div> |
| \`--mdui-state-layer-dragged\` | \`0.16\`  | <div class="design-tokens-state-layer" style="background-color:rgba(var(--mdui-color-primary), 0.16)"></div> |

## Elevation {#elevation}

mdui components use elevation to create depth with shadows. You can adjust these shadows by modifying the CSS custom properties:

\`\`\`css
/* Modify the elevation of level1 */
:root {
  --mdui-elevation-level1:
    0 0.5px 1.5px 0 rgba(var(--mdui-color-shadow), 19%),
    0 0 1px 0 rgba(var(--mdui-color-shadow), 3.9%);
}

/* Set the elevation of the foo element to level1 */
.foo {
  box-shadow: var(--mdui-elevation-level1);
}
\`\`\`

| CSS Custom Property       | Default                                                                                                        | Example                                                                                      |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| \`--mdui-elevation-level0\` | \`none\`                                                                                                         | <div class="design-tokens-elevation" style="box-shadow: var(--mdui-elevation-level0)"></div> |
| \`--mdui-elevation-level1\` | \`0 0.5px 1.5px 0 rgba(var(--mdui-color-shadow), 19%), 0 0 1px 0 rgba(var(--mdui-color-shadow), 3.9%)\`          | <div class="design-tokens-elevation" style="box-shadow: var(--mdui-elevation-level1)"></div> |
| \`--mdui-elevation-level2\` | \`0 0.85px 3px 0 rgba(var(--mdui-color-shadow), 19%), 0 0.25px 1px 0 rgba(var(--mdui-color-shadow), 3.9%)\`      | <div class="design-tokens-elevation" style="box-shadow: var(--mdui-elevation-level2)"></div> |
| \`--mdui-elevation-level3\` | \`0 1.25px 5px 0 rgba(var(--mdui-color-shadow), 19%), 0 0.3333px 1.5px 0 rgba(var(--mdui-color-shadow), 3.9%)\`  | <div class="design-tokens-elevation" style="box-shadow: var(--mdui-elevation-level3)"></div> |
| \`--mdui-elevation-level4\` | \`0 1.85px 6.25px 0 rgba(var(--mdui-color-shadow), 19%), 0 0.5px 1.75px 0 rgba(var(--mdui-color-shadow), 3.9%)\` | <div class="design-tokens-elevation" style="box-shadow: var(--mdui-elevation-level4)"></div> |
| \`--mdui-elevation-level5\` | \`0 2.75px 9px 0 rgba(var(--mdui-color-shadow), 19%), 0 0.25px 3px 0 rgba(var(--mdui-color-shadow), 3.9%)\`      | <div class="design-tokens-elevation" style="box-shadow: var(--mdui-elevation-level5)"></div> |

## Animation {#motion}

mdui components incorporate animations, with customizable easing curves and durations. These properties can be adjusted using CSS custom properties:

\`\`\`css
/* Modify the standard easing curve and short1 duration */
:root {
  --mdui-motion-easing-standard: cubic-bezier(0.2, 0, 0, 1);
  --mdui-motion-duration-short1: 40ms;
}

/* Apply the standard easing curve and short1 duration to the transition effect of the foo element */
.foo {
  transition: all var(--mdui-motion-duration-short1)
    var(--mdui-motion-easing-standard);
}
\`\`\`

<table>
  <thead>
    <tr>
      <th>Type</th>
      <th>CSS Custom Property</th>
      <th>Default</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th rowspan="7">Easing Curve</th>
      <td><code>--mdui-motion-easing-linear</code></td>
      <td><code>cubic-bezier(0, 0, 1, 1)</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-easing-standard</code></td>
      <td><code>cubic-bezier(0.2, 0, 0, 1)</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-easing-standard-accelerate</code></td>
      <td><code>cubic-bezier(0.3, 0, 1, 1)</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-easing-standard-decelerate</code></td>
      <td><code>cubic-bezier(0, 0, 0, 1)</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-easing-emphasized</code></td>
      <td><code>var(--mdui-motion-easing-standard)</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-easing-emphasized-accelerate</code></td>
      <td><code>cubic-bezier(0.3, 0, 0.8, 0.15)</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-easing-emphasized-decelerate</code></td>
      <td><code>cubic-bezier(0.05, 0.7, 0.1, 1)</code></td>
    </tr>
    <tr>
      <th rowspan="16">Duration</th>
      <td><code>--mdui-motion-duration-short1</code></td>
      <td><code>50ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-short2</code></td>
      <td><code>100ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-short3</code></td>
      <td><code>150ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-short4</code></td>
      <td><code>200ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-medium1</code></td>
      <td><code>250ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-medium2</code></td>
      <td><code>300ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-medium3</code></td>
      <td><code>350ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-medium4</code></td>
      <td><code>400ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-long1</code></td>
      <td><code>450ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-long2</code></td>
      <td><code>500ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-long3</code></td>
      <td><code>550ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-long4</code></td>
      <td><code>600ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-extra-long1</code></td>
      <td><code>700ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-extra-long2</code></td>
      <td><code>800ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-extra-long3</code></td>
      <td><code>900ms</code></td>
    </tr>
    <tr>
      <td><code>--mdui-motion-duration-extra-long4</code></td>
      <td><code>1000ms</code></td>
    </tr>
  </tbody>
</table>

## Breakpoint {#breakpoint}

mdui components adjust their layout based on various breakpoints, which are provided through CSS custom properties. Here's an example of how to modify a breakpoint:

\`\`\`css
/* Modify the breakpoint value for sm */
:root {
  --mdui-breakpoint-sm: 560px;
}
\`\`\`

Note that CSS custom properties cannot be used in media queries. For example, the following usage is incorrect:

\`\`\`css
/* Incorrect usage. CSS custom properties cannot be used in media queries */
@media (min-width: var(--mdui-breakpoint-sm)) {
}
\`\`\`

To determine breakpoints in JavaScript, use the [\`breakpoint\`](/en/docs/2/functions/breakpoint) function.

| CSS Custom Property     | Default  |
| ----------------------- | -------- |
| \`--mdui-breakpoint-xs\`  | \`0px\`    |
| \`--mdui-breakpoint-sm\`  | \`600px\`  |
| \`--mdui-breakpoint-md\`  | \`840px\`  |
| \`--mdui-breakpoint-lg\`  | \`1080px\` |
| \`--mdui-breakpoint-xl\`  | \`1440px\` |
| \`--mdui-breakpoint-xxl\` | \`1920px\` |
`,ye=`# Dynamic Color

mdui supports dynamic theming. Given a color value, mdui generates a complete color scheme. It can also extract the dominant color from a wallpaper and build a color scheme from it.

## Try dynamic color {#preview}

Use the [color picker](/en/docs/2/components/color-picker) to choose a seed color or select an image to extract colors locally. Switch between phone and watch with the segmented buttons and drag the contrast slider to compare light and dark themes. Selecting the active variant or platform again keeps it selected. CMF and watch Content accept a second seed.

<hybrid-color-preview></hybrid-color-preview>

[AndroidX](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/androidMain/kotlin/androidx/compose/material3/DynamicTonalPalette.android.kt) can access system color resources. Web pages derive colors from the supplied seeds and cannot read the Android wallpaper or system palette directly.

See [variants and versions](/en/docs/2/functions/setColorScheme#variants) and [implementation sources](#sources).

A color scheme in mdui is a set of CSS custom properties. mdui components reference these properties for their color values, enabling you to update the entire color scheme simultaneously. Refer to [Design Tokens - Color](/en/docs/2/styles/design-tokens#color) for a complete list of CSS custom properties.

## Generating a Color Scheme {#color-scheme}

The [\`setColorScheme\`](/en/docs/2/functions/setColorScheme) function generates a color scheme. It accepts a hexadecimal color value, generates a color scheme based on it, and applies it to the \`<html>\` element of the page. For example:

\`\`\`js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// Generate a color scheme based on #0061a4 and set the <html> element to that color scheme
setColorScheme('#0061a4');
\`\`\`

You can specify the \`target\` property in the second parameter to apply the color scheme to a specific element. For example:

\`\`\`js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// Generate a color scheme based on #0061a4 and apply it to the .foo element
setColorScheme('#0061a4', {
  target: document.querySelector('.foo'),
});
\`\`\`

By default, the generated color scheme includes the colors listed in [Design Tokens - Color](/en/docs/2/styles/design-tokens#color). You can include custom color groups by specifying the \`customColors\` property in the second parameter. Provide your custom color names and values as shown:

\`\`\`js
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

// Generate a color scheme based on #0061a4, modify the value of the existing error color group, and add a new music color group
setColorScheme('#0061a4', {
  customColors: [
    {
      name: 'error',
      value: '#69F0AE',
    },
    {
      name: 'music',
      value: '#FFC107',
    },
  ],
});
\`\`\`

A custom color group includes four CSS custom properties:

- \`--mdui-color-{name}\`
- \`--mdui-color-on-{name}\`
- \`--mdui-color-{name}-container\`
- \`--mdui-color-on-{name}-container\`

Here, \`{name}\` is the custom color \`name\` you provided in the \`customColors\` field.

Custom color names can be existing color names from the default color scheme, such as \`primary\`, \`secondary\`, \`tertiary\`, and \`error\` — these are all included in the default color scheme. If you specify these values as custom color names, the corresponding four CSS custom properties in the generated color scheme will use the color values you specified. For example, in the above example, the custom color name \`error\` is specified, and since \`error\` is an existing color name in the default color scheme, its corresponding CSS custom properties are used by mdui components to represent error states. Now, because the color value is set to a green color, the error state in mdui components will also become green.

Custom color names can also be new ones, such as \`music\` in the example above, which does not exist in the default color scheme. In this case, the generated color scheme includes four additional CSS custom properties, which you can reference in your own styles:

\`\`\`html
<style>
  .music {
    background-color: rgb(var(--mdui-color-music));
    color: rgb(var(--mdui-color-on-music));
  }

  .music-container {
    background-color: rgb(var(--mdui-color-music-container));
    color: rgb(var(--mdui-color-on-music-container));
  }
</style>

<div class="music">Music</div>
<div class="music-container">Music Container</div>
\`\`\`

You can also use the [\`removeColorScheme\`](/en/docs/2/functions/removeColorScheme) function to remove a color scheme. Specify a parameter to remove the color scheme from a specific element. By default, it removes the color scheme from the \`<html>\` element.

## Extracting Colors from Wallpaper {#from-wallpaper}

The [\`getColorFromImage\`](/en/docs/2/functions/getColorFromImage) function extracts the dominant color from an image. It returns a Promise that resolves to the extracted hexadecimal color value.

You can use this color value with the [\`setColorScheme\`](/en/docs/2/functions/setColorScheme) function to set the color scheme. For example:

\`\`\`js
import { getColorFromImage } from 'mdui/functions/getColorFromImage.js';
import { setColorScheme } from 'mdui/functions/setColorScheme.js';

const image = new Image();
image.src = 'image1.png';

getColorFromImage(image).then((color) => setColorScheme(color));
\`\`\`

## Implementation sources {#sources}

Algorithms compiled directly from [Google Material Color Utilities](https://github.com/material-foundation/material-color-utilities/tree/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript) ([\`e7dd2e6\`](https://github.com/material-foundation/material-color-utilities/commit/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1), [Apache-2.0](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/LICENSE)).

| Feature | Source and use |
| --- | --- |
| Variants, modes, contrast and version selection | Google MCU · [DynamicScheme](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/dynamic_scheme.ts), [2025](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/color_spec_2025.ts) |
| Two-seed CMF | Google MCU · [SchemeCmf](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/scheme/scheme_cmf.ts), [2026](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/color_spec_2026.ts) |
| Second seed on watch Content | Google MCU · [SchemeContent](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/scheme/scheme_content.ts) |
| Color roles, fixed colors and palette keys | Google MCU · [MaterialDynamicColors](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/dynamiccolor/material_dynamic_colors.ts) |
| Custom color harmonization | Google MCU · [Blend.harmonize](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/blend/blend.ts) |
| Image quantization and ranking | Google MCU · [QuantizerCelebi](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/quantize/quantizer_celebi.ts), [Score](https://github.com/material-foundation/material-color-utilities/blob/e7dd2e6b54aa20d9a820aa11598a020e04ff9aa1/typescript/score/score.ts) |
| Color role naming and usage | Reference only · AndroidX Compose Material 3 · [ColorScheme](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ColorScheme.kt), [DynamicTonalPalette](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/androidMain/kotlin/androidx/compose/material3/DynamicTonalPalette.android.kt) |
| Existing calls, scope and CSS variable conventions | Retained from [MDUI 2](https://github.com/zdhxiong/mdui/tree/v2/packages/mdui/src/functions) |
| Multi-seed API, sampling limit, nested theme switching and live preview | Implemented in hybrid-mdui |
| Preview controls | MDUI 2 [Select](/en/docs/2/components/select), [Segmented buttons](/en/docs/2/components/segmented-button), [Slider](/en/docs/2/components/slider), [Buttons](/en/docs/2/components/button) and the hybrid-mdui [Color Picker](/en/docs/2/components/color-picker). The demo keeps the active selection and uses the browser file picker. |
`,xe='# Typography\n\nmdui offers the `mdui-prose` CSS class for enhancing the styling of articles and the `mdui-table` CSS class for improving table styles.\n\n## Article Styling {#prose}\n\nTo enhance the overall visual presentation of an article, including `<table>` elements, apply the `mdui-prose` class to the parent element of the article:\n\n```html\n<div class="mdui-prose">\n  <h1>Heading</h1>\n  <p>Body</p>\n  <table></table>\n</div>\n```\n\n## Table Styling {#table}\n\nTo improve the visual presentation of a table, apply the `mdui-table` class to the `<table>` element:\n\n```html\n<table class="mdui-table"></table>\n```\n\nFor horizontal scrolling within an element, apply the `mdui-table` class to the parent element of the `<table>`:\n\n```html\n<div class="mdui-table">\n  <table></table>\n</div>\n```\n',ke=Object.assign({"../en/ai/llms.md":t,"../en/ai/mcp.md":o,"../en/components/avatar.md":i,"../en/components/badge.md":a,"../en/components/bottom-app-bar.md":d,"../en/components/button-group.md":r,"../en/components/button-icon.md":l,"../en/components/button.md":s,"../en/components/card.md":c,"../en/components/checkbox.md":m,"../en/components/chip.md":u,"../en/components/circular-progress.md":p,"../en/components/collapse.md":h,"../en/components/color-picker.md":g,"../en/components/dialog.md":b,"../en/components/divider.md":v,"../en/components/dropdown.md":f,"../en/components/fab-menu.md":y,"../en/components/fab.md":x,"../en/components/icon.md":k,"../en/components/layout.md":w,"../en/components/linear-progress.md":T,"../en/components/list.md":I,"../en/components/loading-indicator.md":S,"../en/components/menu.md":C,"../en/components/navigation-bar.md":j,"../en/components/navigation-drawer.md":_,"../en/components/navigation-rail.md":M,"../en/components/radio.md":L,"../en/components/range-slider.md":E,"../en/components/segmented-button.md":D,"../en/components/select.md":A,"../en/components/slider.md":O,"../en/components/snackbar.md":z,"../en/components/split-button.md":P,"../en/components/switch.md":H,"../en/components/tabs.md":$,"../en/components/text-field.md":B,"../en/components/tooltip.md":U,"../en/components/top-app-bar.md":q,"../en/frameworks/angular.md":F,"../en/frameworks/others.md":R,"../en/frameworks/react.md":W,"../en/frameworks/vue.md":G,"../en/functions/alert.md":J,"../en/functions/breakpoint.md":N,"../en/functions/confirm.md":V,"../en/functions/dialog.md":Q,"../en/functions/getColorFromImage.md":Y,"../en/functions/getLocale.md":X,"../en/functions/getTheme.md":K,"../en/functions/jq.md":Z,"../en/functions/loadLocale.md":ee,"../en/functions/observeResize.md":ne,"../en/functions/prompt.md":te,"../en/functions/removeColorScheme.md":oe,"../en/functions/setColorScheme.md":ie,"../en/functions/setLocale.md":ae,"../en/functions/setTheme.md":de,"../en/functions/snackbar.md":re,"../en/functions/throttle.md":le,"../en/getting-started/faq.md":se,"../en/getting-started/ide-support.md":ce,"../en/getting-started/installation.md":me,"../en/getting-started/localization.md":ue,"../en/getting-started/typescript-support.md":pe,"../en/getting-started/usage.md":he,"../en/index.md":ge,"../en/libraries/icons.md":be,"../en/styles/dark-mode.md":ve,"../en/styles/design-tokens.md":fe,"../en/styles/dynamic-color.md":ye,"../en/styles/prose.md":xe}),we=Object.fromEntries(Object.entries(ke).map(([e,n])=>[e.split("/").slice(2).join("/").slice(0,-3),n]));export{we as default};
