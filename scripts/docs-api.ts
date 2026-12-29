import path from 'node:path';
import {
  getAllComponents,
  isAttribute,
  isMethod,
  isProperty,
} from './common/build/component.js';
import { docComponents } from './common/build/docs.js';
import {
  getI18nData,
  getI18nItem,
  i18nLanguages,
} from './common/build/i18n.js';
import type { I18nDataSection, I18nLanguage } from './common/build/i18n.js';
import type { Plugin } from 'vite';

const manifest = path.resolve('packages/mdui/custom-elements.json');

// Use the same component declarations, page mapping and translations as MDUI's
// editor integrations. Keep the full manifest and Node helpers out of the browser.
function buildApi(language: I18nLanguage) {
  const translations = getI18nData(language);
  // 新增组件可能暂时只在 Markdown 中维护 API 表格。
  const components = getAllComponents(manifest).filter(
    ({ tagName }) => translations[tagName],
  );
  const byTag = new Map(
    components.map((component) => {
      const { tagName, members } = component;
      const sections = {
        attributes: members.filter(isAttribute),
        properties: members
          .filter(isProperty)
          .filter((field) => !field.attribute),
        methods: members.filter(isMethod),
        events: component.events?.filter((event) => event.description),
        slots: component.slots,
        cssParts: component.cssParts,
        cssProperties: component.cssProperties,
      };
      const entries = Object.entries(sections).map(([key, items]) => {
        const section =
          key === 'attributes' ? 'properties' : (key as I18nDataSection);
        const fields = items?.map((item) => {
          const { name } = item;
          const description =
            section === 'properties'
              ? getI18nItem(tagName, section, name, language).description
              : getI18nItem(tagName, section, name, language);
          const field =
            'kind' in item && item.kind === 'field' ? item : undefined;
          return {
            name,
            description,
            attribute: field?.attribute,
            reflects: field?.reflects,
            type: field?.type?.text
              .replace(/\/\*[\s\S]*?\*\//g, '')
              .replace(/^\s*\|/, '')
              .replace(/\s+/g, ' ')
              .trim(),
            default: field?.default,
          };
        });
        return [key, fields];
      });
      return [
        tagName,
        { tagName, sections: Object.fromEntries(entries) },
      ] as const;
    }),
  );
  return Object.fromEntries(
    Object.entries(docComponents).map(([page, tags]) => [
      page,
      tags.map((tag) => byTag.get(tag)).filter(Boolean),
    ]),
  );
}

export function docsApi(): Plugin {
  const modules = new Map(
    i18nLanguages.map((language) => ['virtual:mdui-api/' + language, language]),
  );
  return {
    name: 'mdui-docs-api',
    resolveId(id) {
      if (modules.has(id)) return '\0' + id;
    },
    load(id) {
      if (!id.startsWith('\0')) return;
      const language = modules.get(id.slice(1));
      if (!language) return;
      this.addWatchFile(manifest);
      return `export default ${JSON.stringify(buildApi(language))};`;
    },
  };
}
