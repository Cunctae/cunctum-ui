import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const repo = "https://github.com/Cunctae/cunctum-ui";

const components = ["accordion", "alert", "avatar", "badge", "breadcrumb", "button", "button-group", "card", "dialog", "empty", "icon", "input", "kbd", "label", "pagination", "progress", "select", "separator", "skeleton", "switch", "table", "tabs", "textarea", "tooltip"];

export default defineConfig({
  site: "https://ui.cunctae.com",
  vite: { server: { fs: { allow: [".."] } } },
  integrations: [
    starlight({
      title: "Cunctum UI",
      favicon: "/cunctum-mark.svg",
      social: [{ icon: "github", label: "GitHub", href: repo }],
      editLink: { baseUrl: `${repo}/edit/main/docs/` },
      components: { SiteTitle: "./src/components/SiteTitle.astro" },
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        {
          label: "Getting Started",
          items: ["introduction", "installation", "customization", "changelog"].map((s) => `getting-started/${s}`),
        },
        { label: "Resources", items: ["resources/icons", "resources/colors", "resources/typography"] },
        { label: "Components", items: components.map((c) => `components/${c}`) },
        {
          label: "Links",
          items: [
            { label: "Storybook", link: "https://ui-storybook.cunctae.com", attrs: { target: "_blank" } },
            { label: "Source code", link: repo, attrs: { target: "_blank" } },
          ],
        },
      ],
    }),
  ],
});
