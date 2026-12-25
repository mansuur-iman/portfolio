// EDIT THIS FILE to add your projects' links and screenshots.
// Screenshots: put them in public/images/ and write e.g. '/images/glowify-home.jpg'
// live / code: full addresses. Buttons do nothing while these are ''.
export const projects = [
  {
    name: "Glowify",
    label: "Featured · Concept store",
    drawing: "store",
    text: "A skincare storefront designed to make browsing and buying feel simple, on phone and desktop.",
    tags: ["React", "E-commerce"],
    shots: [
      // the first project can have several screenshots, shown as tabs
      { tab: "Home", image: "/images/ehome.jpeg" },
      { tab: "Product", image: "/images/eproduct.jpeg" },
      { tab: "Cart", image: "/images/ecart.jpeg" },
    ],
    live: "https://glowify-skincare-wine.vercel.app/",
    code: "https://github.com/mansuur-iman/shopify-trial",
  },
  {
    name: "JobMatch",
    drawing: "blog",
    text: "An AI job platform that ranks listings against your profile and tracks your applications.",
    tags: ["React", "TypeScript", "Python", "AI"],
    shots: [{ image: "/images/jobmatch.png" }],
    live: "https://client-eosin-mu-85.vercel.app/",
    code: "https://github.com/mansuur-iman/jobmatch",
  },
  {
    name: "Blog & author dashboard",
    drawing: "blog",
    text: "A reader site and an author dashboard, with user roles and drafts before publishing.",
    tags: ["React", "API", "Roles"],
    shots: [{ image: "/images/blog1.png" }],
    live: "https://blog-reader-five.vercel.app/",
    code: "https://github.com/mansuur-iman/blog-api",
  },
];
