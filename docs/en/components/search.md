# Search Component

Focus the search bar to display suggestions or custom results. Try typing “lake” or use the arrow keys to pick a destination.

## Usage {#usage}

```js
import 'mdui/components/search.js';
```

```ts
import type { Search, SearchSuggestion } from 'mdui/components/search.js';
```

```html,example,expandable
<mdui-search placeholder="Search destinations" empty-text="No destinations found"></mdui-search>
<p><output></output></p>

<script>
  const search = document.querySelector('mdui-search');
  const output = document.querySelector('output');
  search.suggestions = [
    { text: 'West Lake', supportingText: 'Hangzhou', group: 'Recent', icon: 'history' },
    { text: 'Qiandao Lake', group: 'Explore', icon: 'place' },
    { text: 'Mount Huangshan', group: 'Explore', icon: 'place' }
  ];
  search.addEventListener('suggestion-select', (event) => {
    output.value = event.detail.suggestion.text;
  });
  search.addEventListener('submit', (event) => {
    output.value = event.detail.value;
  });
  search.addEventListener('clear', () => { output.value = ''; });
</script>
```

Set `suggestions` in JavaScript. Mix strings with objects that provide `text` for display and an optional `value` to insert on selection. The value defaults to `text`. Use an MDUI icon name for `icon`. Adjacent entries with the same `group` share a heading.

Use ↑ and ↓ to highlight an option. Enter selects it or submits a nonempty query when nothing is highlighted. Enter during IME composition does not submit. Escape and the back button collapse the view. Call `event.preventDefault()` on `submit` to keep it open. Set `name` to include the value in a form.

## Layouts {#layouts}

The default `variant="contained"` keeps separate rounded surfaces for the bar and results. `divided` uses a divider inside one surface. `view-mode="auto"` switches from fullscreen on compact screens to docked on wider screens. Choose `docked` or `fullscreen` to override it. Fullscreen fills the preview frame in this example.

```html,example,expandable
<mdui-search variant="divided" view-mode="fullscreen" placeholder="Search files">
  <mdui-avatar slot="actions">M</mdui-avatar>
</mdui-search>
<script>
  document.querySelector('mdui-search').suggestions = ['Notes.md', 'Travel.pdf', 'Lake.jpg'];
</script>
```

## Custom results {#results}

Local filtering matches substrings of `text`, `supportingText` and `value` regardless of case. For server results set `filter="false"` and replace `suggestions` with a new array after `input`. Leave `suggestions` unset to render your own content and handle its interactions through the default slot.

```html,example,expandable
<mdui-search view-mode="docked" placeholder="Search or pick a tag">
  <mdui-list>
    <mdui-list-item icon="star">Favorites</mdui-list-item>
    <mdui-list-item icon="schedule">Recent</mdui-list-item>
  </mdui-list>
</mdui-search>
<script>
  const search = document.querySelector('mdui-search');
  search.querySelectorAll('mdui-list-item').forEach((item) => {
    item.onclick = () => {
      search.value = item.textContent;
      search.collapse();
    };
  });
</script>
```

## Design and implementation {#sources}

- Layout and appearance follow [Google Material Design 3 Search](https://m3.material.io/components/search/guidelines) and AndroidX Compose Material 3’s Expressive implementation in [SearchBar.kt](https://github.com/androidx/androidx/blob/35c039a510f61d107b3d6d3abc110e730960613d/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/SearchBar.kt).
- Interactions, variants and suggestion data are adapted from [next.md3.io Search](https://next.md3.io/components/search/) · [floor/material 4b6ed23](https://github.com/floor/material/tree/4b6ed23811ae5abc367683202294ab828a206c2e/src/components/search) (MIT, see `LICENSE.floor`). hybrid-mdui implements a Lit web component with MDUI lists and icon buttons, adding local filtering, form integration and slots.
