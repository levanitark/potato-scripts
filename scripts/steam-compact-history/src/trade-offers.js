// Trade offers pages (/tradeoffers/, /tradeoffers/sent/, and both with ?history=1) show every
// item of an offer as its own tile, so 50 refined fill several rows. This keeps one tile per
// identical item with a count badge on it.
//
// Identical = same data-economy-item ("classinfo/440/<classid>/<instanceid>"), so items that
// share a name but differ (effects, paints, parts) stay separate. Tiles stay in their order.
// Trade Offer Enhancer does the same on these pages; whichever runs second finds nothing to group.

import { awaitDocumentReady, addStyle } from "../../../shared/dom-utils.js";
import { groupByKey } from "./trade-history.js";

const DONE_ATTR = "data-potato-grouped";

const CSS = `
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

export function isTradeOffersPage(pathname) {
    return /^\/(id|profiles)\/[^/]+\/tradeoffers(\/sent)?\/?$/.test(pathname);
}

export function offerItemKey(element) {
    const classinfo = element.getAttribute("data-economy-item");
    if (!classinfo) return null;
    // A "missing" tile (item no longer exists) is kept apart from present ones.
    return `${classinfo}${element.classList.contains("missing") ? "|missing" : ""}`;
}

export function groupOfferList(list) {
    const items = [...list.querySelectorAll(":scope > .trade_item")];
    if (items.length < 2) return 0;
    let unknown = 0;
    const groups = groupByKey(items, element => offerItemKey(element) ?? `unknown-${unknown++}`);
    if (groups.length === items.length) return 0;
    for (const { items: same } of groups) {
        if (same.length < 2) continue;
        const [first, ...copies] = same;
        const badge = document.createElement("span");
        badge.className = "potato-offer-count";
        badge.textContent = String(same.length);
        badge.title = `${same.length} of this item`;
        first.append(badge);
        copies.forEach(copy => copy.remove());
    }
    return items.length - groups.length;
}

export async function groupTradeOffers() {
    await awaitDocumentReady();
    addStyle(CSS, "potato-offer-count");
    for (const list of document.querySelectorAll(`.tradeoffer_item_list:not([${DONE_ATTR}])`)) {
        list.setAttribute(DONE_ATTR, "");
        groupOfferList(list);
    }
}
