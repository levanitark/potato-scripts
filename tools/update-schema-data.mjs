// Regenerates data/schema-data.json: TF2 collections, grades, unusual effects and qualities.
// The scripts bundle this file, so they make no schema requests at runtime.
// Run after a TF2 update that adds items, collections or effects:  npm run update-data
//
// Sources: schema.autobot.tf (items_game and the web API schema, mirrored) and the English
// localization from SteamDatabase/GameTracking-TF2 for collection names.

import { writeFileSync } from "fs";

const AUTOBOT = "https://schema.autobot.tf";
const TF_ENGLISH = "https://raw.githubusercontent.com/SteamDatabase/GameTracking-TF2/master/tf/resource/tf_english.txt";

// items_game rarity → grade. The numbers are items_game's own rarity values.
const GRADES = {
    common: { id: 1, name: "Civilian", color: "#b0c3d9" },
    uncommon: { id: 2, name: "Freelance", color: "#5e98d9" },
    rare: { id: 3, name: "Mercenary", color: "#4b69ff" },
    mythical: { id: 4, name: "Commando", color: "#8847ff" },
    legendary: { id: 5, name: "Assassin", color: "#d32ce6" },
    ancient: { id: 6, name: "Elite", color: "#eb4b4b" },
};

async function json(path) {
    const res = await fetch(AUTOBOT + path);
    if (!res.ok) throw new Error(`${res.status} for ${path}`);
    const body = await res.json();
    return body.value ?? body;
}

async function localization() {
    const res = await fetch(TF_ENGLISH);
    if (!res.ok) throw new Error(`${res.status} for tf_english.txt`);
    const buf = Buffer.from(await res.arrayBuffer());
    const text = buf[0] === 0xff && buf[1] === 0xfe ? buf.toString("utf16le") : buf.toString("utf8");
    const tokens = new Map();
    for (const [, key, value] of text.matchAll(/^\s*"([^"]+)"\s+"([^"]*)"/gm)) tokens.set(key.toLowerCase(), value);
    return key => tokens.get(String(key).replace(/^#/, "").toLowerCase());
}

console.log("Fetching schema data...");
const [collections, gameItems, paintkits, particles, gameParticles, qualities, qualityNames, gradesV2, localize] =
    await Promise.all([
        json("/raw/items_game/item_collections"),
        json("/raw/items_game/items"),
        json("/raw/schema/paintkits"),
        json("/raw/schema/attribute_controlled_attached_particles"),
        json("/raw/items_game/attribute_controlled_attached_particles"),
        json("/raw/schema/qualities"),
        json("/raw/schema/qualityNames"),
        fetch(AUTOBOT + "/getItemGrade/v2").then(r => r.json()),
        localization(),
    ]);

const defindexByName = new Map(Object.entries(gameItems).map(([defindex, item]) => [item.name, defindex]));

const out = {
    generatedAt: new Date().toISOString().slice(0, 10),
    grades: Object.fromEntries(Object.values(GRADES).map(g => [g.id, { name: g.name, color: g.color }])),
    collections: [],
    items: {}, // defindex → [collection index, grade id]
    paintkits: {}, // paintkit id → [name, collection index | -1, grade id | 0]
    effects: {}, // effect id → [name, "c" cosmetic | "w" weapon | "t" taunt]
    qualities: {}, // quality id → name
};

for (const [key, collection] of Object.entries(collections)) {
    if (collection.is_reference_collection === "1") continue; // "master" collections of collections
    const name = localize(collection.name) ?? key.replace(/_/g, " ");
    const index = out.collections.push(name) - 1;
    for (const [rarity, entries] of Object.entries(collection.items ?? {})) {
        const grade = GRADES[rarity];
        if (!grade || typeof entries !== "object") continue;
        for (const itemName of Object.keys(entries)) {
            const defindex = defindexByName.get(itemName);
            if (!defindex) {
                console.warn(`  ${name}: no defindex for ${itemName}`);
                continue;
            }
            out.items[defindex] = [index, grade.id];
            const paintkit = gameItems[defindex]?.static_attrs?.paintkit_proto_def_index;
            if (paintkit !== undefined) out.paintkits[paintkit] = [paintkits[paintkit] ?? `Paintkit ${paintkit}`, index, grade.id];
        }
    }
}

// Grades for items outside any collection, where the schema has one.
const gradeIdByName = Object.fromEntries(Object.values(GRADES).map(g => [`${g.name} Grade`, g.id]));
for (const [defindex, gradeName] of Object.entries(gradesV2.items ?? {})) {
    if (!out.items[defindex] && gradeIdByName[gradeName]) out.items[defindex] = [-1, gradeIdByName[gradeName]];
}

for (const [id, name] of Object.entries(paintkits)) {
    if (!out.paintkits[id]) out.paintkits[id] = [name, -1, 0];
}

const particleName = new Map(particles.map(p => [String(p.id), p.name]));
const effectGroups = { cosmetic_unusual_effects: "c", weapon_unusual_effects: "w", taunt_unusual_effects: "t" };
for (const [group, type] of Object.entries(effectGroups)) {
    for (const id of Object.keys(gameParticles[group] ?? {})) {
        const name = particleName.get(id);
        if (!name || /^(Attrib_Particle|Particle \d)/.test(name)) continue;
        out.effects[id] = [name, type];
    }
}

for (const [key, id] of Object.entries(qualities)) out.qualities[id] = qualityNames[key] ?? key;

writeFileSync("data/schema-data.json", JSON.stringify(out));
console.log(
    `Wrote data/schema-data.json: ${out.collections.length} collections, ${Object.keys(out.items).length} graded items, ` +
    `${Object.keys(out.paintkits).length} paintkits, ${Object.keys(out.effects).length} effects.`
);
