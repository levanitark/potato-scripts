// Keys + refined metal: parsing and formatting backpack.tf style price strings.

// "20 keys, 30.11 ref" → { keys: 20, metal: 30.11 }; "1 key" → { keys: 1, metal: 0 };
// "30.11 ref" → { keys: 0, metal: 30.11 }. Returns null for anything else ("$1.20", "").
export function parsePrice(text) {
    const value = String(text ?? "").trim();
    if (!value) return null;
    let keys = 0;
    let metal = 0;
    let matched = false;
    for (const part of value.split(/\s*,\s*/)) {
        const m = part.match(/^(\d+(?:[.,]\d+)?)\s*(keys?|ref|refined)$/i);
        if (!m) return null;
        const amount = Number(m[1].replace(",", "."));
        if (/^key/i.test(m[2])) keys += amount;
        else metal += amount;
        matched = true;
    }
    return matched ? { keys, metal: Math.round(metal * 100) / 100 } : null;
}

export function formatKeys(keys) {
    return `${keys} ${keys === 1 ? "key" : "keys"}`;
}

export function formatRef(metal) {
    return `${Math.round(metal * 100) / 100} ref`;
}

// ["20 keys", "30 ref"], leaving out zero parts. "0 ref" when both are zero.
export function priceParts({ keys = 0, metal = 0 }) {
    const parts = [];
    if (keys) parts.push(formatKeys(keys));
    if (metal) parts.push(formatRef(metal));
    return parts.length ? parts : [formatRef(0)];
}

// Refined value to the TF2 scrap grid: 1.33 → 12 scrap (9 scrap per ref).
export function refToScrap(metal) {
    const whole = Math.trunc(metal);
    return whole * 9 + Math.round((metal - whole) * 100 / 11);
}

export function scrapToRef(scrap) {
    const whole = Math.trunc(scrap / 9);
    return Number((whole + (scrap - whole * 9) * 0.11).toFixed(2));
}

// Total in refined (keys converted at keyPrice ref) → { keys, metal } with metal on the scrap grid.
export function refToKeysAndRef(totalRef, keyPrice) {
    if (!keyPrice || keyPrice <= 0) return { keys: 0, metal: scrapToRef(refToScrap(totalRef)) };
    const keyScrap = refToScrap(keyPrice);
    const total = refToScrap(totalRef);
    const keys = Math.floor(total / keyScrap);
    return { keys, metal: scrapToRef(total - keys * keyScrap) };
}

export function toRef({ keys = 0, metal = 0 }, keyPrice) {
    return keys * keyPrice + metal;
}
