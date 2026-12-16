// backpack.tf classifieds snapshot for one item: best sell and buy order, number of sellers, and
// how stable the top buy orders are. Cached for 30 minutes per item.
// Stability idea and maths from STN+ by eeek (MIT): https://github.com/yaboieeek/.tf-plus

import { cached, cacheAge, gmJson } from "../../../shared/gm.js";
import { keyPriceRef } from "../../../shared/key-price.js";
import { refToScrap } from "../../../shared/currency.js";

const TTL = 30 * 60 * 1000;
export const STABILITY_COUNT = 3;

const cacheKey = sku => `bptf_orders2:${sku}`; // v2: new buy order filter

export function toScrap({ keys = 0, metal = 0 }, keyRef) {
    return keys * refToScrap(keyRef) + refToScrap(metal);
}

// 100 when the top buy orders are equal; lower as their spread grows relative to their average.
export function stability(prices) {
    if (prices.length < STABILITY_COUNT) return null;
    const max = Math.max(...prices);
    const min = Math.min(...prices);
    const avg = prices.reduce((sum, p) => sum + p, 0) / prices.length;
    if (!avg) return null;
    const spread = ((max - min) / avg) * 100;
    return Math.max(0, Math.floor((100 - spread) * 10) / 10);
}

// Attributes that make a buy order ask for a special version of the item: paint, Strange parts,
// spells. Such orders pay more than the plain item is worth, so they are left out.
const SPECIAL_ATTRIBUTES = new Set([142, 261, 379, 380, 381, 382, 383, 384, 494, 495, 1004, 1005, 1006, 1007, 1008, 1009]);
const KILLSTREAK_TIER = 2025;
const FESTIVIZED = 2053;

// A buy order for the item as the page shows it: no paint/parts/spells, and a killstreak or
// festivizer only when the page's item has one.
export function isPlainBuyOrder(listing, item = {}) {
    return !(listing.item?.attributes ?? []).some(attr => {
        const id = Number(attr.defindex);
        if (SPECIAL_ATTRIBUTES.has(id)) return true;
        if (id === KILLSTREAK_TIER) return !item.killstreak;
        if (id === FESTIVIZED) return !item.festivized;
        return false;
    });
}

export function summarize(listings, keyRef, item = {}) {
    const sells = listings.filter(l => l.intent === "sell").map(l => l.currencies ?? {});
    const buys = listings.filter(l => l.intent === "buy" && isPlainBuyOrder(l, item)).map(l => l.currencies ?? {});
    const top = buys.slice(0, STABILITY_COUNT).map(c => toScrap(c, keyRef));
    return {
        sell: sells[0] ? { keys: sells[0].keys ?? 0, metal: sells[0].metal ?? 0, usd: sells[0].usd ?? 0 } : null,
        buy: buys[0] ? { keys: buys[0].keys ?? 0, metal: buys[0].metal ?? 0 } : null,
        sellerCount: sells.length,
        buyerCount: buys.length,
        stability: stability(top),
    };
}

export async function bptfOrders(sku, item = {}) {
    return cached(cacheKey(sku), TTL, async () => {
        const data = await gmJson(`https://backpack.tf/api/classifieds/listings/snapshot?sku=${encodeURIComponent(sku)}&appid=440`);
        if (data?.message) throw new Error(data.message);
        return summarize(data?.listings ?? [], await keyPriceRef(), item);
    });
}

export function ordersCacheAgeMinutes(sku) {
    const age = cacheAge(cacheKey(sku));
    return age == null ? null : Math.round(age / 60000);
}
