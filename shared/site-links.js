// Links to an item's page on the TF2 trading sites, built from the shared item model.
// Each builder returns a URL, or null when that site has no page for this kind of item.

import { toSku, bptfName, marketName, bptfQualityPath, bptfStatsName, isUnusual } from "./item.js";

const enc = encodeURIComponent;

// "Tyrant's Helm (Field-Tested)" → "tyrants-helm-field-tested"
export function slugify(text) {
    return String(text)
        .toLowerCase()
        .replace(/[★'’!(|):.,]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
}

function today() {
    return new Date().toISOString().slice(0, 10);
}

export const SITES = {
    marketplace: {
        name: "Marketplace.tf",
        icon: "https://marketplace.tf/favicon.ico",
        url: item => {
            const sku = toSku(item);
            return sku ? `https://marketplace.tf/items/tf2/${sku}` : null;
        },
    },
    stn: {
        name: "STN.tf",
        icon: "https://stntrading.eu/assets/img/logos/icon.svg",
        url: item => {
            const prefix = item.craftable ? "" : "Non-Craftable ";
            const name = isUnusual(item) && item.effectName
                ? `${prefix}Unusual ${item.effectName} ${item.baseName}`
                : prefix + marketName(item);
            return `https://stntrading.eu/item/tf2/${name.split(" ").map(enc).join("+")}`;
        },
    },
    mannco: {
        name: "Mannco.store",
        icon: "https://mannco.store/favicon.ico",
        url: item => {
            // Mannco writes Unusuals as "<effect> Unusual <name>" and has no Strange Unusual pages.
            const slug = isUnusual(item) && item.effectName
                ? slugify(`${item.effectName} Unusual ${item.baseName}`)
                : (item.craftable ? "" : "uncraftable-") + slugify(marketName(item));
            return `https://mannco.store/item/440-${slug}`;
        },
    },
    gladiator: {
        name: "Gladiator.tf",
        icon: "https://gladiator.tf/favicon.ico",
        url: item => `https://gladiator.tf/sales?item=${enc(bptfName(item))}`,
    },
    snapshots: {
        name: "Next snapshots",
        icon: "https://next.backpack.tf/favicon.ico",
        url: item => `https://next.backpack.tf/classifieds/snapshots/${enc(bptfName(item))}`,
    },
    archivist: {
        name: "Archivist.tf",
        icon: "https://archivist.tf/favicon.ico",
        url: item => `https://archivist.tf/history?item=${enc(bptfName(item))}&at=${today()}`,
    },
    bptf: {
        name: "Backpack.tf",
        icon: "https://backpack.tf/favicon.ico",
        url: item => {
            if (!item.baseName) return null;
            const path = [
                enc(bptfQualityPath(item)),
                enc(bptfStatsName(item)),
                "Tradable",
                item.craftable ? "Craftable" : "Non-Craftable",
            ];
            if (item.effectId) path.push(item.effectId);
            return `https://backpack.tf/stats/${path.join("/")}`;
        },
    },
    bptfClassifieds: {
        name: "Backpack.tf classifieds",
        icon: "https://backpack.tf/favicon.ico",
        url: item => {
            const params = new URLSearchParams({ item: item.baseName, quality: String(item.quality) });
            if (item.effectId) params.set("particle", item.effectId);
            if (!item.craftable) params.set("craftable", "-1");
            if (item.killstreak) params.set("killstreak_tier", item.killstreak);
            if (item.australium) params.set("australium", "1");
            if (item.elevated) params.set("elevated", "11");
            if (item.wear) params.set("wear_tier", item.wear);
            return `https://backpack.tf/classifieds?${params}`;
        },
    },
    scm: {
        name: "Steam Market",
        icon: "https://steamcommunity.com/favicon.ico",
        url: item => (item.craftable ? `https://steamcommunity.com/market/listings/440/${enc(marketName(item))}` : null),
    },
    pricedb: {
        name: "PriceDB",
        icon: "https://pricedb.io/favicon.ico",
        url: item => {
            const sku = toSku(item);
            return sku ? `https://pricedb.io/item/${enc(sku)}` : null;
        },
    },
};

// [{ key, name, icon, url }] for the given site keys, skipping sites without a page.
export function siteLinks(item, keys) {
    return keys
        .map(key => ({ key, ...SITES[key], url: SITES[key].url(item) }))
        .filter(link => link.url);
}
