import { c as createComponent, m as maybeRenderHead, b as addAttribute, r as renderComponent, a as renderTemplate } from '../chunks/astro/server_G-kjrpww.mjs';
import 'piccolore';
import { g as getCollection } from '../chunks/_astro_content_BB1jjXQv.mjs';
import { $ as $$PostPreview } from '../chunks/PostPreview_C4o7bxmK.mjs';
import { $ as $$Note } from '../chunks/Note_gUmB0p93.mjs';
import { $ as $$Icon } from '../chunks/Icon_Dr0sWPB0.mjs';
import { g as getAllPosts } from '../chunks/post_Dg56bT2r.mjs';
import { $ as $$Base } from '../chunks/Base_DkjqKL0l.mjs';
import { c as collectionDateSort } from '../chunks/date_C5eOp9jn.mjs';
export { renderers } from '../renderers.mjs';

const $$SocialList = createComponent(($$result, $$props, $$slots) => {
  const socialLinks = [
    {
      friendlyName: "Email",
      link: "mailto:paulbabatuyi@gmail.com",
      name: "mdi:email"
    },
    {
      friendlyName: "Github",
      link: "https://github.com/paulbabatuyi",
      name: "mdi:github"
    },
    {
      friendlyName: "LinkedIn",
      link: "https://linkedin.com/in/paulbabatuyi",
      name: "mdi:linkedin"
    },
    {
      friendlyName: "X",
      link: "https://x.com/paulbabatuyi",
      name: "mdi:twitter"
    },
    {
      friendlyName: "Dev.to",
      link: "https://dev.to/paulbabatuyi",
      name: "mdi:medium"
    }
  ];
  return renderTemplate`${maybeRenderHead()}<div class="flex flex-wrap items-end gap-x-4 py-7"> <p class="mb-2">Find me on</p> <ul class="flex flex-1 items-center gap-x-2 sm:flex-initial"> ${socialLinks.map(({ friendlyName, isWebmention, link, name }) => renderTemplate`<li class="flex"> <a class="hover:text-link inline-block"${addAttribute(link, "href")}${addAttribute(`noreferrer ${isWebmention ? "me authn" : ""}`, "rel")} target="_blank"> ${renderComponent($$result, "Icon", $$Icon, { "aria-hidden": "true", "class": "h-8 w-8", "focusable": "false", "name": name })} <span class="sr-only">${friendlyName}</span> </a> </li>`)} </ul> </div>`;
}, "C:/Users/user/Documents/React Native/personal-site/src/components/SocialList.astro", void 0);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const MAX_POSTS = 10;
  const allPosts = await getAllPosts();
  const allPostsByDate = allPosts.sort(collectionDateSort);
  const latestPosts = allPostsByDate.slice(0, MAX_POSTS);
  const MAX_NOTES = 5;
  const allNotes = await getCollection("note");
  const latestNotes = allNotes.sort(collectionDateSort).slice(0, MAX_NOTES);
  return renderTemplate`${renderComponent($$result, "PageLayout", $$Base, { "meta": { title: "Home" } }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section> <h1 class="title mb-6">
I'm honoured to have you here, kindly download
<a class="bg-accent/10 rounded-full px-4 py-2 text-sm" href="/Paul_Babatuyi.pdf" download>CV📩</a> </h1> <h3 class="text-accent font-bold">I'm a curious, resilient and coachable Backend Engineer,</h3> <p class="mb-4">
with 5+ years experience building monolithic & microservice applications. I specialize in
			building high-performance Go services using gRPC, REST APIs, and GraphQL for cloud-native
			applications.
</p> <p class="mb-4">
I work across different domains including e-commerce, health services, logistics, and SaaS.
			Expert in Test-Driven Development, System Design & Architecture, API & Database Design,
			implementing security best practices, and observability with metrics and tracing.
</p> ${renderComponent($$result2, "SocialList", $$SocialList, {})} </section> <section class="mt-8"> <h2 class="title text-accent mb-6 text-xl">Technology</h2> <div class="flex flex-wrap gap-4"> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Golang</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Python</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">REST API</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">gRPC</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">GraphQL</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">WebSocket</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Typescript</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Javascript</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">PostgreSQL</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">MySQL</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">MongoDB</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Redis</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Gin</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Echo</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">OAuth2</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">JWT</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Kafka</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Ngnix</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Docker</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Kubernetes</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Bash</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Linux</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">GitHub Actions CI/CD</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Amazon Web Service (AWS)</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Google Cloud Platform (GCP)</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Test-Driven Design</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">React</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">React Native</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Terraform</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Elasticsearch</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Prometheus</p> <p class="bg-accent/10 rounded-full px-4 py-2 text-sm">Grafana</p> </div> </section> ${latestNotes.length > 0 && renderTemplate`<section class="mt-16"> <h2 class="title text-accent mb-6 text-xl"> <a href="/notes/">Experiences & Projects</a> </h2> <ul class="mt-3 space-y-6" role="list"> ${latestNotes.map((note) => renderTemplate`<li> ${renderComponent($$result2, "Note", $$Note, { "note": note, "as": "h3", "isPreview": true })} </li>`)} </ul> <span class="mt-4 block sm:text-end"> <a class="hover:text-link" href="/notes/">
View all <span aria-hidden="true">→</span> </a> </span> </section>`}<section class="mt-16"> <h2 class="title text-accent mb-6 text-xl"><a href="/posts/">Blogs</a></h2> <ul class="space-y-4" role="list"> ${latestPosts.map((p) => renderTemplate`<li class="grid gap-1 sm:grid-cols-[auto_1fr]"> ${renderComponent($$result2, "PostPreview", $$PostPreview, { "post": p })} </li>`)} </ul> </section> ` })}`;
}, "C:/Users/user/Documents/React Native/personal-site/src/pages/index.astro", void 0);

const $$file = "C:/Users/user/Documents/React Native/personal-site/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
