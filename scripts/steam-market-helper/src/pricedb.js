// PriceDB buttons for the listed item: the item itself, its "naked" version (no festivizer or
// killstreak), its War Paint, and the stats page of an applied killstreak kit.
// Logic ported from scm-helper by matthew44123 (MIT): https://github.com/matthew44123/scm-helper

const MODIFIERS = new Set(["festive", "kt-1", "kt-2", "kt-3"]);
const KIT_DEFINDEXES = ["6523", "6526", "6527", "9258"];
const TOOL_DEFINDEXES = ["6522", "6523", "6526", "6527", "20002", "20003"];

// War Paint defindex for a paintkit, by the ranges TF2 uses.
export function warPaintDefindex(paintkit) {
    if ((paintkit >= 102 && paintkit <= 163) || (paintkit >= 301 && paintkit <= 310) || (paintkit >= 390 && paintkit <= 391)) return `16${paintkit}`;
    if ((paintkit >= 200 && paintkit <= 297) || (paintkit >= 400 && paintkit <= 432)) return `17${paintkit}`;
    return null;
}

// [{ label, url, title }] for a SKU from autobot.tf.
export function priceDbButtons(sku) {
    const parts = sku.split(";");
    const defindex = parts[0];
    // The market only lists kits as non-craftable.
    if (KIT_DEFINDEXES.includes(defindex) && !parts.includes("uncraftable")) parts.splice(2, 0, "uncraftable");
    const buttons = [{ label: "PriceDB", url: `https://pricedb.io/item/${parts.join(";")}`, title: "This item on pricedb.io" }];

    if (parts.some(p => MODIFIERS.has(p)) && !TOOL_DEFINDEXES.includes(defindex)) {
        buttons.push({ label: "Naked", url: `https://pricedb.io/item/${parts.filter(p => !MODIFIERS.has(p)).join(";")}`, title: "Without festivizer and killstreak" });
    }

    const paintkit = sku.match(/;pk(\d+)/);
    const warPaint = paintkit && warPaintDefindex(Number(paintkit[1]));
    if (warPaint && warPaint !== defindex) {
        const wpParts = [warPaint, ...parts.slice(1)].filter(p => !MODIFIERS.has(p));
        buttons.push({ label: "War Paint", url: `https://pricedb.io/item/${wpParts.join(";")}`, title: "The War Paint on pricedb.io" });
    }

    if (!["6522", "6523", "6526"].includes(defindex)) {
        const target = parts.find(p => p.startsWith("td-"))?.slice(3) ?? defindex;
        if (parts.includes("kt-2") || defindex === "20002") {
            buttons.push({ label: "Kit stats", url: `https://backpack.tf/stats/Unique/Specialized%20Killstreak%20Kit/Tradable/Non-Craftable/2-${target}`, title: "Specialized Killstreak Kit on backpack.tf" });
        } else if (parts.includes("kt-3") || defindex === "20003") {
            buttons.push({ label: "Kit stats", url: `https://backpack.tf/stats/Unique/Professional%20Killstreak%20Kit/Tradable/Non-Craftable/3-${target}`, title: "Professional Killstreak Kit on backpack.tf" });
        }
    }
    return buttons;
}
