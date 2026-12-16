// One item model for every site: built from a backpack.tf element's dataset, a full item name
// ("Strange Professional Killstreak Australium Rocket Launcher") or a SKU ("205;11;australium;kt-3").
//
// item = {
//   defindex, quality, elevated (true when Strange is an extra quality, e.g. Strange Unusual),
//   effectId, effectName, baseName ("Team Captain"), properName ("The Team Captain" when the
//   item's proper name has "The"), craftable, australium, festivized, killstreak (0-3),
//   wear (1-5), paintkit, paintkitName
// }

import { EFFECTS, effectId as effectIdByName, effectName as effectNameById, EFFECT_NAMES_LONGEST_FIRST, qualityId, qualityName, paintkitId, paintkitName } from "./schema.js";

export const WEARS = ["Factory New", "Minimal Wear", "Field-Tested", "Well-Worn", "Battle Scarred"];
export const KILLSTREAKS = ["", "Killstreak", "Specialized Killstreak", "Professional Killstreak"];
// Quality names that appear as a prefix in full item names.
const NAME_QUALITIES = ["Strange", "Vintage", "Genuine", "Haunted", "Collector's", "Self-Made", "Community", "Valve", "Normal", "Unusual", "Decorated Weapon"];

export const UNIQUE = 6;
export const UNUSUAL = 5;
export const STRANGE = 11;
export const DECORATED = 15;

const WEAPON_EFFECTS = new Set(EFFECTS.filter(e => e.type === "weapon").map(e => e.name));

export function emptyItem() {
    return {
        defindex: null, quality: UNIQUE, elevated: false, effectId: null, effectName: null,
        baseName: "", properName: "", craftable: true, australium: false, festivized: false,
        killstreak: 0, wear: null, paintkit: null, paintkitName: null,
        target: null, output: null, outputQuality: null, // kits and fabricators: td-, od-, oq-
    };
}

function stripPrefix(text, prefix) {
    return text.toLowerCase().startsWith(prefix.toLowerCase() + " ") ? text.slice(prefix.length + 1) : null;
}

// Parses a full item name as backpack.tf, STN or the Steam market write it.
export function parseFullName(fullName) {
    const item = emptyItem();
    let rest = String(fullName).replace(/\s+/g, " ").trim().replace(/^★\s*/, "");
    let next;

    if ((next = stripPrefix(rest, "Non-Craftable")) ?? (next = stripPrefix(rest, "Uncraftable"))) {
        item.craftable = false;
        rest = next;
    }

    const wear = rest.match(/\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle Scarred)\)$/);
    if (wear) {
        item.wear = WEARS.indexOf(wear[1]) + 1;
        rest = rest.slice(0, wear.index);
    }

    // "Strange" followed by another quality or an effect is the elevated quality.
    let strange = false;
    if ((next = stripPrefix(rest, "Strange"))) {
        strange = true;
        rest = next;
    }

    let quality = null;
    for (const name of NAME_QUALITIES) {
        if (name === "Strange") continue;
        if ((next = stripPrefix(rest, name))) {
            quality = qualityId(name);
            rest = next;
            break;
        }
    }

    // Unusuals: backpack.tf writes the effect in place of "Unusual", STN/Steam write both.
    if (quality === null || quality === UNUSUAL) {
        for (const effect of EFFECT_NAMES_LONGEST_FIRST) {
            if ((next = stripPrefix(rest, effect))) {
                // Weapon effects ("Hot", "Cool") also start item names ("Hot Dogger"): without an
                // explicit "Unusual" they are only taken when nothing else matches.
                if (quality !== UNUSUAL && WEAPON_EFFECTS.has(effect)) continue;
                item.effectName = effect;
                item.effectId = effectIdByName(effect);
                quality = UNUSUAL;
                rest = next;
                break;
            }
        }
    }

    if ((next = stripPrefix(rest, "Festivized"))) {
        item.festivized = true;
        rest = next;
    }
    for (let tier = 3; tier >= 1; tier--) {
        if ((next = stripPrefix(rest, KILLSTREAKS[tier]))) {
            item.killstreak = tier;
            rest = next;
            break;
        }
    }
    if ((next = stripPrefix(rest, "Australium")) && !/^gold\b/i.test(next)) {
        item.australium = true;
        rest = next;
    }

    if (quality === null) quality = strange ? STRANGE : item.wear ? DECORATED : UNIQUE;
    else if (strange) item.elevated = true;
    item.quality = quality;

    item.properName = rest;
    item.baseName = rest.replace(/^The /, "");

    if (item.wear) {
        // Skins: "Red Rock Roscoe Pistol" → paintkit "Red Rock Roscoe".
        const words = item.baseName.split(" ");
        for (let i = words.length - 1; i > 0; i--) {
            const id = paintkitId(words.slice(0, i).join(" "));
            if (id !== null) {
                item.paintkit = id;
                item.paintkitName = words.slice(0, i).join(" ");
                break;
            }
        }
    }
    return item;
}

