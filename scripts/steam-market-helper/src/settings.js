// Settings (GM storage) and the ⚙ settings panel.
// The STN server URL and token fall back to secrets.local.json (gitignored), baked into the local
// build only; the public build has none, so for everyone else prices come from backpack.tf.

import { el } from "../../../shared/dom-utils.js";
import { parseMoney } from "./attributes.js";

const localSecrets = typeof __LOCAL_SECRETS__ !== "undefined" ? __LOCAL_SECRETS__ : {};

export const DEFAULTS = {
    keyPrice: 0, // in wallet currency; 0 = use the Steam market's lowest key price
    refPerKey: 0, // 0 = use pricedb.io's key price
    showKeys: true,
    showFees: false,
    showRef: false,
    showLinks: true,
    showKillstreak: true,
    showBptf: true,
    stnUrl: "", // your own STN Unusuals server (its Settings → Userscript shows the URL and token)
    stnToken: "",
    enablePriceDB: true,
    enableNavigator: true,
    hideDescriptions: false,
};

export function setting(key) {
    return GM_getValue(key, DEFAULTS[key]);
}

// The STN server to ask for backpack.tf prices: a saved value wins over secrets.local.json.
export function stnServer() {
    return {
        url: (setting("stnUrl") || localSecrets.STN_URL || "").trim(),
        token: (setting("stnToken") || localSecrets.STN_TOKEN || "").trim(),
    };
}

const CHECKBOXES = [
    ["showKeys", "Show ~keys above prices (ref under 1 key)"],
    ["showFees", "Also show what the seller gets after the 13% fee"],
    ["showRef", "Keys + ref instead of decimal keys"],
    ["showLinks", "Site buttons on each listing"],
    ["showKillstreak", "Killstreak sheen / killstreaker / Fabricator parts"],
    ["showBptf", "backpack.tf sell / buy (for unusuals, per effect)"],
    ["enablePriceDB", "PriceDB buttons (looks up the item's SKU)"],
    ["enableNavigator", "Quick navigator (quality, killstreak, wear…)"],
    ["hideDescriptions", "Hide the item's description text"],
];

export function openSettings({ autoKeyPrice, autoRefPerKey, currencySymbol }) {
    document.getElementById("potato-market-settings")?.remove();
    const keyInput = el("input", { type: "text", inputMode: "decimal", value: setting("keyPrice") || "", placeholder: autoKeyPrice ? `auto: ${autoKeyPrice}` : "auto" });
    const refInput = el("input", { type: "text", inputMode: "decimal", value: setting("refPerKey") || "", placeholder: autoRefPerKey ? `auto: ${autoRefPerKey}` : "auto" });
    const stnUrlInput = el("input", { type: "text", value: setting("stnUrl"), placeholder: localSecrets.STN_URL ? "from secrets.local.json" : "empty = backpack.tf directly" });
    const stnTokenInput = el("input", { type: "password", value: setting("stnToken"), placeholder: localSecrets.STN_TOKEN ? "from secrets.local.json" : "", autocomplete: "off" });
    const boxes = CHECKBOXES.map(([key, label]) => {
        const input = el("input", { type: "checkbox", checked: setting(key) });
        return { key, input, row: el("label", {}, input, " ", label) };
    });
    const panel = el("div", { id: "potato-market-settings" },
        el("div", { className: "potato-market-settings-title" }, "\u{1F954} Market Helper"),
        el("label", {}, `Key price (${currencySymbol ?? "wallet currency"}), empty = auto`), keyInput,
        el("label", {}, "Ref per key, empty = auto"), refInput,
        el("label", {}, "STN server URL (backpack.tf prices per effect)"), stnUrlInput,
        el("label", {}, "STN token (STN Settings → Userscript)"), stnTokenInput,
        el("hr"),
        ...boxes.map(b => b.row),
        el("div", { className: "potato-market-settings-buttons" },
            el("button", {
                type: "button",
                onclick: () => {
                    GM_setValue("keyPrice", parseMoney(keyInput.value));
                    GM_setValue("refPerKey", parseMoney(refInput.value));
                    GM_setValue("stnUrl", stnUrlInput.value.trim());
                    GM_setValue("stnToken", stnTokenInput.value.trim());
                    for (const { key, input } of boxes) GM_setValue(key, input.checked);
                    location.reload();
                },
            }, "Save & reload"),
            el("button", { type: "button", onclick: () => panel.remove() }, "Close"),
        ),
    );
    document.body.append(panel);
}
