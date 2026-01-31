import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_pickKxfC.mjs';
import { manifest } from './manifest_CcJ0olZa.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/about.astro.mjs');
const _page3 = () => import('./pages/notes/rss.xml.astro.mjs');
const _page4 = () => import('./pages/notes/_---page_.astro.mjs');
const _page5 = () => import('./pages/notes/_---slug_.astro.mjs');
const _page6 = () => import('./pages/og-image/_---slug_.png.astro.mjs');
const _page7 = () => import('./pages/posts/_---page_.astro.mjs');
const _page8 = () => import('./pages/posts/_---slug_.astro.mjs');
const _page9 = () => import('./pages/rss.xml.astro.mjs');
const _page10 = () => import('./pages/tags/_tag_/_---page_.astro.mjs');
const _page11 = () => import('./pages/tags.astro.mjs');
const _page12 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/about.astro", _page2],
    ["src/pages/notes/rss.xml.ts", _page3],
    ["src/pages/notes/[...page].astro", _page4],
    ["src/pages/notes/[...slug].astro", _page5],
    ["src/pages/og-image/[...slug].png.ts", _page6],
    ["src/pages/posts/[...page].astro", _page7],
    ["src/pages/posts/[...slug].astro", _page8],
    ["src/pages/rss.xml.ts", _page9],
    ["src/pages/tags/[tag]/[...page].astro", _page10],
    ["src/pages/tags/index.astro", _page11],
    ["src/pages/index.astro", _page12]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "middlewareSecret": "aa4c5f2f-d940-4ead-8942-1f307eaa24c7",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
