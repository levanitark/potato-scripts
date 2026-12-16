// Item name → SKU through schema.autobot.tf, cached in GM storage for good (SKUs do not change).
// Needs @connect schema.autobot.tf.

import { gmJson, gmRequest } from "./gm.js";

const CACHE_KEY = "sku_by_name";

function readCache() {
    return GM_getValue(CACHE_KEY, {});
}

export function clearSkuCache() {
    GM_setValue(CACHE_KEY, {});
}

export async function skuFromName(name) {
    const cache = readCache();
    if (cache[name]) return cache[name];
    const data = await gmJson(`https://schema.autobot.tf/getSku/fromName/${encodeURIComponent(name)}`);
    if (!data?.success || !data.sku) throw new Error(data?.message ?? `no SKU for ${name}`);
    GM_setValue(CACHE_KEY, { ...readCache(), [name]: data.sku });
    return data.sku;
}

// Many names at once: { name: sku }. Names already cached are not sent again.
export async function skusFromNames(names) {
    const cache = readCache();
    const missing = [...new Set(names)].filter(name => !cache[name]);
    if (missing.length) {
        const res = await gmRequest("https://schema.autobot.tf/getSku/fromNameBulk", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            data: JSON.stringify(missing),
        });
        const body = JSON.parse(res.responseText);
        const skus = body.skus ?? body.result ?? body.items ?? body;
        if (Array.isArray(skus)) missing.forEach((name, i) => skus[i] && (cache[name] = typeof skus[i] === "string" ? skus[i] : skus[i].sku));
        else if (skus && typeof skus === "object") Object.assign(cache, skus);
        GM_setValue(CACHE_KEY, cache);
    }
    return Object.fromEntries(names.map(name => [name, cache[name] ?? null]));
}