// backpack.tf `.item` element dataset (stats pages, listings, inventories).
// `title` is the element's title attribute, which has the proper name ("The Team Captain").
export function itemFromBptfDataset(ds, title = "") {
    const parsed = parseFullName(title || ds.name || "");
    const item = { ...parsed };
    item.defindex = ds.defindex ? Number(ds.defindex) : null;
    item.quality = ds.quality ? Number(ds.quality) : parsed.quality;
    item.elevated = ds.quality_elevated === "11" || (parsed.elevated && item.quality !== STRANGE);
    if (ds.effect_id) {
        item.effectId = Number(ds.effect_id);
        item.effectName = ds.effect_name || effectNameById(ds.effect_id);
    }
    item.craftable = ds.craftable !== "0";
    if (ds.australium === "1") item.australium = true;
    if (ds.ks_tier) item.killstreak = Number(ds.ks_tier);
    // Skin pages give names here ("Red Rock Roscoe", "Factory New"); other pages may give ids.
    if (ds.paint_kit) item.paintkit = /^\d+$/.test(ds.paint_kit) ? Number(ds.paint_kit) : paintkitId(ds.paint_kit) ?? item.paintkit;
    if (ds.wear_tier) item.wear = /^\d+$/.test(ds.wear_tier) ? Number(ds.wear_tier) : (WEARS.indexOf(ds.wear_tier) + 1 || item.wear);
    if (item.paintkit != null && !item.paintkitName) item.paintkitName = paintkitName(item.paintkit);
    // ds.name has no "The" and no effect; it is the safest base name when there is no title.
    const base = ds.base_name || ds.name;
    if (base && !title) {
        item.baseName = base;
        item.properName = base;
    }
    return item;
}

// SKU as used by marketplace.tf, autobot.tf and pricedb.io: "378;5;u13;strange;kt-3".
export function toSku(item) {
    if (item.defindex == null) return null;
    const parts = [item.defindex, item.quality];
    if (item.effectId) parts.push(`u${item.effectId}`);
    if (item.australium) parts.push("australium");
    if (!item.craftable) parts.push("uncraftable");
    if (item.wear) parts.push(`w${item.wear}`);
    if (item.paintkit != null) parts.push(`pk${item.paintkit}`);
    if (item.elevated) parts.push("strange");
    if (item.killstreak) parts.push(`kt-${item.killstreak}`);
    if (item.target) parts.push(`td-${item.target}`);
    if (item.festivized) parts.push("festive");
    if (item.output) parts.push(`od-${item.output}`);
    if (item.outputQuality) parts.push(`oq-${item.outputQuality}`);
    return parts.join(";");
}

