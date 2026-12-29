// Table structure and fragment names follow the MDUI 2 component pages.
export function renderApi(components, md, t) {
  if (!components?.length) return '';
  const escape = md.utils.escapeHtml;
  const names = {
    attributes: t('属性', 'Attributes'),
    properties: t('JavaScript 属性', 'Properties'),
    methods: t('方法', 'Methods'),
    events: t('事件', 'Events'),
    slots: t('插槽', 'Slots'),
    cssParts: 'CSS Parts',
    cssProperties: t('CSS 自定义属性', 'CSS custom properties'),
  };
  const code = (value) => (value ? `<code>${escape(value)}</code>` : '–');
  const table = (key, rows, prefix) => {
    if (!rows?.length) return '';
    const id = prefix + key;
    const headers =
      key === 'attributes'
        ? [
            t('HTML 属性', 'HTML attribute'),
            t('JavaScript 属性', 'Property'),
            'Reflect',
            t('类型', 'Type'),
            t('默认值', 'Default'),
          ]
        : [t('名称', 'Name')];
    const body = rows
      .map((row) => {
        const anchor = id + '-' + (row.name || 'default');
        const cells =
          key === 'attributes'
            ? [
                code(row.attribute),
                code(row.name),
                row.reflects
                  ? '<mdui-icon name="check--rounded" aria-label="true"></mdui-icon>'
                  : '',
                code(row.type),
                code(row.default),
              ]
            : [code(row.name || 'default')];
        return `<tr id="${anchor}">${cells.map((cell, i) => `<td>${i ? cell : `<a href="#${anchor}">${cell}</a>`}</td>`).join('')}</tr>
        ${row.description ? `<tr><td colspan="${headers.length}">${md.render(row.description)}</td></tr>` : ''}`;
      })
      .join('');
    return `<h3>${names[key]} {#${id}}</h3><div class="mdui-table">
      <table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${body}</tbody></table></div>`;
  };
  return components
    .map(({ tagName, sections }) => {
      const many = components.length > 1;
      const prefix = many ? tagName + '-' : '';
      return (
        `<h2>${many ? code(tagName) + ' ' : ''}API {#${prefix}api}</h2>` +
        Object.entries(sections)
          .map(([key, rows]) => table(key, rows, prefix))
          .join('')
      );
    })
    .join('');
}
