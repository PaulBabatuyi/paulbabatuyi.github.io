const siteConfig = {
  // Used as both a meta property (src/components/BaseHead.astro L:31 + L:49) & the generated satori png (src/pages/og-image/[slug].png.ts)
  author: "",
  // Date.prototype.toLocaleDateString() parameters, found in src/utils/date.ts.
  date: {
    locale: "en-GB",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric"
    }
  },
  // Used as the default description meta property and webmanifest description
  description: "Backend Engineer specializing in scalable Go services, microservices, and gRPC applications",
  // HTML lang property, found in src/layouts/Base.astro L:18 & astro.config.ts L:48
  lang: "en-GB",
  // Meta property, found in src/components/BaseHead.astro L:42
  ogLocale: "en_GB",
  /* 
  	- Used to construct the meta title property found in src/components/BaseHead.astro L:11 
  	- The webmanifest name found in astro.config.ts L:42
  	- The link value found in src/components/layout/Header.astro L:35
  	- In the footer found in src/components/layout/Footer.astro L:12
  */
  title: "Paul Babatuyi"};
const menuLinks = [
  {
    path: "/",
    title: "Home"
  },
  {
    path: "/about/",
    title: "About"
  },
  {
    path: "/notes/",
    title: "Experience & Project"
  },
  {
    path: "/posts/",
    title: "Blog"
  }
];

export { menuLinks as m, siteConfig as s };
