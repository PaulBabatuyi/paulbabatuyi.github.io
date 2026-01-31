import { d as createAstro, c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../../../chunks/astro/server_G-kjrpww.mjs';
import 'piccolore';
import { r as renderEntry } from '../../../chunks/_astro_content_BB1jjXQv.mjs';
import { $ as $$Icon } from '../../../chunks/Icon_Dr0sWPB0.mjs';
import { $ as $$PostPreview } from '../../../chunks/PostPreview_C4o7bxmK.mjs';
import { $ as $$Paginator } from '../../../chunks/Paginator_CSEdziqi.mjs';
import { b as getTagMeta, g as getAllPosts, a as getUniqueTags } from '../../../chunks/post_Dg56bT2r.mjs';
import { $ as $$Base } from '../../../chunks/Base_DkjqKL0l.mjs';
import { c as collectionDateSort } from '../../../chunks/date_C5eOp9jn.mjs';
export { renderers } from '../../../renderers.mjs';

const $$Astro = createAstro("http://localhost:4321");
const getStaticPaths = (async ({ paginate }) => {
  const allPosts = await getAllPosts();
  const sortedPosts = allPosts.sort(collectionDateSort);
  const uniqueTags = getUniqueTags(sortedPosts);
  return uniqueTags.flatMap((tag) => {
    const postsWithTag = sortedPosts.filter((post) => post.data.tags.includes(tag));
    return paginate(postsWithTag, {
      pageSize: 10,
      params: { tag }
    });
  });
});
const $$ = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
  const { page } = Astro2.props;
  const { tag } = Astro2.params;
  const tagMeta = await getTagMeta(tag);
  const TagContent = tagMeta ? (await renderEntry(tagMeta)).Content : null;
  const meta = {
    description: tagMeta?.data.description ?? `View all posts with the tag - ${tag}`,
    title: tagMeta?.data.title ?? `Posts about ${tag}`
  };
  const paginationProps = {
    ...page.url.prev && {
      prevUrl: {
        text: "\u2190 Previous Tags",
        url: page.url.prev
      }
    },
    ...page.url.next && {
      nextUrl: {
        text: "Next Tags \u2192",
        url: page.url.next
      }
    }
  };
  return renderTemplate`${renderComponent($$result, "PageLayout", $$Base, { "meta": meta }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<nav class="mb-8" aria-label="Breadcrumbs"> <ul class="flex items-center"> <li class="flex items-center"> <a class="text-accent" href="/tags/">Tags</a> ${renderComponent($$result2, "Icon", $$Icon, { "aria-hidden": "true", "name": "mdi:chevron-right", "class": "mx-1.5" })} </li> <li aria-current="page" class=""><span aria-hidden="true">#</span>${tag}</li> </ul> </nav> <h1 class="title capitalize">${tagMeta?.data.title ?? `Posts about ${tag}`}</h1> <div class="prose prose-sm prose-cactus mb-16 max-w-none"> ${tagMeta?.data.description && renderTemplate`<p>${tagMeta.data.description}</p>`} ${TagContent && renderTemplate`${renderComponent($$result2, "TagContent", TagContent, {})}`} </div> <ul class="space-y-4"> ${page.data.map((p) => renderTemplate`<li class="grid gap-1 sm:grid-cols-[auto_1fr]"> ${renderComponent($$result2, "PostPreview", $$PostPreview, { "as": "h2", "post": p })} </li>`)} </ul> ${renderComponent($$result2, "Pagination", $$Paginator, { ...paginationProps })} ` })}`;
}, "C:/Users/user/Documents/React Native/personal-site/src/pages/tags/[tag]/[...page].astro", void 0);

const $$file = "C:/Users/user/Documents/React Native/personal-site/src/pages/tags/[tag]/[...page].astro";
const $$url = "/tags/[tag]/[...page]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$,
	file: $$file,
	getStaticPaths,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
