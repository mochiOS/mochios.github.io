import type { MarkdownInstance } from "astro";
import desktop from "../assets/desktop.png";
import files from "../assets/support/file.png";
import mail from "../assets/support/mail.png";
import terra from "../assets/support/terra.png";
import edit from "../assets/support/edit.png";
import settings from "../assets/support/settings.png";
import calculator from "../assets/support/calculator.svg";
import calendar from "../assets/support/calendar.svg";
import diskUtility from "../assets/support/disk-utility.png";
import fonts from "../assets/support/fonts.png";
import defaultApp from "../assets/support/default-app.svg";
import keychain from "../assets/support/keychain.png";
import systemMonitor from "../assets/support/system-monitor.png";
import terminal from "../assets/support/terminal.png";
import viewer from "../assets/support/viewer.png";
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
    calculator: { name: "Calculator", icon: calculator },
    calendar: { name: "Calendar", icon: calendar },
    "disk-utility": { name: "Disk Utility", icon: diskUtility },
    fonts: { name: "Fonts", icon: fonts },
    // Keyboard has no icon in its manifest. Match the default shown by Binder.
    keyboard: { name: "Keyboard", icon: defaultApp },
    keychain: { name: "Keychain", icon: keychain },
    "system-monitor": { name: "System Monitor", icon: systemMonitor },
    terminal: { name: "Terminal", icon: terminal },
    viewer: { name: "Viewer", icon: viewer },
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
    "100003": { ...preview27, product: "mochios", related: ["100008", "100057"], image: "workspace" },
    "100004": { ...preview27, product: "mochios", related: ["100001", "100051"] },
    "100005": { ...preview27, product: "mochios", related: ["100006", "100003"] },
    "100011": { ...preview27, product: "files", related: ["100018", "100071"], image: "preview" },
    "100012": { ...preview27, product: "files", related: ["100020", "100014"] },
    "100013": { ...preview27, product: "files", related: ["100011", "100012"], image: "photos" },
    "100021": { ...preview27, product: "mail", related: ["100027", "100026"], image: "inbox" },
    "100022": { ...preview27, product: "mail", related: ["100024", "100025"] },
    "100031": { ...preview27, product: "terra", related: ["100033", "100035"] },
    "100032": { ...preview27, product: "terra", related: ["100055", "100031"] },
    "100041": { ...preview27, product: "edit", related: ["100042", "100013"], image: "document" },
    "100042": { ...preview27, product: "edit", related: ["100043", "100044"] },
    "100051": { ...preview27, product: "settings", related: ["100002", "100052"] },
    "100052": { ...preview27, product: "settings", related: ["100056", "100058"] },
    "100053": { ...preview27, product: "settings", related: ["100002", "100027"] },
    "100006": { ...preview27, product: "mochios", related: ["100015", "100007"] },
    "100007": { ...preview27, product: "mochios", related: ["100006", "100003"] },
    "100008": { ...preview27, product: "mochios", related: ["100003", "100006"] },
    "100009": { ...preview27, product: "mochios", related: ["100010", "100057"] },
    "100010": { ...preview27, product: "mochios", related: ["100060", "100061"] },
    "100014": { ...preview27, product: "files", related: ["100019", "100016"] },
    "100015": { ...preview27, product: "files", related: ["100006", "100018"] },
    "100016": { ...preview27, product: "files", related: ["100014", "100015"] },
    "100017": { ...preview27, product: "files", related: ["100013", "100014"] },
    "100018": { ...preview27, product: "files", related: ["100011", "100015"] },
    "100019": { ...preview27, product: "files", related: ["100014", "100020"] },
    "100020": { ...preview27, product: "files", related: ["100012", "100019"] },
    "100023": { ...preview27, product: "mail", related: ["100025", "100027"] },
    "100024": { ...preview27, product: "mail", related: ["100022", "100025"] },
    "100025": { ...preview27, product: "mail", related: ["100023", "100024"] },
    "100026": { ...preview27, product: "mail", related: ["100021", "100027"] },
    "100027": { ...preview27, product: "mail", related: ["100021", "100023"] },
    "100033": { ...preview27, product: "terra", related: ["100031", "100034"] },
    "100034": { ...preview27, product: "terra", related: ["100036", "100033"] },
    "100035": { ...preview27, product: "terra", related: ["100031", "100033"] },
    "100036": { ...preview27, product: "terra", related: ["100034", "100037"] },
    "100037": { ...preview27, product: "terra", related: ["100031", "100034"] },
    "100043": { ...preview27, product: "edit", related: ["100041", "100046"] },
    "100044": { ...preview27, product: "edit", related: ["100055", "100042"] },
    "100045": { ...preview27, product: "edit", related: ["100041", "100046"] },
    "100046": { ...preview27, product: "edit", related: ["100041", "100131"] },
    "100054": { ...preview27, product: "settings", related: ["100051", "100151"] },
    "100055": { ...preview27, product: "settings", related: ["100058", "100044"] },
    "100056": { ...preview27, product: "settings", related: ["100052", "100057"] },
    "100057": { ...preview27, product: "settings", related: ["100003", "100009"] },
    "100058": { ...preview27, product: "settings", related: ["100055", "100059"] },
    "100059": { ...preview27, product: "settings", related: ["100058", "100055"] },
    "100060": { ...preview27, product: "settings", related: ["100061", "100010"] },
    "100061": { ...preview27, product: "settings", related: ["100060", "100010"] },
    "100062": { ...preview27, product: "settings", related: ["100071", "100043"] },
    "100063": { ...preview27, product: "settings", related: ["100071", "100064"] },
    "100064": { ...preview27, product: "settings", related: ["100101", "100063"] },
    "100065": { ...preview27, product: "settings", related: ["100123", "100061"] },
    "100071": { ...preview27, product: "viewer", related: ["100072", "100062"] },
    "100072": { ...preview27, product: "viewer", related: ["100071", "100073"] },
    "100073": { ...preview27, product: "viewer", related: ["100071", "100072"] },
    "100081": { ...preview27, product: "fonts", related: ["100082", "100083"] },
    "100082": { ...preview27, product: "fonts", related: ["100081", "100083"] },
    "100083": { ...preview27, product: "fonts", related: ["100081", "100082"] },
    "100091": { ...preview27, product: "calendar", related: ["100092", "100054"] },
    "100092": { ...preview27, product: "calendar", related: ["100091", "100054"] },
    "100101": { ...preview27, product: "mochios", related: ["100064", "100007"] },
    "100111": { ...preview27, product: "calculator", related: ["100112", "100113"] },
    "100112": { ...preview27, product: "calculator", related: ["100111", "100113"] },
    "100113": { ...preview27, product: "calculator", related: ["100111", "100114"] },
    "100114": { ...preview27, product: "calculator", related: ["100111", "100113"] },
    "100121": { ...preview27, product: "keychain", related: ["100122", "100123"] },
    "100122": { ...preview27, product: "keychain", related: ["100101", "100121"] },
    "100123": { ...preview27, product: "keychain", related: ["100065", "100121"] },
    "100131": { ...preview27, product: "disk-utility", related: ["100132", "100046"] },
    "100132": { ...preview27, product: "disk-utility", related: ["100131", "100046"] },
    "100141": { ...preview27, product: "system-monitor", related: ["100142", "100131"] },
    "100142": { ...preview27, product: "system-monitor", related: ["100141", "100007"] },
    "100151": { ...preview27, product: "keyboard", related: ["100054", "100055"] },
    "100161": { ...preview27, product: "terminal", related: ["100162", "100164"] },
    "100162": { ...preview27, product: "terminal", related: ["100161", "100163"] },
    "100163": { ...preview27, product: "terminal", related: ["100162", "100164"] },
    "100164": { ...preview27, product: "terminal", related: ["100161", "100163"] },
    "100171": { ...preview27, product: "mochios", related: ["100001", "100131"] },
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
