// Keep words separate so that, for example, "tab" can't match "table" or "stable".
function normalize(text: string) {
    return text.normalize("NFKC").toLowerCase()
        .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
        .replace(/[’']/g, "")
        .replace(/\bcannot\b/g, "cant")
        .replace(/\b(ctrl|alt|shift)\s*\+\s*(?=[a-z0-9])/g, "$1")
        .replace(/utf[-‐‑\s]?8/g, "utf8")
        .replace(/wi[-‐‑\s]?fi/g, "wifi")
        .replace(/[^\p{L}\p{N}ー]+/gu, " ").trim();
}

const filler = new Set(["how", "do", "does", "can", "i", "my", "to", "the", "a", "an", "in", "on", "is", "are"]);

export function searchTerms(input: string) {
    const query = normalize(input);
    if (!query) return [];
    if (/\b(ctrl|alt|shift)\b/.test(query)) return query.split(" ");
    const words = query.split(" ").filter(word => !filler.has(word));
    return [...new Set(words.length ? words : query.split(" "))];
}

function field(text: string) {
    const phrase = normalize(text);
    return { phrase, words: new Set(phrase.match(/[a-z0-9]+/g)) };
}

export function indexGuide(title: string, product: string, keywords: string, body: string) {
    return [field(title), field(product), field(keywords), field(body)] as const;
}

type Index = ReturnType<typeof indexGuide>;

function weight(index: Index, term: string) {
    const latin = /^[a-z0-9]+$/.test(term);
    for (const [i, { phrase, words }] of index.entries()) {
        if (latin ? words.has(term) : phrase.includes(term)) {
            if (phrase === term) return 12;
            if (i === 0) return 8;
            if (i === 1) return 7;
            if (i === 2) return (" " + phrase + " ").includes(" " + term + " ") ? 6 : 5;
            return 2;
        }
    }
    // Keep partial names and titles searchable while typing.
    if (latin && term.length >= 2 && index[1].phrase.startsWith(term)) return 1;
    if (latin && term.length >= 4 && [...index[0].words].some(word => word.startsWith(term))) return 1;
    return 0;
}

function termScore(index: Index, term: string) {
    const exact = weight(index, term);
    if (exact) return exact;
    const stem = term.replace(/(?:する方法|するには|する|し?たい(?:です)?|方法)$/, "");
    if (stem && stem !== term) {
        const score = weight(index, stem);
        if (score) return score;
    }
    // Try a Japanese phrase as separate concepts only when the full phrase didn't match.
    // Try each boundary separately. A kana such as で can also be part of a word (デフォルト).
    for (let i = 2; i < stem.length - 2; i++) {
        if ("をがので".includes(stem[i]) && weight(index, stem.slice(0, i)) > 2 &&
            weight(index, stem.slice(i + 1)) > 2) return 1;
    }
    return 0;
}

export function searchScore(index: Index, terms: string[]) {
    let score = 0;
    for (const term of terms) {
        const points = termScore(index, term);
        if (!points) return 0;
        score += points;
    }
    return score;
}
