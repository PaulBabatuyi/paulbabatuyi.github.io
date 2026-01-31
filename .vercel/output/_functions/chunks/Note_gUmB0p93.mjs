import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, r as renderComponent, a as renderTemplate, F as Fragment } from './astro/server_G-kjrpww.mjs';
import 'piccolore';
import { r as renderEntry } from './_astro_content_BB1jjXQv.mjs';
import { $ as $$FormattedDate } from './FormattedDate_xSWXv2wi.mjs';

const $$Astro = createAstro("http://localhost:4321");
const $$Note = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Note;
  const { as: Tag = "div", note, isPreview = false } = Astro2.props;
  const { Content } = await renderEntry(note);
  return renderTemplate`${maybeRenderHead()}<article${addAttribute([isPreview && "bg-global-text/5 inline-grid rounded-md px-4 py-3"], "class:list")}${addAttribute(isPreview ? false : true, "data-pagefind-body")}> ${renderComponent($$result, "Tag", Tag, { "class:list": ["title", { "text-base": isPreview }] }, { "default": async ($$result2) => renderTemplate`${isPreview ? renderTemplate`<a class="cactus-link"${addAttribute(`/notes/${note.id}/`, "href")}> ${note.data.title} </a>` : renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": async ($$result3) => renderTemplate`${note.data.title}` })}`}` })} ${renderComponent($$result, "FormattedDate", $$FormattedDate, { "dateTimeOptions": {
    hour: "2-digit",
    minute: "2-digit",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit"
  }, "date": note.data.publishDate })} <div${addAttribute(["prose prose-sm prose-cactus mt-4 max-w-none [&>p:last-of-type]:mb-0", { "line-clamp-6": isPreview }], "class:list")}> ${renderComponent($$result, "Content", Content, {})} </div> </article>`;
}, "C:/Users/user/Documents/React Native/personal-site/src/components/note/Note.astro", void 0);

export { $$Note as $ };
