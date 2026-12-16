// STN item page (stntrading.eu/item/tf2/<name>): any item, not only Unusuals.
// Adds collection + grade, an effect switcher for Unusuals, buttons to the other sites, and
// backpack.tf's best buy/sell orders next to STN's prices.
// Based on STN+ by eeek (MIT): https://github.com/yaboieeek/.tf-plus

import { el } from "../../../shared/dom-utils.js";
import { parseFullName, parseSku, bptfName, isUnusual } from "../../../shared/item.js";
import { siteLinks, SITES } from "../../../shared/site-links.js";
import { collectionInfo, effectsOfType } from "../../../shared/schema.js";
import { collectionBadge } from "../../../shared/ui.js";
import { skuFromName } from "../../../shared/autobot.js";
import { bptfOrders, ordersCacheAgeMinutes } from "./bptf-orders.js";
import { parsePrice, priceParts } from "../../../shared/currency.js";
import { keyPriceUsd } from "../../../shared/key-price.js";

const LINK_KEYS = ["bptf", "bptfClassifieds", "marketplace", "mannco", "gladiator", "snapshots", "archivist", "scm"];

function pageItemName() {
    const data = (typeof unsafeWindow !== "undefined" ? unsafeWindow : window).itemData;
    return data?.itemName ?? document.querySelectorAll(".card-title")[1]?.textContent.trim() ?? null;
}

async function resolveItem(name) {
    const parsed = parseFullName(name);
    try {
        const fromSku = parseSku(await skuFromName(name));
        return { ...fromSku, baseName: parsed.baseName, properName: parsed.properName, effectName: fromSku.effectName ?? parsed.effectName };
    } catch (err) {
        console.warn("[Potato STN] no SKU, using the name only:", err);
        return parsed;
    }
}

// STN's own prices: "Sell it for: 52.33 ref" is what STN pays, "Buy it for" what STN asks.
function stnPrices() {
    const [sellBox, buyBox] = document.querySelectorAll(".col-sm-6");
    const read = box => parsePrice(box?.querySelector("b")?.textContent.trim());
    return { buys: read(sellBox), sells: read(buyBox) };
}

function effectSwitcher(item) {
    const type = /^Taunt:/i.test(item.baseName) ? "taunt" : item.wear ? "weapon" : "cosmetic";
    const effects = effectsOfType(type).sort((a, b) => a.name.localeCompare(b.name));
    const select = el("select", {
        className: "form-select form-select-sm potato-stn-effects",
        title: "Switch effect",
        onchange: () => {
            const effect = effects.find(e => String(e.id) === select.value);
            location.href = SITES.stn.url({ ...item, effectId: effect.id, effectName: effect.name });
        },
    }, ...effects.map(e => el("option", { value: e.id, selected: e.id === item.effectId }, e.name)));
    return el("label", { className: "potato-stn-effect-label" }, "★ Effect ", select);
}

function priceText(price) {
    if (!price) return "—";
    if (price.usd) return `$${price.usd}`;
    return priceParts(price).join(", ");
}

function ordersTable(stn, bptf, keyUsd) {
    const usdNote = bptf.sell?.usd
        ? el("div", { className: "potato-stn-note", title: `Key rate: $${keyUsd} (Marketplace.tf lowest)` },
            `Marketplace.tf seller: ≈ ${Math.floor((bptf.sell.usd / keyUsd) * 100) / 100} keys`)
        : null;
    const row = (label, stnValue, bptfValue) => el("tr", {}, el("th", {}, label), el("td", {}, priceText(stnValue)), el("td", {}, priceText(bptfValue)));
    return el("div", {},
        el("table", { className: "potato-stn-orders" },
            el("thead", {}, el("tr", {}, el("th", {}, ""), el("th", {}, "STN"), el("th", {}, "backpack.tf"))),
            el("tbody", {},
                row("Sell to (buy orders)", stn.buys, bptf.buy),
                row("Buy from (sell orders)", stn.sells, bptf.sell),
            ),
        ),
        usdNote,
    );
}

function stabilityBadge({ stability, buyerCount }) {
    if (stability == null) return el("span", { className: "potato-stn-pill is-bad", title: "Fewer than 3 buy orders on backpack.tf" }, `Buyers: ${buyerCount}`);
    const [cls, text] = stability > 90 ? ["is-good", "stable"] : stability > 50 ? ["is-warn", "check buyers"] : ["is-bad", "not stable"];
    return el("span", { className: `potato-stn-pill ${cls}`, title: "How close the top 3 backpack.tf buy orders are to each other" }, `Buyers ${stability}% · ${text}`);
}

function sellersBadge(count) {
    const cls = count <= 1 ? "is-good" : count === 2 ? "is-warn" : "is-bad";
    return el("span", { className: `potato-stn-pill ${cls}` }, `${count} seller${count === 1 ? "" : "s"} on backpack.tf`);
}

export async function initItemPage() {
    const name = pageItemName();
    const target = document.querySelector(".col-sm-8.col-md-7.col-lg-8");
    if (!name || !target) return;
    const item = await resolveItem(name);

    const title = document.querySelectorAll(".card-title")[1] ?? document.querySelector(".card-title");
    const badge = collectionBadge(collectionInfo(item));
    if (badge) title?.after(badge);
    if (isUnusual(item) && item.effectId) (badge ?? title)?.after(effectSwitcher(item));

    const links = siteLinks(item, LINK_KEYS).map(link =>
        el("a", { className: "btn btn-sm potato-stn-link", href: link.url, target: "_blank", rel: "noopener", title: `View on ${link.name}` },
            el("img", { src: link.icon, alt: "" }), " ", link.name));
    const orders = el("div", { className: "potato-stn-orders-box" }, el("div", { className: "potato-stn-loading" }, "Loading backpack.tf orders…"));
    const panel = el("div", { className: "potato-stn-panel" },
        el("div", { className: "potato-stn-title" }, "\u{1F954} Potato"),
        el("div", { className: "potato-stn-links" }, ...links),
        orders,
    );
    target.append(panel);

    const bptfSku = bptfName(item);
    try {
        const [data, keyUsd] = await Promise.all([bptfOrders(bptfSku), keyPriceUsd()]);
        const age = ordersCacheAgeMinutes(bptfSku);
        orders.replaceChildren(
            ordersTable(stnPrices(), data, keyUsd),
            el("div", { className: "potato-stn-pills" },
                sellersBadge(data.sellerCount),
                stabilityBadge(data),
                age ? el("span", { className: "potato-stn-pill", title: "Cached for 30 minutes" }, `\u{1F504} ${age} min old`) : null,
            ),
        );
    } catch (err) {
        console.error("[Potato STN] backpack.tf orders:", err);
        orders.replaceChildren(el("div", { className: "potato-stn-loading" },
            "backpack.tf orders failed to load (are you signed in on backpack.tf?). Try again later."));
    }
}
