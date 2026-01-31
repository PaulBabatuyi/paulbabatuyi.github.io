import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_G-kjrpww.mjs';
import 'piccolore';
import { $ as $$Base } from '../chunks/Base_DkjqKL0l.mjs';
import { $ as $$Icon } from '../chunks/Icon_Dr0sWPB0.mjs';
export { renderers } from '../renderers.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  const meta = {
    description: "I'm an experienced Software Engineer",
    title: "About Me"
  };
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
  return renderTemplate`${renderComponent($$result, "PageLayout", $$Base, { "meta": meta }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1 class="title mb-6">About Me</h1> <div class="prose prose-sm prose-cactus max-w-none"> <p>
Hi, I'm Paul Babatuyi, a Software Engineer passionate about building scalable monolithic and
			microservice backend applications. I specialize in building high-performance Go services using
			gRPC, REST API, and GraphQL for cloud-native application.
</p> <h1></h1><h3 class="title mb-6">What I DO</h3> <ul class="list-inside list-disc" role="list"> <li>
I specialize in building high-performance Go services with gRPC and REST APIs. My
					expertise includes microservices architecture, database design, security best practices,
					and implementing comprehensive observability solutions.
</li> <li>
I've worked across various domains including e-commerce platforms, health services,
					logistics systems, and SaaS applications.
</li> </ul> <h3 class="title mb-6">Certificate</h3> <ul class="list-inside list-disc" role="list"> <li>
Google Developer Student 2023-2024 <a class="bg-accent/10 mb-3 rounded-full px-4 py-2 text-sm" href="/Babatuyi_Paul_GDSC_2023-24_Certificate.pdf" download>download</a> </li> <li>Microsoft Student Ambassador 2021-2022</li> </ul> <h3 class="title">Let's Connect</h3> <ul class="flex flex-1 items-center gap-x-2 sm:flex-initial"> ${socialLinks.map(({ friendlyName, isWebmention, link, name }) => renderTemplate`<li class="flex"> <a class="hover:text-link inline-block"${addAttribute(link, "href")}${addAttribute(`noreferrer ${isWebmention ? "me authn" : ""}`, "rel")} target="_blank"> ${renderComponent($$result2, "Icon", $$Icon, { "aria-hidden": "true", "class": "h-8 w-8", "focusable": "false", "name": name })} <span class="sr-only">${friendlyName}</span> </a> </li>`)} </ul> <!-- <a
					class="cactus-link mr-3 inline-block"
					href="mailto:paulbabatuyi@gmail.com"
					rel="noreferrer"
					
					target="_blank">Email</a
				>
				<a
					class="cactus-link mr-3 inline-block"
					href="https://github.com/paulbabatuyi"
					rel="noreferrer"
					target="_blank">Github</a
				>
				<a
					class="cactus-link mr-3 inline-block"
					href="https://linkedin.com/in/paulbabatuyi"
					rel="noreferrer"
					target="_blank">LinkedIn</a
				>
				<a
					class="cactus-link mr-3 inline-block"
					href="https://x.com/paulbabatuyi"
					rel="noreferrer"
					target="_blank">Twitter/X</a
				> --> </div> ` })}`;
}, "C:/Users/user/Documents/React Native/personal-site/src/pages/about.astro", void 0);

const $$file = "C:/Users/user/Documents/React Native/personal-site/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$About,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
