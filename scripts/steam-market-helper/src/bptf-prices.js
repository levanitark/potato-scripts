// backpack.tf best buy order and lowest sell for each unusual effect on a Steam Market page, and
// for any other item one price for the whole page (bptfItemPrice, backpack.tf snapshot only).
//
// Steam lists every effect of an unusual hat under one market page, so the price is looked up per
// listing, by its effect. Two sources:
//   1. Your own STN Unusuals server (stn-unusuals, GET /ext/bptf-prices): its MongoDB copy of
//      backpack.tf, bait orders left out, any-effect buy orders included. One request per page.
//      Its URL and token are yours alone: they live in this script's settings or in the
//      gitignored secrets.local.json, never in the public build.
//   2. Otherwise backpack.tf's snapshot API (your backpack.tf login), one request per effect,
//      spaced out, plus one for the any-effect buy orders. Its "sku" parameter is backpack.tf's
//      item name: "Nuts n' Bolts Brain-Warming Wear", and "Unusual Brain-Warming Wear" for the
//      any-effect orders; a numeric SKU ("30827;5;u31") finds nothing.
// Shown as "bp <lowest sell> / <best buy order> keys". Prices are kept in keys: { buyKeys, sellKeys, anyEffect, sellers, botSellers, updatedAt, source }.

import { gmJson } from "../../../shared/gm.js";
import { bptfOrders, ordersCacheAgeMinutes } from "../../../shared/bptf-orders.js";
import { keyPriceRef } from "../../../shared/key-price.js";
import { priceParts, refToKeysAndRef } from "../../../shared/currency.js";

const STN_TTL = 10 * 60 * 1000;
const STN_TIMEOUT = 8000;
const STN_RETRY_AFTER = 60 * 1000; // after a failed request, use backpack.tf for a minute
const STN_MAX_NAMES = 60;
const BPTF_GAP = 1000;

const prices = new Map(); // STN name → price, or null while it loads
const listeners = new Set();
let queue = new Map(); // STN name → { marketName, effectName }
let flushTimer = null;
let stnDownUntil = 0;
let bptfChain = Promise.resolve();

export function onPrices(fn) {
    listeners.add(fn);
}

function notify() {
    listeners.forEach(fn => fn());
}

// Unusual hats and taunts, Strange or not: "Unusual <name>" / "Strange Unusual <name>" on Steam.
// Killstreak and War Paint unusuals are left out: Steam's market name doesn't say all backpack.tf needs.
export function unusualName(marketName) {
    const match = String(marketName ?? "").match(/^(Strange )?Unusual (.+)$/);
    if (!match || /Killstreak|\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle Scarred)\)/.test(match[2])) return null;
    return { strange: !!match[1], base: match[2] };
}

// The name the STN server knows: "Unusual Nuts n' Bolts Brain-Warming Wear",
// "Strange Unusual Vivid Plasma California Cap".
export function stnName(marketName, effectName) {
    const parsed = effectName && unusualName(marketName);
    if (!parsed) return null;
    return `${parsed.strange ? "Strange " : ""}Unusual ${effectName} ${parsed.base}`;
}

// The price for a listing's effect: a price object, undefined while it loads (asked for now).
export function bptfPrice(marketName, effectName, config) {
    const name = stnName(marketName, effectName);
    if (!name) return undefined;
    if (prices.has(name)) return prices.get(name) ?? undefined;
    prices.set(name, null);
    queue.set(name, { marketName, effectName });
    clearTimeout(flushTimer);
    flushTimer = setTimeout(() => flush(config), 300);
    return undefined;
}

async function flush(config) {
    const batch = queue;
    queue = new Map();
    // Strange unusuals go to backpack.tf: the server keeps neither their listings up to date nor
    // their any-effect orders ("Strange Unusual <hat>").
    const plain = [...batch.keys()].filter(name => !name.startsWith("Strange "));
    let left = [...batch.keys()];
    const { url, token } = config();
    if (url && token && plain.length && Date.now() >= stnDownUntil) {
        try {
            left = [...left.filter(name => !plain.includes(name)), ...await fromStn(plain, url, token)];
        } catch (err) {
            console.warn("[Potato Market] STN server:", err.message, "— using backpack.tf");
            stnDownUntil = Date.now() + STN_RETRY_AFTER;
            left = left.filter(name => !prices.get(name)); // the ones a cache or an earlier chunk didn't price
        }
        notify();
    }
    for (const name of left) {
        const { marketName, effectName } = batch.get(name);
        bptfChain = bptfChain.then(() => fromBptf(name, marketName, effectName)).then(notify, notify);
    }
}

