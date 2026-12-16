// = Potato = Steam Market Helper — TF2 on the Steam Community Market (the new React market).
// Rebuilt from scm-helper by matthew44123 (MIT), https://github.com/matthew44123/scm-helper,
// which stopped working when Steam replaced the market UI.
//
// Listing pages (/market/listings/440/<name>):
//   - per listing: site buttons (backpack.tf, classifieds, STN, Mannco, Marketplace) with the
//     listing's own unusual effect, the effect name, killstreak sheen/killstreaker, Fabricator
//     parts already added, and the price in keys
//   - for the item: PriceDB / Naked / War Paint / Kit stats buttons, collection & grade, quick navigator
// Search pages (/market/search?appid=440): site buttons and the price in keys on each result.

import { addStyle, el, onDomChange, awaitDocumentReady } from "../../../shared/dom-utils.js";
import { parseFullName, parseSku, isUnusual } from "../../../shared/item.js";
import { SITES } from "../../../shared/site-links.js";
import { collectionInfo, effectId as effectIdByName } from "../../../shared/schema.js";
import { collectionBadge } from "../../../shared/ui.js";
import { skuFromName } from "../../../shared/autobot.js";
import { cached } from "../../../shared/gm.js";
import { keyPriceRef } from "../../../shared/key-price.js";
import { priceParts, refToKeysAndRef } from "../../../shared/currency.js";
import { hookFetch, readServerData, getListing, onListings, buyerPrice, descriptionLines, currencyConfig, walletCurrencyId } from "./listing-data.js";
import { effectFromDescriptions, killstreakFromDescriptions, prefilledParts, parseMoney, SHEEN_COLORS, KILLSTREAKER_ICONS, HIGH_TIER_KILLSTREAKERS } from "./attributes.js";
import { priceDbButtons } from "./pricedb.js";
import { renderNavigator } from "./navigator.js";
import { setting, openSettings } from "./settings.js";
import css from "./style.css";

const LINK_KEYS = [["bptf", "BPTF"], ["bptfClassifieds", "CLS"], ["stn", "STN"], ["mannco", "MCS"], ["marketplace", "MP"]];

hookFetch(); // before the page's own scripts make their first request

let keyPrice = 0; // in wallet currency
let refPerKey = 0;
let autoKeyPrice = 0;

// ---------- prices ----------

async function loadKeyPrices() {
    const currency = walletCurrencyId();
    try {
        autoKeyPrice = await cached(`steam_key_price_${currency}`, 3 * 60 * 60 * 1000, async () => {
            const res = await fetch(`/market/priceoverview/?appid=440&currency=${currency}&market_hash_name=${encodeURIComponent("Mann Co. Supply Crate Key")}`);
            const data = await res.json();
            const price = parseMoney(data?.lowest_price ?? data?.median_price);
            if (!(price > 0)) throw new Error("no key price");
            return price;
        });
    } catch (err) {
        console.warn("[Potato Market] Steam key price:", err);
    }
    keyPrice = setting("keyPrice") || autoKeyPrice;
    refPerKey = setting("refPerKey") || await keyPriceRef();
}

function keyConversion(price) {
    if (!(price > 0) || !(keyPrice > 0)) return null;
    const keys = price / keyPrice;
    const lines = [];
    if (setting("showKeys")) lines.push(el("div", { className: "potato-keys" }, `≈ ${keys.toFixed(2)} keys`));
    if (setting("showFees")) lines.push(el("div", { className: "potato-keys-fees", title: "What the seller receives, in keys (13% Steam fee)" }, `≈ ${(keys * 0.87).toFixed(2)} keys after fees`));
    if (setting("showRef")) lines.push(el("div", { className: "potato-keys-ref" }, `≈ ${priceParts(refToKeysAndRef(keys * refPerKey, refPerKey)).join(" ")}`));
    return lines.length ? el("div", { className: "potato-market-price", title: `Key = ${keyPrice} (${setting("keyPrice") ? "your setting" : "Steam market lowest"})` }, ...lines) : null;
}

// ---------- buttons ----------

function linkButtons(item) {
    return LINK_KEYS
        .map(([key, label]) => {
            const url = SITES[key].url(item);
            return url && el("a", {
                className: `potato-market-tag potato-tag-${key}`,
                href: url,
                target: "_blank",
                rel: "noopener",
                title: `View on ${SITES[key].name}`,
                onclick: event => event.stopPropagation(),
            }, label);
        })
        .filter(Boolean);
}

