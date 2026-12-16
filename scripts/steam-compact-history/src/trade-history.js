// Trade history and inventory history (steamcommunity.com/id/<you>/tradehistory and
// /inventoryhistory) list every item on its own, so a
// trade for 57 refined shows "Refined Metal" 57 times. This collapses identical items into one
// entry with a count, e.g. "57 × Refined Metal".
//
// "Identical" means same classid + instanceid in Steam's item data, so items that share a name
// but differ (Unusual effects, paints, strange parts) stay separate.

import { awaitDocumentReady } from "../../../shared/dom-utils.js";

const DONE_ATTR = "data-oco-grouped";

export function isTradeHistoryPage(pathname) {
    return /^\/(id|profiles)\/[^/]+\/(tradehistory|inventoryhistory)/.test(pathname);
}

// Groups in order of first appearance: [{ key, items: [...] }].
export function groupByKey(items, keyOf) {
    const groups = new Map();
    for (const item of items) {
        const key = keyOf(item);
        if (!groups.has(key)) groups.set(key, { key, items: [] });
        groups.get(key).items.push(item);
    }
    return [...groups.values()];
}

// The page wires each item's hover with HistoryPageCreateItemHover('<element id>', appid,
// '<contextid>', '<assetid>', '<amount>'); g_rgHistoryInventory holds the item data by asset.
export function parseHoverCalls(scriptText) {
    const assets = new Map();
    const re = /HistoryPageCreateItemHover\(\s*'([^']+)',\s*(\d+),\s*'(\d+)',\s*'(\d+)'/g;
    for (const [, elementId, appid, contextid, assetid] of scriptText.matchAll(re)) {
        assets.set(elementId, { appid, contextid, assetid });
    }
    return assets;
}

function itemKey(element, assets, inventory) {
    // Inventory history puts the item type on the element itself.
    if (element.dataset.classid) {
        return `${element.dataset.appid}_${element.dataset.classid}_${element.dataset.instanceid}`;
    }
    // Trade history only has the element id, which its hover script maps to an asset.
    const asset = assets.get(element.id);
    const data = asset && inventory?.[asset.appid]?.[asset.contextid]?.[asset.assetid];
    if (data) return `${asset.appid}_${data.classid}_${data.instanceid}`;
    // No item data: fall back to what is shown.
    const name = element.querySelector(".history_item_name")?.textContent ?? element.textContent;
    return `${name}|${element.querySelector("img")?.getAttribute("src") ?? ""}|${element.style.color}`;
}

function countBadge(count) {
    const badge = document.createElement("span");
    badge.className = "oco-history-count";
    badge.textContent = `${count} × `;
    Object.assign(badge.style, { color: "#ffffff", fontWeight: "bold" });
    return badge;
}

function groupItemsIn(groupElement, assets, inventory) {
    const items = [...groupElement.querySelectorAll(":scope > .history_item")];
    if (items.length < 2) return;
    const groups = groupByKey(items, element => itemKey(element, assets, inventory));
    if (groups.length === items.length) return; // nothing repeats

    // Keep the first element of each group (it keeps Steam's hover), drop the copies, and
    // rebuild the ", " separators between what is left.
    const kept = [];
    for (const { items: same } of groups) {
        const [first] = same;
        if (same.length > 1) {
            const name = first.querySelector(".history_item_name");
            (name ?? first).prepend(countBadge(same.length));
        }
        kept.push(first);
    }
    const children = [];
    kept.forEach((element, i) => {
        if (i > 0) children.push(document.createTextNode(", "));
        children.push(element);
    });
    groupElement.replaceChildren(...children);
}

export async function groupTradeHistory() {
    await awaitDocumentReady();
    const scriptText = [...document.scripts].map(s => s.textContent).join("\n");
    const assets = parseHoverCalls(scriptText);
    let inventory;
    try {
        inventory = g_rgHistoryInventory;
    } catch {
        inventory = undefined;
    }
    const groupNew = () => {
        for (const group of document.querySelectorAll(`.tradehistory_items_group:not([${DONE_ATTR}])`)) {
            group.setAttribute(DONE_ATTR, "");
            groupItemsIn(group, assets, inventory);
        }
    };
    groupNew();
    // Inventory history's "Load More" appends rows later.
    let queued = false;
    new MutationObserver(() => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
            queued = false;
            groupNew();
        });
    }).observe(document.body, { childList: true, subtree: true });
}
