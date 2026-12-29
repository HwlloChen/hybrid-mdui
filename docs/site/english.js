export const loadApi = () => import('virtual:mdui-api/en');
const files = import.meta.glob('../en/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});
export default Object.fromEntries(
  Object.entries(files).map(([name, body]) => [
    name.split('/').slice(2).join('/').slice(0, -3),
    body,
  ]),
);