function killstreakTags(lines, marketName) {
    const tags = [];
    const { sheen, killstreaker } = killstreakFromDescriptions(lines);
    if (sheen) tags.push(el("span", { className: "potato-market-tag is-info" }, el("span", { style: { color: SHEEN_COLORS[sheen] ?? "#fff" } }, "● "), sheen));
    if (killstreaker) {
        tags.push(el("span", { className: "potato-market-tag is-info" + (HIGH_TIER_KILLSTREAKERS.includes(killstreaker) ? " is-gold" : "") },
            `${KILLSTREAKER_ICONS[killstreaker] ?? "✨"} ${killstreaker}`));
    }
    if (/Kit Fabricator$/.test(marketName)) {
        const { parts, highlight } = prefilledParts(lines, marketName.includes("Professional"));
        if (parts.length) tags.push(el("span", { className: "potato-market-tag is-info" + (highlight ? " is-gold" : ""), title: "Parts already added to this Fabricator" }, parts.join(" ")));
    }
    return tags;
}

// ---------- listing page ----------

function marketNameFromPath() {
    const match = location.pathname.match(/^\/market\/listings\/440\/([^/?#]+)/);
    return match ? decodeURIComponent(match[1]) : null;
}

async function resolveItem(name) {
    const parsed = parseFullName(name);
    try {
        const sku = await skuFromName(name);
        return { item: { ...parseSku(sku), baseName: parsed.baseName, properName: parsed.properName }, sku };
    } catch {
        return { item: parsed, sku: null };
    }
}

const MONEY = /[A-Z]{3}\s*[\d.,]+|[$€£¥₴₾₽]\s*[\d.,]+|[\d.,]+\s*[$€£¥₴₾₽]/;

// Puts our row inside a market card. Grid view: above the price (& Buy) block. List view: under
// the item name. Both found by structure, because Steam's class names are hashed.
function placeRow(row, node) {
    const card = row.firstElementChild ?? row;
    const leaves = [...row.querySelectorAll("span, div")].filter(e => !e.children.length && e.textContent.trim());
    const anchor = row.querySelector("button") ?? leaves.findLast(e => MONEY.test(e.textContent));
    const firstText = leaves[0];
    if (!anchor || !firstText || firstText === anchor) return card.append(node);
    const textAncestors = new Set();
    for (let e = firstText; e && e !== row; e = e.parentElement) textAncestors.add(e);
    let side = anchor;
    while (side.parentElement && side.parentElement !== row && !textAncestors.has(side.parentElement)) side = side.parentElement;
    const before = side.previousElementSibling;
    if (before && before.textContent.trim()) before.append(node);
    else side.prepend(node);
}

function rowElement(...children) {
    const stop = event => event.stopPropagation();
    return el("div", { className: "potato-market-row", onclick: event => { if (!event.target.closest("a")) event.preventDefault(); stop(event); } }, ...children);
}

function decorateListingRows(item, marketName) {
    // Steam re-renders the cards (e.g. on grid/list switch), so check for our row, not a marker.
    for (const row of document.querySelectorAll('a[href*="detail="]')) {
        if (row.querySelector(".potato-market-row")) continue;
        const listingId = new URL(row.getAttribute("href"), location.href).searchParams.get("detail");
        const listing = getListing(listingId);
        if (!listing) continue; // data arrives with the page's next fetch; onListings re-runs this
        const lines = descriptionLines(listing);
        const effectName = effectFromDescriptions(lines);
        const rowItem = effectName ? { ...item, effectName, effectId: effectIdByName(effectName) } : item;

        const tags = [];
        if (setting("showLinks")) tags.push(...linkButtons(rowItem));
        if (effectName) tags.push(el("span", { className: "potato-market-tag is-effect" }, effectName));
        if (setting("showKillstreak")) tags.push(...killstreakTags(lines, marketName));
        const price = keyConversion(buyerPrice(listing));
        if (tags.length || price) placeRow(row, rowElement(...tags, price));
    }
}

function findMainColumn() {
    const chart = document.querySelector(".recharts-wrapper");
    const row = document.querySelector('a[href*="detail="]');
    if (chart && row) {
        const ancestors = new Set();
        for (let e = chart; e; e = e.parentElement) ancestors.add(e);
        for (let e = row; e; e = e.parentElement) if (ancestors.has(e)) return e;
    }
    let e = chart;
    while (e?.parentElement && e.parentElement.children.length < 2) e = e.parentElement;
    return e?.parentElement ?? null;
}

async function renderItemPanel(item, sku, marketName) {
    if (document.getElementById("potato-market-panel")) return;
    const main = findMainColumn();
    if (!main) return;
    const panel = el("div", { id: "potato-market-panel", className: "potato-market-panel" },
        el("div", { className: "potato-market-label" }, "\u{1F954} ", marketName));
    const badge = collectionBadge(collectionInfo(item));
    if (badge) panel.append(badge);
    const buttons = el("div", { className: "potato-market-buttons" }, ...linkButtons(item));
    if (setting("enablePriceDB") && sku) {
        for (const { label, url, title } of priceDbButtons(sku)) {
            buttons.append(el("a", { className: "potato-market-btn", href: url, target: "_blank", rel: "noopener", title }, label));
        }
    }
    panel.append(buttons);
    if (setting("enableNavigator")) panel.append(renderNavigator(item, marketName));
    main.prepend(panel);
}

// Hides the item's description lines in the page header (the lines Steam shows under the name).
function hideDescriptionText(serverData, marketName) {
    const query = serverData?.queries?.find(q => q.queryKey?.[0] === "market" && q.queryKey?.[1] === "description" && q.queryKey?.[3] === marketName);
    const texts = new Set((query?.state?.data?.descriptions ?? []).map(d => String(d.value ?? "").trim()).filter(Boolean));
    if (!texts.size) return;
    for (const node of document.querySelectorAll("body *")) {
        if (node.children.length || node.closest(`#potato-market-panel, a[href*="detail="]`)) continue;
        if (texts.has(node.textContent.trim())) node.classList.add("potato-hidden");
    }
}

async function listingPage(marketName, serverData) {
    const { item, sku } = await resolveItem(marketName);
    return () => {
        if (marketNameFromPath() !== marketName) return;
        decorateListingRows(item, marketName);
        renderItemPanel(item, sku, marketName);
        if (setting("hideDescriptions")) hideDescriptionText(serverData, marketName);
    };
}

// ---------- search page ----------

function searchPage() {
    return () => {
        for (const row of document.querySelectorAll('a[href*="/market/listings/440/"]')) {
            if (row.querySelector(".potato-market-row")) continue;
            const name = decodeURIComponent(new URL(row.href).pathname.split("/").pop());
            const item = parseFullName(name);
            const card = row.firstElementChild ?? row;
            const priceText = (card.textContent.match(MONEY) ?? [])[0];
            const tags = setting("showLinks") ? linkButtons(item) : [];
            const price = priceText ? keyConversion(parseMoney(priceText)) : null;
            if (tags.length || price) placeRow(row, rowElement(...tags, price));
        }
    };
}

// ---------- start ----------

async function start() {
    await awaitDocumentReady();
    addStyle(css, "potato-market");
    const serverData = readServerData();
    await loadKeyPrices();

    const symbol = currencyConfig()?.strSymbol;
    const showSettings = () => openSettings({ autoKeyPrice, autoRefPerKey: refPerKey, currencySymbol: symbol });
    GM_registerMenuCommand("Market Helper settings", showSettings);
    document.body.append(el("button", { type: "button", id: "potato-market-gear", title: "Potato Market Helper settings", onclick: showSettings }, "⚙"));

    // The market is a single-page app: one DOM watcher, and a handler that follows the route.
    let current = null;
    let handler = null;
    const update = () => handler?.();
    const route = async () => {
        if (location.href === current) return;
        current = location.href;
        handler = null;
        document.getElementById("potato-market-panel")?.remove();
        const name = marketNameFromPath();
        try {
            if (name) handler = await listingPage(name, serverData);
            else if (location.pathname.startsWith("/market/search")) handler = searchPage();
        } catch (err) {
            console.error("[Potato Market]", err);
        }
        update();
    };
    onListings(update);
    onDomChange(update);
    await route();
    setInterval(route, 500);
}

start().catch(err => console.error("[Potato Market]", err));
