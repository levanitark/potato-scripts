// STN item page (stntrading.eu/item/tf2/<name>): any item, not only Unusuals.
// Laid out like STN+ by yaboieeek (MIT, https://github.com/yaboieeek/.tf-plus):
//   title, collection & grade, effect switcher (Unusuals)
//   "View on" buttons for every site  +  Steam Market / wishlist / reprice / bot inventory buttons
//   Sell orders | Buy orders: STN's prices with Buy / Sell strips, stock, buy limit, amount stepper
//   Bots with stock: every STN bot that has the item and how many it holds
//   Backpack.tf: best sell and buy order, sellers total, buy order stability
// STN's own price row stays in the page, hidden: our Buy / Sell / bot buttons click its buttons,
// so STN's own handlers do the work.

import { el } from "../../../shared/dom-utils.js";
import { parseFullName, parseSku, bptfName, isUnusual } from "../../../shared/item.js";
import { SITES } from "../../../shared/site-links.js";
import { collectionInfo, effectsOfType } from "../../../shared/schema.js";
import { collectionBadge } from "../../../shared/ui.js";
import { skuFromName } from "../../../shared/autobot.js";
import { bptfOrders, ordersCacheAgeMinutes, STABILITY_COUNT } from "../../../shared/bptf-orders.js";
import { parsePrice, priceParts, refToScrap, scrapToRef } from "../../../shared/currency.js";
import { keyPriceUsd } from "../../../shared/key-price.js";

const VIEW_ON = [
    ["bptf", "Backpack.tf"],
    ["bptfClassifieds", "Classifieds"],
    ["marketplace", "Marketplace"],
    ["mannco", "Mannco"],
    ["gladiator", "Gladiator"],
    ["snapshots", "Snapshots"],
    ["archivist", "Archivist"],
];

