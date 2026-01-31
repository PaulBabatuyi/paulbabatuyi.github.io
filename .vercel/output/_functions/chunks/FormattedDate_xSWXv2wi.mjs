import { d as createAstro, c as createComponent, m as maybeRenderHead, b as addAttribute, s as spreadAttributes, a as renderTemplate } from './astro/server_G-kjrpww.mjs';
import { g as getFormattedDate } from './date_C5eOp9jn.mjs';
import 'clsx';

const $$Astro = createAstro("http://localhost:4321");
const $$FormattedDate = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$FormattedDate;
  const { date, dateTimeOptions, ...attrs } = Astro2.props;
  const postDate = getFormattedDate(date, dateTimeOptions);
  const ISO = date.toISOString();
  return renderTemplate`${maybeRenderHead()}<time${addAttribute(ISO, "datetime")}${addAttribute(ISO, "title")}${spreadAttributes(attrs)}>${postDate}</time>`;
}, "C:/Users/user/Documents/React Native/personal-site/src/components/FormattedDate.astro", void 0);

export { $$FormattedDate as $ };
