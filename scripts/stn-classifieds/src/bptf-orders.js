// backpack.tf classifieds snapshot for one item: best sell and buy order, number of sellers, and
// how stable the top buy orders are. Cached for 30 minutes per item.
// Stability idea and maths from STN+ by eeek (MIT): https://github.com/yaboieeek/.tf-plus

import { cached, cacheAge, gmJson } from "../../../shared/gm.js";
import { keyPriceRef } from "../../../shared/key-price.js";
import { refToScrap } from "../../../shared/currency.js";

const TTL = 30 * 60 * 1000;
export const STABILITY_COUNT = 3;

const cacheKey = sku => `bptf_orders:${sku}`;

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

// Buy orders asking for spells, parts or paints (attribute defindex > 1000) are not for the plain item.
const isPlainBuyOrder = listing => !(listing.item?.attributes ?? []).some(attr => Number(attr.defindex) > 1000);

export function summarize(listings, keyRef) {
    const sells = listings.filter(l => l.intent === "sell").map(l => l.currencies ?? {});
    const buys = listings.filter(l => l.intent === "buy" && isPlainBuyOrder(l)).map(l => l.currencies ?? {});
    const top = buys.slice(0, STABILITY_COUNT).map(c => toScrap(c, keyRef));
    return {
        sell: sells[0] ? { keys: sells[0].keys ?? 0, metal: sells[0].metal ?? 0, usd: sells[0].usd ?? 0 } : null,
        buy: buys[0] ? { keys: buys[0].keys ?? 0, metal: buys[0].metal ?? 0 } : null,
        sellerCount: sells.length,
        buyerCount: buys.length,
        stability: stability(top),
    };
}

export async function bptfOrders(sku) {
    return cached(cacheKey(sku), TTL, async () => {
        const data = await gmJson(`https://backpack.tf/api/classifieds/listings/snapshot?sku=${encodeURIComponent(sku)}&appid=440`);
        if (data?.message) throw new Error(data.message);
        return summarize(data?.listings ?? [], await keyPriceRef());
    });
}

export function ordersCacheAgeMinutes(sku) {
    const age = cacheAge(cacheKey(sku));
    return age == null ? null : Math.round(age / 60000);
}