// ---------- STN server ----------

function cacheKey(name) {
    return `stn_bp:${name}`;
}

// Prices the names from the cache or the STN server; returns the names left for backpack.tf: those
// the server has nothing for (no buy order, no sell listing). Throws when the server can't be
// reached or refuses the token.
async function fromStn(names, url, token) {
    const missing = [];
    const empty = [];
    const use = (name, price) => {
        if (price.buyKeys > 0 || price.sellKeys > 0) prices.set(name, price);
        else empty.push(name);
    };
    for (const name of names) {
        const entry = GM_getValue(cacheKey(name), null);
        if (entry && Date.now() - entry.at < STN_TTL) use(name, entry.value);
        else missing.push(name);
    }
    for (let i = 0; i < missing.length; i += STN_MAX_NAMES) {
        const chunk = missing.slice(i, i + STN_MAX_NAMES);
        const query = chunk.map(n => `names=${encodeURIComponent(n)}`).join("&");
        const data = await gmJson(`${url.replace(/\/+$/, "")}/ext/bptf-prices?${query}`, {
            headers: { Authorization: `Token ${token}` },
            timeout: STN_TIMEOUT,
        });
        for (const name of chunk) {
            const price = fromStnItem(data?.items?.[name], data?.key_price_ref);
            GM_setValue(cacheKey(name), { at: Date.now(), value: price });
            use(name, price);
        }
    }
    return empty;
}

// One item of the server's answer (prices in ref) → a price in keys.
export function fromStnItem(info, keyRef) {
    const keys = ref => (ref > 0 && keyRef > 0 ? ref / keyRef : null);
    return {
        buyKeys: keys(info?.price),
        sellKeys: keys(info?.lowest_sell),
        anyEffect: info?.any_effect_price != null && info.any_effect_price === info?.price && info.price !== info?.own_price,
        sellers: info?.sellers ?? 0,
        botSellers: info?.bot_sellers ?? 0,
        updatedAt: info?.snapshot_time ? info.snapshot_time * 1000 : null,
        source: "stn",
    };
}

// ---------- backpack.tf snapshots (fallback) ----------

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// backpack.tf names for the snapshot API: the effect's own item and the any-effect "Unusual <hat>".
// "Strange Vivid Plasma California Cap" / "Strange Unusual California Cap" for a Strange one.
export function snapshotNames(marketName, effectName) {
    const { strange, base } = unusualName(marketName);
    return { own: `${strange ? "Strange " : ""}${effectName} ${base}`, any: marketName };
}

const fresh = sku => ordersCacheAgeMinutes(sku) != null && ordersCacheAgeMinutes(sku) < 30;

// Any other item (Strange, Unique, Genuine, killstreak weapons...): every listing on the page is
// the same item, so one price for the page, from the snapshot of its backpack.tf name
// ("Strange Sheriff's Stetson"). `item` keeps killstreak / festivized buy orders when the item has them.
export function bptfItemPrice(bptfName, item) {
    const name = `item:${bptfName}`;
    if (prices.has(name)) return prices.get(name) ?? undefined;
    prices.set(name, null);
    bptfChain = bptfChain.then(() => fromBptfItem(name, bptfName, item)).then(notify, notify);
    return undefined;
}

async function fromBptfItem(name, sku, item) {
    try {
        if (!fresh(sku)) await wait(BPTF_GAP);
        const orders = await bptfOrders(sku, item);
        prices.set(name, { ...merge(orders, null, await keyPriceRef(), "bptf"), forItem: true, updatedAt: Date.now() - (ordersCacheAgeMinutes(sku) ?? 0) * 60000 });
    } catch (err) {
        console.warn("[Potato Market] backpack.tf snapshot:", sku, err.message);
        prices.set(name, { ...merge(null, null, 0, "bptf"), forItem: true });
    }
}

