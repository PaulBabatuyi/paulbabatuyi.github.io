import { d as createAstro, c as createComponent, r as renderComponent, a as renderTemplate, b as addAttribute, m as maybeRenderHead } from './astro/server_G-kjrpww.mjs';
import 'piccolore';
import { $ as $$FormattedDate } from './FormattedDate_xSWXv2wi.mjs';

const $$Astro = createAstro("http://localhost:4321");
const $$PostPreview = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PostPreview;
  const { as: Tag = "div", post, withDesc = false } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "FormattedDate", $$FormattedDate, { "class": "min-w-30 font-semibold text-gray-600 dark:text-gray-400", "date": post.data.publishDate })} ${renderComponent($$result, "Tag", Tag, {}, { "default": ($$result2) => renderTemplate`${post.data.draft && renderTemplate`${maybeRenderHead()}<span class="text-red-500">(Draft) </span>`}<a class="cactus-link"${addAttribute(`/posts/${post.id}/`, "href")}> ${post.data.title} </a> ` })} ${withDesc && renderTemplate`<q class="line-clamp-3 italic">${post.data.description}</q>`}`;
}, "C:/Users/user/Documents/React Native/personal-site/src/components/blog/PostPreview.astro", void 0);

export { $$PostPreview as $ };