function pageItemName() {
    const data = (typeof unsafeWindow !== "undefined" ? unsafeWindow : window).itemData;
    return data?.itemName ?? document.querySelector(".card-title")?.textContent.trim() ?? null;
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

// STN's own row: "Sell it for" (what STN pays) with a Sell button, "Buy it for" (what STN asks)
// with an amount select and a quick-buy button, the wishlist/reprice buttons and the bots that
// have the item.
function readStnRow(row) {
    const [sellToStn, buyFromStn] = row.querySelectorAll(".col-sm-6");
    const side = (col, button) => {
        const countEl = col?.querySelector(".text-success b, .text-danger b");
        const count = countEl ? Number(countEl.textContent.trim()) : null;
        const limit = countEl?.dataset.stockLimit;
        const select = col?.querySelector("#quickBuySelect, select") ?? null;
        return {
            price: parsePrice(col?.querySelector("b")?.textContent.trim()),
            available: Boolean(col?.querySelector(".text-success")),
            count: Number.isFinite(count) ? count : null,
            limit: limit != null && limit !== "" ? Number(limit) : null,
            select,
            maxAmount: select ? Math.max(1, ...[...select.options].map(o => Number(o.value)).filter(Number.isFinite)) : 1,
            button: col?.querySelector(button) ?? null,
        };
    };
    return {
        stnBuys: side(sellToStn, "button.btn-success"),
        stnSells: side(buyFromStn, "button.btn-warning"),
        stockButtons: [row.querySelector("#wishlist_add"), row.querySelector("#wishlist_remove"), row.querySelector("#request_reprice")].filter(Boolean),
        bots: [...row.querySelectorAll(".tfip-pg-bx-wrap")].map(node => ({
            node,
            name: node.querySelector(".tfip-pg-bt-botname")?.textContent.trim() ?? "STN bot",
            count: Number(node.querySelector("b")?.textContent.trim()) || 0,
        })),
    };
}

// ---------- pieces ----------

function viewOnButton(site, label, url) {
    return el("a", { className: "potato-viewon", href: url, target: "_blank", rel: "noopener", title: `View on ${site.name}` },
        el("img", { src: site.icon, alt: "", loading: "lazy" }),
        el("span", {}, el("span", { className: "potato-viewon-small" }, "View on"), el("span", { className: "potato-viewon-name" }, label)),
    );
}

function squareButton(icon, title, { href, className = "", ...rest } = {}) {
    return el(href ? "a" : "button", { type: href ? null : "button", href, className: `potato-square ${className}`, title, ...rest },
        el("i", { className: icon }));
}

function stockButtons(item, stn) {
    const buttons = [];
    const scm = SITES.scm.url(item);
    if (scm) buttons.push(squareButton("fab fa-steam-symbol", "Steam Community Market", { href: scm, target: "_blank", rel: "noopener", className: "is-grey" }));
    const icons = { wishlist_add: ["fas fa-heart", "Add to wishlist"], wishlist_remove: ["far fa-heart", "Remove from wishlist"], request_reprice: ["fas fa-search-dollar", "Request repricing"] };
    for (const original of stn.stockButtons) {
        const [icon, title] = icons[original.id] ?? ["fas fa-circle", original.textContent.trim()];
        buttons.push(squareButton(icon, title, {
            className: original.id === "request_reprice" ? "is-grey" : "is-red",
            onclick: event => {
                event.preventDefault();
                original.click();
            },
        }));
    }
    return el("div", { className: "potato-stock-buttons" }, ...buttons);
}

function priceLines(price, emptyText) {
    if (!price || (!price.keys && !price.metal && !price.usd)) {
        return [el("div", { className: "potato-keys" }, emptyText), el("div", { className: "potato-metal" }, " ")];
    }
    if (price.usd) return [el("div", { className: "potato-keys is-usd" }, `$${price.usd}`), el("div", { className: "potato-metal potato-usd-keys" }, " ")];
    // Under a key the ref price is the headline, not "0 keys".
    if (!price.keys) return [el("div", { className: "potato-keys" }, `${price.metal ?? 0} ref`), el("div", { className: "potato-metal" }, " ")];
    return [
        el("div", { className: "potato-keys" }, `${price.keys} key${price.keys === 1 ? "" : "s"}`),
        el("div", { className: "potato-metal" }, price.metal ? `${price.metal} ref` : " "),
    ];
}

// One order box. intent "sell": a sell order (STN sells, so our strip says Buy); "buy": a buy order.
function orderBox(price, intent) {
    const text = el("div", { className: "potato-order-text" }, ...priceLines(price, `No ${intent === "sell" ? "sellers" : "buyers"}!`));
    return el("div", { className: `potato-order is-${intent}` }, text);
}

// price × amount, keys and metal kept apart (metal on the scrap grid): 1.55 ref × 3 → "4.66 ref"
function timesAmount(price, amount) {
    if (!price) return "";
    const keys = Math.round((price.keys ?? 0) * amount * 100) / 100;
    const metal = scrapToRef(refToScrap(price.metal ?? 0) * amount);
    return priceParts({ keys, metal }).join(", ");
}

// − [n] + bound to STN's hidden amount select (1..max).
function amountStepper(side, onChange) {
    const max = side.maxAmount;
    const input = el("input", { type: "number", min: 1, max, value: 1, className: "potato-qty-input", title: `Amount to buy (1–${max})` });
    const set = value => {
        const n = Math.min(max, Math.max(1, Math.round(Number(value)) || 1));
        input.value = n;
        minus.disabled = n <= 1;
        plus.disabled = n >= max;
        // STN's quick-buy reads #quickBuySelect's value on click; no change event needed.
        if (side.select) side.select.value = String(n);
        onChange(n);
    };
    const minus = el("button", { type: "button", className: "potato-qty-btn", title: "One less", onclick: () => set(Number(input.value) - 1) }, "−");
    const plus = el("button", { type: "button", className: "potato-qty-btn", title: "One more", onclick: () => set(Number(input.value) + 1) }, "+");
    input.addEventListener("change", () => set(input.value));
    input.addEventListener("wheel", event => {
        if (document.activeElement !== input) return;
        event.preventDefault();
        set(Number(input.value) + (event.deltaY < 0 ? 1 : -1));
    }, { passive: false });
    const maxButton = el("button", { type: "button", className: "potato-qty-max", title: `Buy as many as possible (${max})`, onclick: () => set(max) }, "max");
    const stepper = el("div", { className: "potato-qty" }, minus, input, plus, max > 1 ? maxButton : null);
    queueMicrotask(() => set(1));
    return stepper;
}

// STN's sell order (we buy from STN): price, stock, amount stepper and total, Buy strip.
function stnSellBox(side) {
    const text = el("div", { className: "potato-order-text" }, ...priceLines(side.price, "Not selling"));
    const count = side.count ?? 0;
    text.append(el("div", { className: `potato-stock-badge ${count > 0 ? "is-good" : "is-bad"}` },
        el("b", {}, String(count)), " in stock"));
    const strip = el("button", {
        type: "button",
        className: "potato-strip is-buy",
        disabled: !side.available || !side.button,
        onclick: () => {
            if (side.select) side.select.value = String(stepperValue());
            side.button?.click();
        },
    }, "Buy");
    let stepperValue = () => 1;
    if (side.available && side.select) {
        const total = el("div", { className: "potato-qty-total" });
        const stepper = amountStepper(side, n => {
            total.textContent = n > 1 ? `= ${timesAmount(side.price, n)}` : "";
            strip.textContent = n > 1 ? `Buy ${n}` : "Buy";
        });
        stepperValue = () => Number(stepper.querySelector("input").value) || 1;
        text.append(el("div", { className: "potato-qty-row" }, stepper, total));
    }
    const box = el("div", { className: "potato-order is-sell" }, text, strip);
    if (!side.available) {
        box.classList.add("is-unavailable");
        box.title = "STN is not selling this item right now.";
    }
    return box;
}

// STN's buy order (we sell to STN): price, how many more STN takes and its limit, Sell strip.
function stnBuyBox(side) {
    const text = el("div", { className: "potato-order-text" }, ...priceLines(side.price, "Not buying"));
    const count = side.count ?? 0;
    text.append(el("div", { className: `potato-stock-badge ${count > 0 ? "is-good" : "is-bad"}` },
        "buying ", el("b", {}, String(count)), " more",
        side.limit != null ? el("span", { className: "potato-stock-limit" }, ` · limit ${side.limit}`) : null));
    const box = el("div", { className: "potato-order is-buy" }, text, el("button", {
        type: "button",
        className: "potato-strip is-sell",
        disabled: !side.available || !side.button,
        onclick: () => side.button?.click(),
    }, "Sell"));
    if (!side.available) {
        box.classList.add("is-unavailable");
        box.title = "STN is not buying this item right now.";
    }
    return box;
}

// Every STN bot holding the item; a click opens that bot's inventory (STN's own button).
function botsRow(bots) {
    if (!bots.length) return null;
    const total = bots.reduce((sum, b) => sum + b.count, 0);
    return el("div", { className: "potato-bots" },
        el("p", { className: "potato-section-label" }, `Bots with stock (${total}):`),
        el("div", { className: "potato-bots-list" }, ...bots.map(bot => el("button", {
            type: "button",
            className: "potato-bot",
            title: `Open ${bot.name}'s inventory`,
            onclick: () => bot.node.click(),
        }, el("i", { className: "fab fa-steam-symbol" }), el("span", { className: "potato-bot-name" }, bot.name), el("span", { className: "potato-bot-count" }, String(bot.count))))),
    );
}

function sellersPill(count) {
    const cls = count <= 1 ? "is-good" : count === 2 ? "is-warn" : "is-bad";
    return el("div", { className: `potato-pill ${cls}` }, `${count} seller${count === 1 ? "" : "s"} total`);
}

function stabilityPill({ stability, buyerCount }) {
    if (stability == null) {
        return el("div", { className: "potato-pill is-invalid", title: `Needs at least ${STABILITY_COUNT} buy orders; backpack.tf has ${buyerCount}.` },
            `${buyerCount} buyer${buyerCount === 1 ? "" : "s"}`);
    }
    const [cls, text] = stability > 90 ? ["is-good", "Stable"] : stability > 50 ? ["is-warn", "Check buyers"] : ["is-bad", "Not stable!"];
    return el("div", { className: `potato-pill ${cls}`, title: `How close the top ${STABILITY_COUNT} backpack.tf buy orders are to each other` }, `${stability}% | ${text}`);
}

function effectSwitcher(item) {
    const type = /^Taunt:/i.test(item.baseName) ? "taunt" : item.wear ? "weapon" : "cosmetic";
    const effects = effectsOfType(type).sort((a, b) => a.name.localeCompare(b.name));
    const select = el("select", {
        className: "potato-effects",
        title: "Switch effect",
        onchange: () => {
            const effect = effects.find(e => String(e.id) === select.value);
            location.href = SITES.stn.url({ ...item, effectId: effect.id, effectName: effect.name });
        },
    }, ...effects.map(e => el("option", { value: e.id, selected: e.id === item.effectId }, e.name)));
    return el("label", { className: "potato-effect-switch" }, el("span", {}, "★ Effect"), select);
}

// ---------- page ----------

async function fillBackpack(container, header, item) {
    const sku = bptfName(item);
    const row = container.querySelector(".potato-orders-row");
    try {
        const [data, keyUsd] = await Promise.all([bptfOrders(sku, item), keyPriceUsd().catch(() => null)]);
        const sellBox = orderBox(data.sell, "sell");
        const usdKeys = sellBox.querySelector(".potato-usd-keys");
        if (usdKeys && keyUsd) {
            usdKeys.textContent = `~${Math.floor((data.sell.usd / keyUsd) * 100) / 100} keys`;
            usdKeys.title = `Marketplace.tf seller. Key rate: $${keyUsd}`;
        }
        row.replaceChildren(sellBox, orderBox(data.buy, "buy"));
        container.append(el("div", { className: "potato-orders-row potato-pills" }, sellersPill(data.sellerCount), stabilityPill(data)));
        const age = ordersCacheAgeMinutes(sku);
        if (age) header.append(el("span", { className: "potato-cache-age", title: "backpack.tf data is cached for 30 minutes" }, ` 🔄 ${age} min`));
    } catch (err) {
        console.error("[Potato STN] backpack.tf orders:", err);
        row.remove();
        header.textContent = "Backpack.tf orders failed to load (signed in on backpack.tf?). Try again later.";
    }
}

export async function initItemPage() {
    const name = pageItemName();
    const target = document.querySelector(".col-sm-8.col-md-7.col-lg-8");
    const stnRow = target?.querySelector(":scope > .row.g-0");
    if (!name || !target || !stnRow) return;
    const item = await resolveItem(name);
    const stn = readStnRow(stnRow);

    const title = target.querySelector(".card-title");
    const extras = [collectionBadge(collectionInfo(item)), isUnusual(item) && item.effectId ? effectSwitcher(item) : null].filter(Boolean);
    if (extras.length) title?.after(el("div", { className: "potato-title-extras" }, ...extras));

    const viewOn = VIEW_ON
        .map(([key, label]) => {
            const url = SITES[key].url(item);
            return url && viewOnButton(SITES[key], label, url);
        })
        .filter(Boolean);

    const backpackHeader = el("p", { className: "potato-section-label" }, "Backpack.tf:");
    const backpack = el("div", { className: "potato-bptf" },
        backpackHeader,
        el("div", { className: "potato-orders-row" }, el("div", { className: "potato-order is-loading" }), el("div", { className: "potato-order is-loading" })),
    );

    const panel = el("div", { className: "potato-stn" },
        el("div", { className: "potato-buttons" }, el("div", { className: "potato-viewon-list" }, ...viewOn), stockButtons(item, stn)),
        el("div", { className: "potato-orders-headers" }, el("p", {}, "Sell orders"), el("p", {}, "Buy orders")),
        el("div", { className: "potato-orders-row" }, stnSellBox(stn.stnSells), stnBuyBox(stn.stnBuys)),
        botsRow(stn.bots),
        backpack,
    );
    stnRow.classList.add("potato-hidden-stn-row");
    stnRow.before(panel);

    await fillBackpack(backpack, backpackHeader, item);
}