export function parseSku(sku) {
    const item = emptyItem();
    const [defindex, quality, ...attrs] = String(sku).split(";");
    item.defindex = defindex === "null" || defindex === "" ? null : Number(defindex);
    item.quality = Number(quality);
    for (const attr of attrs) {
        if (/^u\d+$/.test(attr)) {
            item.effectId = Number(attr.slice(1));
            item.effectName = effectNameById(item.effectId);
        } else if (attr === "australium") item.australium = true;
        else if (attr === "uncraftable") item.craftable = false;
        else if (/^w\d$/.test(attr)) item.wear = Number(attr.slice(1));
        else if (/^pk\d+$/.test(attr)) {
            item.paintkit = Number(attr.slice(2));
            item.paintkitName = paintkitName(item.paintkit);
        } else if (attr === "strange") item.elevated = true;
        else if (/^kt-\d$/.test(attr)) item.killstreak = Number(attr.slice(3));
        else if (attr === "festive") item.festivized = true;
        else if (/^td-\d+$/.test(attr)) item.target = Number(attr.slice(3));
        else if (/^od-\d+$/.test(attr)) item.output = Number(attr.slice(3));
        else if (/^oq-\d+$/.test(attr)) item.outputQuality = Number(attr.slice(3));
    }
    return item;
}

export function isUnusual(item) {
    return item.quality === UNUSUAL || !!item.effectId;
}

// Name parts between quality and base name: "Festivized Professional Killstreak Australium".
function modifiers(item) {
    return [
        item.festivized ? "Festivized" : "",
        KILLSTREAKS[item.killstreak] ?? "",
        item.australium ? "Australium" : "",
    ].filter(Boolean);
}

function wearSuffix(item) {
    return item.wear ? ` (${WEARS[item.wear - 1]})` : "";
}

// backpack.tf style: "Non-Craftable Strange Burning Flames Team Captain", "Strange Rocket Launcher".
export function bptfName(item, { proper = false } = {}) {
    const parts = [];
    if (!item.craftable) parts.push("Non-Craftable");
    if (item.elevated) parts.push("Strange");
    if (isUnusual(item)) {
        if (item.effectName) parts.push(item.effectName);
        else parts.push("Unusual");
    } else if (item.quality !== UNIQUE && item.quality !== DECORATED) {
        parts.push(qualityName(item.quality));
    }
    parts.push(...modifiers(item));
    const base = proper && parts.length === 0 ? item.properName || item.baseName : item.baseName;
    parts.push(base);
    return parts.join(" ") + wearSuffix(item);
}

// Steam market style (also STN and Mannco): "Unusual Team Captain", "The Team Captain",
// "Strange Professional Killstreak Rocket Launcher".
export function marketName(item) {
    const parts = [];
    if (item.elevated) parts.push("Strange");
    if (isUnusual(item)) parts.push("Unusual");
    else if (item.quality !== UNIQUE && item.quality !== DECORATED) parts.push(qualityName(item.quality));
    parts.push(...modifiers(item));
    parts.push(parts.length === 0 ? item.properName || item.baseName : item.baseName);
    return parts.join(" ") + wearSuffix(item);
}

// Quality as backpack.tf writes it in /stats/ URLs: "Unique", "Strange Unusual".
// Skins: "Decorated Weapon" unless Strange or Strange Unusual.
export function bptfQualityPath(item) {
    if (item.wear && item.quality !== STRANGE && !(item.elevated && isUnusual(item))) return qualityName(DECORATED);
    const name = qualityName(item.quality) ?? "Unique";
    return item.elevated && item.quality !== STRANGE ? `Strange ${name}` : name;
}

// The name part of a backpack.tf /stats/ URL: base name with killstreak/australium/festivized.
// Skins are written "Red Rock Roscoe | Pistol (Factory New)".
export function bptfStatsName(item) {
    let base = item.baseName;
    if (item.wear && item.paintkitName && base.startsWith(item.paintkitName + " ")) {
        base = `${item.paintkitName} | ${base.slice(item.paintkitName.length + 1)}`;
    }
    return [...modifiers(item), base].join(" ") + wearSuffix(item);
}
