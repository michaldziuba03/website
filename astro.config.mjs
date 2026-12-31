import { loadEnv } from "vite";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import netlify from "@astrojs/netlify";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import sanityIntegration from "@sanity/astro";

import sitemap from "@astrojs/sitemap";

// @ts-ignore
const env = loadEnv(process.env.NODE_ENV, process.cwd(), "");

const isDev = process.argv.includes("dev");

// https://astro.build/config
export default defineConfig({
  site: "https://michaldziuba.dev",
  image: {
    domains: ["cdn.sanity.io", "sanity.io"],
  },
  integrations: [react(), sanityIntegration({
    projectId: env.PUBLIC_SANITY_PROJECT_ID,
    dataset: env.PUBLIC_SANITY_DATASET,
    useCdn: true,
    studioBasePath: "/studio",
  }), expressiveCode({
    themes: ["gruvbox-dark-soft"],
    styleOverrides: {
      codeFontSize: "1rem",
    },
  }), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ["sanity", "sanity/structure", "@sanity/vision", "@sanity/code-input", "@sanity/icons/Play"],
    },
  },
  // The site is fully static, so the adapter is only needed for builds. In dev it
  // starts Netlify emulation (Edge Functions etc.), which slows startup and fails.
  adapter: isDev ? undefined : netlify({
    imageCDN: false,
  }),
});