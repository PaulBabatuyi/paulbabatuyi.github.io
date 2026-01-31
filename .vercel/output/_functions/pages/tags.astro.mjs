import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_G-kjrpww.mjs';
import 'piccolore';
import { g as getAllPosts, c as getUniqueTagsWithCount } from '../chunks/post_Dg56bT2r.mjs';
import { $ as $$Base } from '../chunks/Base_DkjqKL0l.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const allPosts = await getAllPosts();
  const allTags = getUniqueTagsWithCount(allPosts);
  const meta = {
    description: "A list of all the topics I've written about in my posts",
    title: "All Tags"
  };
  return renderTemplate`${renderComponent($$result, "PageLayout", $$Base, { "meta": meta }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<h1 class="title mb-6">Tags</h1> <ul class="space-y-4"> ${allTags.map(([tag, val]) => renderTemplate`<li class="flex items-center gap-x-2"> <a class="cactus-link inline-block"${addAttribute(`/tags/${tag}/`, "href")}${addAttribute(`View posts with the tag: ${tag}`, "title")}>
&#35;${tag} </a> <span class="inline-block">
- ${val} Post${val > 1 && "s"} </span> </li>`)} </ul> ` })}`;
}, "C:/Users/user/Documents/React Native/personal-site/src/pages/tags/index.astro", void 0);

const $$file = "C:/Users/user/Documents/React Native/personal-site/src/pages/tags/index.astro";
const $$url = "/tags";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
