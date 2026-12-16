// ==UserScript==
// @name         = Potato = Steam Compact Trade/History
// @namespace    https://github.com/levanitark/potato-scripts
// @version      1.1.0
// @description  Collapses identical items on Steam trade history, inventory history and trade offers (incoming, sent and their history) into one entry with a count (57 × Refined Metal).
// @author       Potato
// @homepageURL  https://github.com/levanitark/potato-scripts#steam-compact-history
// @supportURL   https://github.com/levanitark/potato-scripts/issues
// @icon         data:image/png;base64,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
// @updateURL    https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/steam-compact-history.meta.js
// @downloadURL  https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/steam-compact-history.user.js
// @license      MIT
// @match        https://steamcommunity.com/id/*/tradehistory*
// @match        https://steamcommunity.com/profiles/*/tradehistory*
// @match        https://steamcommunity.com/id/*/inventoryhistory*
// @match        https://steamcommunity.com/profiles/*/inventoryhistory*
// @match        https://steamcommunity.com/id/*/tradeoffers*
// @match        https://steamcommunity.com/profiles/*/tradeoffers*
// @grant        none
// @run-at       document-end
// @noframes
// ==/UserScript==

// Trade history grouping from One-Click Offer, Copyright (c) 2026 Zubenko Maxim (MIT), https://github.com/BrBriz/One-Click-Offer
// Full license texts: https://github.com/levanitark/potato-scripts/blob/main/THIRD_PARTY_NOTICES.md

(() => {
  // shared/dom-utils.js
  function awaitDocumentReady() {
    return new Promise((res) => {
      if (document.readyState !== "loading") res();
      else document.addEventListener("DOMContentLoaded", res, { once: true });
    });
  }
  function addStyle(css, id) {
    if (id && document.getElementById(id)) return;
    const style = document.createElement("style");
    if (id) style.id = id;
    style.textContent = css;
    (document.head ?? document.documentElement).append(style);
  }

  // scripts/steam-compact-history/src/trade-history.js
  var DONE_ATTR = "data-oco-grouped";
  function isTradeHistoryPage(pathname) {
    return /^\/(id|profiles)\/[^/]+\/(tradehistory|inventoryhistory)/.test(pathname);
  }
  function groupByKey(items, keyOf) {
    const groups = /* @__PURE__ */ new Map();
    for (const item of items) {
      const key = keyOf(item);
      if (!groups.has(key)) groups.set(key, { key, items: [] });
      groups.get(key).items.push(item);
    }
    return [...groups.values()];
  }
  function parseHoverCalls(scriptText) {
    const assets = /* @__PURE__ */ new Map();
    const re = /HistoryPageCreateItemHover\(\s*'([^']+)',\s*(\d+),\s*'(\d+)',\s*'(\d+)'/g;
    for (const [, elementId, appid, contextid, assetid] of scriptText.matchAll(re)) {
      assets.set(elementId, { appid, contextid, assetid });
    }
    return assets;
  }
  function itemKey(element, assets, inventory) {
    if (element.dataset.classid) {
      return `${element.dataset.appid}_${element.dataset.classid}_${element.dataset.instanceid}`;
    }
    const asset = assets.get(element.id);
    const data = asset && inventory?.[asset.appid]?.[asset.contextid]?.[asset.assetid];
    if (data) return `${asset.appid}_${data.classid}_${data.instanceid}`;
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
    const groups = groupByKey(items, (element) => itemKey(element, assets, inventory));
    if (groups.length === items.length) return;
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
  async function groupTradeHistory() {
    await awaitDocumentReady();
    const scriptText = [...document.scripts].map((s) => s.textContent).join("\n");
    const assets = parseHoverCalls(scriptText);
    let inventory;
    try {
      inventory = g_rgHistoryInventory;
    } catch {
      inventory = void 0;
    }
    const groupNew = () => {
      for (const group of document.querySelectorAll(`.tradehistory_items_group:not([${DONE_ATTR}])`)) {
        group.setAttribute(DONE_ATTR, "");
        groupItemsIn(group, assets, inventory);
      }
    };
    groupNew();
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

  // scripts/steam-compact-history/src/trade-offers.js
  var DONE_ATTR2 = "data-potato-grouped";
  var CSS = `
.trade_item .potato-offer-count {
    position: absolute;
    top: 4px;
    left: 4px;
    padding: 1px 4px;
    border-radius: 4px;
    background: #209de6;
    color: #fff;
    font-size: 14px;
    line-height: 1.2;
    font-weight: bold;
    pointer-events: none;
}
`;
  function isTradeOffersPage(pathname) {
    return /^\/(id|profiles)\/[^/]+\/tradeoffers(\/sent)?\/?$/.test(pathname);
  }
  function offerItemKey(element) {
    const classinfo = element.getAttribute("data-economy-item");
    if (!classinfo) return null;
    return `${classinfo}${element.classList.contains("missing") ? "|missing" : ""}`;
  }
  function groupOfferList(list) {
    const items = [...list.querySelectorAll(":scope > .trade_item")];
    if (items.length < 2) return 0;
    let unknown = 0;
    const groups = groupByKey(items, (element) => offerItemKey(element) ?? `unknown-${unknown++}`);
    if (groups.length === items.length) return 0;
    for (const { items: same } of groups) {
      if (same.length < 2) continue;
      const [first, ...copies] = same;
      const badge = document.createElement("span");
      badge.className = "potato-offer-count";
      badge.textContent = String(same.length);
      badge.title = `${same.length} of this item`;
      first.append(badge);
      copies.forEach((copy) => copy.remove());
    }
    return items.length - groups.length;
  }
  async function groupTradeOffers() {
    await awaitDocumentReady();
    addStyle(CSS, "potato-offer-count");
    for (const list of document.querySelectorAll(`.tradeoffer_item_list:not([${DONE_ATTR2}])`)) {
      list.setAttribute(DONE_ATTR2, "");
      groupOfferList(list);
    }
  }

  // scripts/steam-compact-history/src/main.js
  if (isTradeHistoryPage(location.pathname)) {
    groupTradeHistory().catch((err) => console.error("[Potato Compact History]", err));
  } else if (isTradeOffersPage(location.pathname)) {
    groupTradeOffers().catch((err) => console.error("[Potato Compact History]", err));
  }
})();
