// Reading TF2 attributes from Steam item descriptions: unusual effect, killstreak sheen and
// killstreaker, Fabricator requirements. Ported from scm-helper by matthew44123 (MIT):
// https://github.com/matthew44123/scm-helper

export const SHEEN_COLORS = {
    "Team Shine": "#FF4D4D",
    "Deadly Daffodil": "#E6E600",
    "Manndarin": "#FF7E00",
    "Mean Green": "#4DFF4D",
    "Agonizing Emerald": "#00CC00",
    "Villainous Violet": "#9933FF",
    "Hot Rod": "#FF66FF",
};

export const KILLSTREAKER_ICONS = {
    "Fire Horns": "\u{1F525}",
    "Cerebral Discharge": "⚡",
    "Tornado": "\u{1F32A}️",
    "Flames": "\u{1F525}",
    "Singularity": "\u{1F30C}",
    "Incinerator": "☄️",
    "Hypno-Beam": "\u{1F300}",
};

export const HIGH_TIER_KILLSTREAKERS = ["Fire Horns", "Tornado"];

const PART_GRADES = {
    reinforced: ["Robot Emotion Detector", "Robot Bomb Stabilizer", "Robot Humor Suppression Pump"],
    battleWorn: ["Robot Taunt Processor", "Robot Money Furnace", "Robot KB-808"],
    pristine: ["Robot Brainstorm Bulb", "Robot Currency Digester"],
};

export const FABRICATOR_REQUIREMENTS = {
    specialized: { weapons: 1, battleWorn: 24, reinforced: 5, pristine: 0 },
    professional: { weapons: 2, battleWorn: 16, reinforced: 6, pristine: 3 },
};

export function effectFromDescriptions(lines) {
    for (const line of lines) {
        const match = line.match(/Unusual Effect:\s*(.+)$/);
        if (match) return match[1].trim();
    }
    return null;
}

export function killstreakFromDescriptions(lines) {
    const found = { sheen: null, killstreaker: null };
    for (const line of lines) {
        const sheen = line.match(/Sheen:\s*([^,)<]+)/);
        if (sheen) found.sheen = sheen[1].trim();
        const killstreaker = line.match(/Killstreaker:\s*([^,)<]+)/);
        if (killstreaker) found.killstreaker = killstreaker[1].trim();
    }
    return found;
}

// What a Fabricator still needs, from its "<part> x <n>" description lines.
export function requiredMaterials(lines) {
    const required = { weapons: 0, reinforced: 0, battleWorn: 0, pristine: 0 };
    for (const line of lines) {
        const match = line.match(/([^,\n<]+?)\s*x\s*(\d+)/i);
        if (!match) continue;
        const part = match[1].trim();
        const quantity = Number(match[2]);
        if (part.includes("Killstreak")) {
            required.weapons += quantity;
            continue;
        }
        for (const grade of Object.keys(PART_GRADES)) {
            if (PART_GRADES[grade].some(name => part.includes(name))) {
                required[grade] += quantity;
                break;
            }
        }
    }
    return required;
}

// Parts already put into a Fabricator: ["-4 R", "-10 B"], and whether that is worth a highlight.
export function prefilledParts(lines, professional) {
    const defaults = professional ? FABRICATOR_REQUIREMENTS.professional : FABRICATOR_REQUIREMENTS.specialized;
    const required = requiredMaterials(lines);
    const prefilled = {
        reinforced: defaults.reinforced - required.reinforced,
        battleWorn: defaults.battleWorn - required.battleWorn,
        pristine: defaults.pristine - required.pristine,
        weapons: defaults.weapons - required.weapons,
    };
    const parts = [];
    if (prefilled.reinforced > 0) parts.push(`-${prefilled.reinforced} R`);
    if (prefilled.battleWorn > 0) parts.push(`-${prefilled.battleWorn} B`);
    if (prefilled.pristine > 0) parts.push(`-${prefilled.pristine} P`);
    if (prefilled.weapons > 0) parts.push(`-${prefilled.weapons} wep`);
    return { parts, highlight: prefilled.battleWorn > 10 || prefilled.pristine >= 2 || prefilled.weapons > 0 };
}

// Price text in any locale: "UAH 8,623.00", "97,03₴", "1.234,56€", "$1.71" → number.
export function parseMoney(input) {
    if (typeof input === "number") return input;
    let clean = String(input ?? "").split("\n")[0].replace(/[^\d.,]/g, "").replace(/^[.,]+|[.,]+$/g, "");
    if (!clean) return 0;
    if (clean.includes(",") && clean.includes(".")) {
        clean = clean.lastIndexOf(",") > clean.lastIndexOf(".")
            ? clean.replace(/\./g, "").replace(",", ".")
            : clean.replace(/,/g, "");
    } else if (clean.includes(",")) {
        const parts = clean.split(",");
        clean = parts.length > 2 || parts.at(-1).length === 3 ? clean.replace(/,/g, "") : clean.replace(",", ".");
    } else if (clean.includes(".")) {
        const parts = clean.split(".");
        if (parts.length > 2 || parts.at(-1).length === 3) clean = clean.replace(/\./g, "");
    }
    return parseFloat(clean) || 0;
}
