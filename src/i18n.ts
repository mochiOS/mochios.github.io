import japanese from "./i18n/ja.json";
import englishCopy from "./i18n/en.json";

const dictionaries: Record<"ja" | "en", typeof japanese> = { ja: japanese, en: englishCopy };

export function locale(pathname: string) {
    const path = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    // Astro emits root 404 and 500 as HTML files, but localized pages as directories.
    const ja = path.replace(/^\/(404|500)\/?$/, "/$1.html");
    const en = "/en" + path.replace(/^\/(404|500)\.html$/, "/$1/");
    const english = /^\/en(?:\/|$)/.test(pathname);
    const home = english ? "/en/" : "/";
    return {
        ja, en, home,
        t: dictionaries[english ? "en" : "ja"],
        lang: english ? "en" : "ja",
        alternate: english ? ja : en,
        other: english ? "ja" as const : "en" as const,
        security: home + "security/",
        support: home + "support/",
        credits: home + "photo-credits/",
    };
}
