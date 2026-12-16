// = Potato = Backpack.tf Classifieds — runs on backpack.tf /stats/ item pages.
//   1. Buttons to the item's page on other sites, for every item (not only Unusuals).
//   2. The item's collection and grade under its name.
//   3. An effect & quality picker that jumps to that variant's page.

import { addStyle, awaitDocumentReady } from "../../../shared/dom-utils.js";
import { itemFromBptfDataset } from "../../../shared/item.js";
import { collectionInfo } from "../../../shared/schema.js";
import { collectionBadge } from "../../../shared/ui.js";
import { renderSiteLinks, openSiteSettings } from "./site-links-panel.js";
import { renderPicker } from "./picker.js";
import css from "./style.css";

async function main() {
    await awaitDocumentReady();
    const element = document.querySelector(".stats-header-item > .item");
    if (!element) return;
    addStyle(css, "potato-bptf-classifieds");

    const item = itemFromBptfDataset(element.dataset, element.getAttribute("title") ?? "");
    const run = (name, fn) => {
        try {
            fn();
        } catch (err) {
            console.error(`[Potato Classifieds] ${name}:`, err);
        }
    };

    run("collection", () => {
        const badge = collectionBadge(collectionInfo(item));
        // Inside the title block, so it sits under the item name.
        if (badge) document.querySelector(".stats-header-title")?.append(badge);
    });
    run("site links", () => renderSiteLinks(item));
    run("picker", () => renderPicker(item, element.dataset));

    GM_registerMenuCommand("Choose site buttons", () => openSiteSettings(() => renderSiteLinks(item)));
}

main();
