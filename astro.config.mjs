// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";
import tailwindcss from "@tailwindcss/vite";

const env =
  /** @type {{ process?: { env?: { SITE?: string; BASE?: string } } }} */ (globalThis).process
    ?.env ?? {};

// https://astro.build/config
export default defineConfig({
  site: env.SITE,
  base: env.BASE,
  integrations: [preact()],
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self'", "base-uri 'none'", "form-action 'none'"],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
