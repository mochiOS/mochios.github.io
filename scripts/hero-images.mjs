import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { glob, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const width = 1200;
const height = 630;

async function render(browser, dir, lang, path) {
    const page = await browser.newPage({
        viewport: { width, height },
        colorScheme: "light",
        reducedMotion: "reduce",
        locale: lang,
    });
    // Serve only the built page and its assets, without opening a local port.
    const origin = "https://hero.invalid";
    await page.route("**/*", route => {
        const url = new URL(route.request().url());
        if (url.origin !== origin) return route.abort();
        if (url.pathname === path) url.pathname += "index.html";
        const file = new URL("." + url.pathname, dir);
        if (!file.href.startsWith(dir.href) || !existsSync(file)) return route.abort();
        return route.fulfill({ path: fileURLToPath(file) });
    });
    await page.goto(origin + path);
    const hero = page.locator(".hero");
    // Keep the real viewport-relative sizing, but exclude the fixed header.
    const top = await hero.evaluate(element => element.getBoundingClientRect().top);
    await page.setViewportSize({ width, height: height + Math.ceil(top) });
    await page.addStyleTag({ content: ".site-header { visibility: hidden !important; }" });
    await hero.evaluate(async element => {
        await Promise.all([...element.querySelectorAll("img")].map(image => image.decode()));
        // Astro also registers local fallback faces (e.g. Arial on Linux).
        // Check the primary web font for each Hero text weight, not every fallback.
        const weights = new Set();
        for (const node of element.querySelectorAll("h1, .button, figcaption")) {
            const style = getComputedStyle(node);
            const family = style.fontFamily.split(",")[0];
            weights.add(`${style.fontWeight} 16px ${family}`);
        }
        for (const font of weights) {
            try {
                const faces = await document.fonts.load(font, "mochiOS");
                if (!faces.length) throw new Error("No matching web font");
            } catch (error) {
                throw new Error(`Hero font failed to load: ${font} (${error})`);
            }
        }
        await document.fonts.ready;
    });
    const box = await hero.boundingBox();
    if (!box || Math.round(box.height) !== height || box.y !== top) {
        throw new Error(`The ${lang} Hero does not fit the ${width}×${height} preview`);
    }
    const png = await page.screenshot({
        animations: "disabled",
        clip: { x: 0, y: top, width, height },
    });
    await page.close();
    return png;
}

export async function generateHeroImages({ dir, logger }) {
    const output = fileURLToPath(dir);
    const browser = await chromium.launch(existsSync(chromium.executablePath())
        ? { executablePath: chromium.executablePath() }
        : { channel: "chrome" });
    const replacements = new Map();
    try {
        await mkdir(join(output, "og"), { recursive: true });
        for (const [lang, path] of [["ja", "/"], ["en", "/en/"]]) {
            const png = await render(browser, dir, lang, path);
            const hash = createHash("sha256").update(png).digest("hex").slice(0, 12);
            const name = `hero-${lang}.${hash}.png`;
            await writeFile(join(output, "og", name), png);
            replacements.set(`/og/hero-${lang}.png`, `/og/${name}`);
            logger.info(name);
        }
    } finally {
        await browser.close();
    }
    for await (const path of glob("**/*.html", { cwd: output })) {
        const file = join(output, path);
        const original = await readFile(file, "utf8");
        let html = original;
        for (const [from, to] of replacements) html = html.replaceAll(from, to);
        if (html !== original) await writeFile(file, html);
    }
}
