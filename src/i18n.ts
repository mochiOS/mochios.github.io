import japanese from "./i18n/ja.json";
import englishCopy from "./i18n/en.json";

const dictionaries: Record<"ja" | "en", typeof japanese> = { ja: japanese, en: englishCopy };

export function locale(pathname: string) {
    const ja = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    const en = "/en" + ja;
    const english = pathname === en || pathname === "/en";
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
