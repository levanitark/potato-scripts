// STN bot pages (stntrading.eu/buy/...): adds backpack.tf and Marketplace.tf links to each item's
// tooltip, and an option to show the tooltip buttons on top.
// Based on STN+ by eeek (MIT): https://github.com/yaboieeek/.tf-plus

import { addStyle, waitFor } from "../../../shared/dom-utils.js";
import { parseFullName, parseSku } from "../../../shared/item.js";
import { SITES } from "../../../shared/site-links.js";
import { skusFromNames, clearSkuCache } from "../../../shared/autobot.js";

const TOOLTIP_TOP_KEY = "tooltip_buttons_on_top";
const TOOLTIP_TOP_CSS = `
.inventoryItem-Tooltip { display: flex; flex-direction: column; }
.inventoryItem-Tooltip .btn-group { order: -1; }
`;

async function waitForInventory() {
    for (let i = 0; i < 100; i++) {
        const loader = document.querySelector(".tf2InventoryBox h1");
        if (document.querySelector(".inventoryItem") && !loader?.textContent.includes("Loading")) return;
        await waitFor(0.3);
    }
}

function applyTooltipPosition() {
    document.getElementById("potato-stn-tooltip-top")?.remove();
    if (GM_getValue(TOOLTIP_TOP_KEY, false)) addStyle(TOOLTIP_TOP_CSS, "potato-stn-tooltip-top");
}

function addLinksToTooltip(element, item) {
    const image = element.querySelector(".itemImg");
    const html = image?.dataset.bsOriginalTitle ?? image?.getAttribute("data-bs-title") ?? image?.getAttribute("title");
    if (!html || html.includes("potato-stn-tip")) return;
    const template = document.createElement("template");
    template.innerHTML = html;
    const group = template.content.querySelector(".btn-group") ?? template.content;
    for (const key of ["bptf", "marketplace"]) {
        const url = SITES[key].url(item);
        if (!url) continue;
        const link = document.createElement("a");
        link.className = "btn btn-sm btn-secondary potato-stn-tip";
        link.href = url;
        link.target = "_blank";
        link.textContent = key === "bptf" ? "Backpack" : "Marketplace";
        group.append(link);
    }
    if (image.dataset.bsOriginalTitle !== undefined) image.dataset.bsOriginalTitle = template.innerHTML;
    else image.setAttribute("data-bs-title", template.innerHTML);
}

export async function initBotPage() {
    applyTooltipPosition();
    GM_registerMenuCommand("Switch tooltip buttons position", () => {
        GM_setValue(TOOLTIP_TOP_KEY, !GM_getValue(TOOLTIP_TOP_KEY, false));
        applyTooltipPosition();
    });
    GM_registerMenuCommand("Clear cached item lookups", () => {
        clearSkuCache();
        location.reload();
    });

    await waitForInventory();
    const elements = [...document.querySelectorAll(".inventoryItem")];
    const names = elements.map(e => e.getAttribute("itemname")).filter(Boolean);
    let skus = {};
    try {
        skus = await skusFromNames(names);
    } catch (err) {
        console.warn("[Potato STN] SKU lookup failed, links use names only:", err);
    }
    for (const element of elements) {
        const name = element.getAttribute("itemname");
        if (!name) continue;
        const parsed = parseFullName(name);
        const item = skus[name] ? { ...parseSku(skus[name]), baseName: parsed.baseName, properName: parsed.properName } : parsed;
        addLinksToTooltip(element, item);
    }
}
