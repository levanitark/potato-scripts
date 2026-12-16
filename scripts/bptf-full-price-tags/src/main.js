// backpack.tf rounds a listing's price into one number on the item image ("77.08 keys" for
// "77 keys, 5 ref"; "2200 keys" for "2200 keys, 0.11 ref"). This puts the real price there,
// one currency per row. The site's own text is only hidden, so turning it off restores it.

import { parsePrice, priceParts } from "../../../shared/currency.js";
import { addStyle, onDomChange } from "../../../shared/dom-utils.js";
import css from "./style.css";

const ENABLED_KEY = "enabled";
const ROOT_CLASS = "potato-full-prices";
const DONE_ATTR = "data-potato-full-price";

export function fullPriceRows(listingPrice) {
    const price = parsePrice(listingPrice);
    return price ? priceParts(price) : null;
}

function decorate(item) {
    item.setAttribute(DONE_ATTR, "");
    const tag = item.querySelector(".tag.bottom-right");
    const rows = fullPriceRows(item.dataset.listing_price);
    if (!tag || !rows) return;
    const box = document.createElement("span");
    box.className = "potato-full-price";
    for (const text of rows) {
        const row = document.createElement("span");
        row.textContent = text;
        box.append(row);
    }
    tag.classList.add("potato-full-price-tag");
    tag.title = item.dataset.listing_price;
    tag.append(box);
}

function decorateAll() {
    for (const item of document.querySelectorAll(`.item[data-listing_price]:not([${DONE_ATTR}])`)) decorate(item);
}

function setEnabled(enabled) {
    document.documentElement.classList.toggle(ROOT_CLASS, enabled);
}

addStyle(css, "potato-full-price-tags");
let enabled = GM_getValue(ENABLED_KEY, true);
setEnabled(enabled);
onDomChange(decorateAll);
GM_registerMenuCommand("Toggle full price tags", () => {
    enabled = !enabled;
    GM_setValue(ENABLED_KEY, enabled);
    setEnabled(enabled);
});
