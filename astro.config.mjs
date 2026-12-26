import { defineConfig, fontProviders } from "astro/config";
import { generateHeroImages } from "./scripts/hero-images.mjs";

export default defineConfig({
    site: "https://www.mochios.org/",
    integrations: [{
        name: "mochios-hero-images",
        hooks: { "astro:build:done": generateHeroImages },
    }],
    i18n: {
        locales: ["ja", "en"],
        defaultLocale: "ja",
        routing: { prefixDefaultLocale: false },
    },
    fonts: [
        {
            provider: fontProviders.google(),
            name: "Inter",
            cssVariable: "--font-body",
            weights: [400, 500, 600, 700],
            fallbacks: ["sans-serif"],
        },
    ],
    devToolbar: {
        enabled: false,
    },
});