async function fromBptf(name, marketName, effectName) {
    const { own, any } = snapshotNames(marketName, effectName);
    try {
        if (!fresh(any)) await wait(BPTF_GAP);
        const anyOrders = await bptfOrders(any).catch(() => null);
        if (!fresh(own)) await wait(BPTF_GAP);
        const ownOrders = await bptfOrders(own);
        prices.set(name, { ...merge(ownOrders, anyOrders, await keyPriceRef(), "bptf"), updatedAt: Date.now() - (ordersCacheAgeMinutes(own) ?? 0) * 60000 });
    } catch (err) {
        console.warn("[Potato Market] backpack.tf snapshot:", own, err.message);
        prices.set(name, merge(null, null, 0, "bptf"));
    }
}

// The effect's own summary and the any-effect summary (shared/bptf-orders.js) → a price in keys.
// The buy price is the higher of the two, like the STN server; sells are always effect-specific.
export function merge(own, any, keyRef, source) {
    const keys = c => (c && keyRef > 0 ? (c.keys ?? 0) + (c.metal ?? 0) / keyRef : null);
    const ownBuy = keys(own?.buy);
    const anyBuy = keys(any?.buy);
    const buyKeys = Math.max(ownBuy ?? 0, anyBuy ?? 0) || null;
    return {
        buyKeys,
        sellKeys: keys(own?.sell) || null,
        anyEffect: anyBuy != null && anyBuy === buyKeys && anyBuy !== ownBuy,
        sellers: own?.sellerCount ?? 0,
        botSellers: null,
        updatedAt: null,
        source,
    };
}

// ---------- display ----------

function formatSide(keys, refPerKey, showRef) {
    if (!(keys > 0)) return "—";
    if (keys < 1 || showRef) return priceParts(refToKeysAndRef(keys * refPerKey, refPerKey)).join(" ");
    return keys.toFixed(2);
}

// "bp 6.43 / 6.00 keys" (lowest sell / best buy order), or "bp 6 keys / 5 keys 12.33 ref" under a
// key or in keys + ref.
export function bpLine({ buyKeys, sellKeys }, { refPerKey, showRef }) {
    const decimal = !showRef && [buyKeys, sellKeys].every(k => !(k > 0) || k >= 1);
    const buy = formatSide(buyKeys, refPerKey, !decimal);
    const sell = formatSide(sellKeys, refPerKey, !decimal);
    return `bp ${sell} / ${buy}${decimal && (buyKeys > 0 || sellKeys > 0) ? " keys" : ""}`;
}

// The listing costs no more than backpack.tf's best buy order.
export function isDeal(listingKeys, { buyKeys }) {
    return buyKeys > 0 && listingKeys > 0 && listingKeys <= buyKeys;
}

function ago(ms) {
    const minutes = Math.round((Date.now() - ms) / 60000);
    if (minutes < 60) return `${Math.max(0, minutes)} min ago`;
    const hours = Math.round(minutes / 60);
    return hours < 48 ? `${hours} h ago` : `${Math.round(hours / 24)} days ago`;
}

export function bpTooltip(price, options) {
    const side = keys => formatSide(keys, options.refPerKey, options.showRef) + (keys >= 1 && !options.showRef ? " keys" : "");
    const lines = [
        `backpack.tf for this ${price.forItem ? "item" : "effect"} (${price.source === "stn" ? "STN server" : "backpack.tf snapshot"})`,
        `Lowest sell: ${price.sellKeys > 0 ? side(price.sellKeys) : "none"}, ${price.sellers} seller${price.sellers === 1 ? "" : "s"}`
            + (price.botSellers ? ` (${price.botSellers} bot${price.botSellers === 1 ? "" : "s"})` : ""),
        `Best buy order: ${price.buyKeys > 0 ? side(price.buyKeys) + (price.anyEffect ? " (any-effect order)" : "") : "none"}`,
    ];
    if (price.source === "stn") lines.push(price.updatedAt ? `Snapshot ${ago(price.updatedAt)}` : "Never snapshotted: only listings the live feed has seen");
    else if (price.updatedAt) lines.push(`Fetched ${ago(price.updatedAt)}`);
    return lines.join("\n");
}
