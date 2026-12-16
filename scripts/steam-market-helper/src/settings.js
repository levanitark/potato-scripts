// Settings (GM storage) and the ⚙ settings panel.

import { el } from "../../../shared/dom-utils.js";
import { parseMoney } from "./attributes.js";

export const DEFAULTS = {
    keyPrice: 0, // in wallet currency; 0 = use the Steam market's lowest key price
    refPerKey: 0, // 0 = use pricedb.io's key price
    showKeys: true,
    showFees: false,
    showRef: false,
    showLinks: true,
    showKillstreak: true,
    enablePriceDB: true,
    enableNavigator: true,
    hideDescriptions: false,
};

export function setting(key) {
    return GM_getValue(key, DEFAULTS[key]);
}

const CHECKBOXES = [
    ["showKeys", "Show ~keys above prices (ref under 1 key)"],
    ["showFees", "Also show what the seller gets after the 13% fee"],
    ["showRef", "Keys + ref instead of decimal keys"],
    ["showLinks", "Site buttons on each listing"],
    ["showKillstreak", "Killstreak sheen / killstreaker / Fabricator parts"],
    ["enablePriceDB", "PriceDB buttons (looks up the item's SKU)"],
    ["enableNavigator", "Quick navigator (quality, killstreak, wear…)"],
    ["hideDescriptions", "Hide the item's description text"],
];

export function openSettings({ autoKeyPrice, autoRefPerKey, currencySymbol }) {
    document.getElementById("potato-market-settings")?.remove();
    const keyInput = el("input", { type: "text", inputMode: "decimal", value: setting("keyPrice") || "", placeholder: autoKeyPrice ? `auto: ${autoKeyPrice}` : "auto" });
    const refInput = el("input", { type: "text", inputMode: "decimal", value: setting("refPerKey") || "", placeholder: autoRefPerKey ? `auto: ${autoRefPerKey}` : "auto" });
    const boxes = CHECKBOXES.map(([key, label]) => {
        const input = el("input", { type: "checkbox", checked: setting(key) });
        return { key, input, row: el("label", {}, input, " ", label) };
    });
    const panel = el("div", { id: "potato-market-settings" },
        el("div", { className: "potato-market-settings-title" }, "\u{1F954} Market Helper"),
        el("label", {}, `Key price (${currencySymbol ?? "wallet currency"}), empty = auto`), keyInput,
        el("label", {}, "Ref per key, empty = auto"), refInput,
        el("hr"),
        ...boxes.map(b => b.row),
        el("div", { className: "potato-market-settings-buttons" },
            el("button", {
                type: "button",
                onclick: () => {
                    GM_setValue("keyPrice", parseMoney(keyInput.value));
                    GM_setValue("refPerKey", parseMoney(refInput.value));
                    for (const { key, input } of boxes) GM_setValue(key, input.checked);
                    location.reload();
                },
            }, "Save & reload"),
            el("button", { type: "button", onclick: () => panel.remove() }, "Close"),
        ),
    );
    document.body.append(panel);
}
