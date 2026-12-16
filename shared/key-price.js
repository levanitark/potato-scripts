// Key price in refined metal (pricedb.io) and in USD (lowest Marketplace.tf price, via backpack.tf),
// each cached for 12 hours. Scripts using these need @connect pricedb.io / backpack.tf.

import { cached, gmJson } from "./gm.js";

const TTL = 12 * 60 * 60 * 1000;
export const DEFAULT_KEY_REF = 60;
export const DEFAULT_KEY_USD = 1.8;

export async function keyPriceRef() {
    try {
        return await cached("key_price_ref", TTL, async () => {
            const data = await gmJson("https://pricedb.io/api/item/5021;6");
            const metal = Number(data?.buy?.metal ?? data?.sell?.metal);
            if (!(metal > 0)) throw new Error("no key price in pricedb.io response");
            return metal;
        });
    } catch (err) {
        console.warn("[Potato] key price (ref):", err);
        return DEFAULT_KEY_REF;
    }
}

export async function keyPriceUsd() {
    try {
        return await cached("key_price_usd", TTL, async () => {
            const data = await gmJson("https://backpack.tf/item/get_third_party_prices/Unique/Mann%20Co.%20Supply%20Crate%20Key/Tradable/Craftable");
            const usd = Number(String(data?.prices?.mp?.lowest_price ?? "").replace("$", ""));
            if (!(usd > 0)) throw new Error("no Marketplace.tf key price");
            return usd;
        });
    } catch (err) {
        console.warn("[Potato] key price (USD):", err);
        return DEFAULT_KEY_USD;
    }
}
