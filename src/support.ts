import type { MarkdownInstance } from "astro";
import desktop from "../assets/desktop.png";
import files from "../assets/support/file.png";
import mail from "../assets/support/mail.png";
import terra from "../assets/support/terra.png";
import edit from "../assets/support/edit.png";
import settings from "../assets/support/settings.png";
import workspace from "../assets/about/01-workspace.webp";
import photos from "../assets/about/02-files.webp";
import inbox from "../assets/about/03-communication.webp";
import document from "../assets/about/04-writing.webp";
import preview from "../assets/security/01-isolation.webp";

export const products = {
    mochios: { name: "mochiOS", icon: desktop },
    files: { name: "Files", icon: files },
    mail: { name: "Mail", icon: mail },
    terra: { name: "Terra", icon: terra },
    edit: { name: "Edit", icon: edit },
    settings: { name: "Settings", icon: settings },
};
export type Product = keyof typeof products;
export const categories = Object.keys(products) as Product[];
export const screenshots = { workspace, photos, inbox, document, preview };

interface Article {
    product: Product;
    related: string[];
    image?: keyof typeof screenshots;
    date: string;
    version: string;
}

const preview27 = { date: "2026-12-30", version: "mochiOS 27 Developer Preview" };
const articles: Record<string, Article> = {
    "100001": { ...preview27, product: "mochios", related: ["100002", "100004"] },
    "100002": { ...preview27, product: "mochios", related: ["100051", "100053"] },
    "100003": { ...preview27, product: "mochios", related: ["100001", "100052"], image: "workspace" },
    "100004": { ...preview27, product: "mochios", related: ["100001", "100051"] },
    "100005": { ...preview27, product: "mochios", related: ["100003", "100051"] },
    "100011": { ...preview27, product: "files", related: ["100012", "100021"], image: "preview" },
    "100012": { ...preview27, product: "files", related: ["100011", "100041"] },
    "100013": { ...preview27, product: "files", related: ["100011", "100012"], image: "photos" },
    "100021": { ...preview27, product: "mail", related: ["100022", "100053"], image: "inbox" },
    "100022": { ...preview27, product: "mail", related: ["100021", "100041"] },
    "100031": { ...preview27, product: "terra", related: ["100032", "100053"] },
    "100032": { ...preview27, product: "terra", related: ["100031", "100052"] },
    "100041": { ...preview27, product: "edit", related: ["100042", "100013"], image: "document" },
    "100042": { ...preview27, product: "edit", related: ["100041", "100021"] },
    "100051": { ...preview27, product: "settings", related: ["100002", "100052"] },
    "100052": { ...preview27, product: "settings", related: ["100051", "100003"] },
    "100053": { ...preview27, product: "settings", related: ["100002", "100031"] },
};
export const featured = ["100011", "100041"];
export const topics = ["100001", "100002", "100005", "100004", "100053", "100051"];

type Page = MarkdownInstance<{ title: string; summary: string; keywords: string; alt?: string }>;
const content = import.meta.glob<Page>("./support/*/*.md", { eager: true });
export function guides(lang: string) {
    return Object.entries(articles).map(([id, article]) => {
        const page = content["./support/" + lang + "/" + id + ".md"];
        if (!page?.frontmatter.title || !page.frontmatter.summary ||
            (article.image && !page.frontmatter.alt) || article.related.some(key => !articles[key])) {
            throw new Error("Incomplete support article " + lang + "/" + id);
        }
        return { id, ...article, ...page.frontmatter, page };
    });
}
export type Guide = ReturnType<typeof guides>[number];

export const slugs = ["", ...categories, ...Object.keys(articles)];
export const supportPaths = () => slugs.map(slug => ({ params: { slug: slug || undefined } }));
