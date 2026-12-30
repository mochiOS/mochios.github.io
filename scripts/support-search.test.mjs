// Run after npm run build with node --test scripts/support-search.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";
import { access } from "node:fs/promises";

const queries = {
    ja: {
        "メールが届かない": "100027",
        "メール 届かない": "100027",
        "メールが届きません": "100027",
        "メール 添付": "100027",
        "文字を大きくしたい": "100055",
        "Terra 文字を大きく": "100032",
        "ファイルを移動": "100014",
        "フォルダを作りたい": "100013",
        "タブを戻す": "100033",
        "フォントサイズ": "100055",
        "受信トレイ": "100021",
        "デフォルト　アプリ": "100062",
        "デフォルトアプリを変更したい": "100062",
        "新しいタブを開きたい": "100031",
        "すくりーんきーぼーど": "100151",
        "Ｗｉ‑Ｆｉ": "100053",
        "無線LAN": "100053",
        "Ctrl+A": "100016",
    },
    en: {
        "How do I make text bigger?": "100055",
        "missing email": "100027",
        "mail not arriving": "100027",
        "cannot receive email": "100027",
        "wifi not working": "100053",
        "utf8": "100046",
        "Ctrl + A": "100016",
        "file manager": "100011",
        "open a new tab": "100031",
        "split panes": "100162",
        "ctrl+shift+t": "100033",
        "change default app": "100062",
        "wifi": "100053",
    },
};

test("support search", async t => {
    const channel = process.env.BROWSER_CHANNEL ?? (process.platform === "win32" ? "msedge" : "chrome");
    const browser = await chromium.launch({ channel });
    t.after(() => browser.close());
    const page = await browser.newPage();
    // Serve the built page and its own scripts without a server or external requests.
    const origin = "http://localhost";
    await page.route("**/*", async route => {
        const url = new URL(route.request().url());
        if (url.origin !== origin || !["document", "script", "stylesheet"].includes(route.request().resourceType())) {
            return route.abort();
        }
        const file = "dist" + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
        return route.fulfill({ path: file });
    });

    for (const [lang, examples] of Object.entries(queries)) {
        const base = lang === "ja" ? "/support/" : "/en/support/";
        await access("dist" + base + "index.html");
        await page.goto(origin + base);
        const input = page.locator(".search input");
        const links = page.locator("#results li:not([hidden]) a");
        const ids = await page.locator("#results a").evaluateAll(items => items.map(a => a.pathname.split("/").at(-2)));
        assert.ok(ids.length > 0);
        for (const [query, id] of [...Object.entries(examples), ...ids.map(id => [id, id])]) {
            await input.fill(query);
            assert.equal(await links.first().getAttribute("href", { timeout: 1000 }), base + id + "/", query);
            if (query.replaceAll(" ", "") === "Ctrl+A") assert.equal(await links.count(), 1);
            if (query === "open a new tab") {
                const products = await links.locator("small").allTextContents();
                assert.ok(!products.includes("Terminal"));
            }
        }
        await input.press("Enter");
        assert.ok(await links.first().evaluate(a => a === document.activeElement));
        await input.fill("no-matching-article-99999999");
        assert.equal(await links.count(), 0);
        assert.ok(await page.locator(".search [role=status]").textContent());
        await input.press("Escape");
        assert.equal(await input.inputValue(), "");
        assert.equal(await page.locator(".search [role=status]").textContent(), "");
    }
});
