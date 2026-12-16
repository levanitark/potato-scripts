// Quick navigator: switch quality, Strange, festivized, killstreak tier, wear and (for War
// Paint skins) the weapon, then open that market listing.
// Ported from scm-helper by matthew44123 (MIT): https://github.com/matthew44123/scm-helper

import { el } from "../../../shared/dom-utils.js";
import { KILLSTREAKS, WEARS } from "../../../shared/item.js";

export const WP_WEAPONS = {
    standard: {
        Primary: ["Scattergun", "Shortstop", "Soda Popper", "Rocket Launcher", "Black Box", "Air Strike", "Flame Thrower", "Degreaser", "Grenade Launcher", "Loch-n-Load", "Loose Cannon", "Iron Bomber", "Minigun", "Brass Beast", "Tomislav", "Rescue Ranger", "Crusader's Crossbow", "Sniper Rifle", "Bazaar Bargain"],
        Secondary: ["Winger", "Detonator", "Scorch Shot", "Stickybomb Launcher", "Family Business", "Medi Gun", "SMG", "Shotgun", "Panic Attack", "Pistol", "Reserve Shooter", "Revolver"],
        Melee: ["Holy Mackerel", "Disciplinary Action", "Powerjack", "Back Scratcher", "Scotsman's Skullcutter", "Claidheamh Mòr", "Persian Persuader", "Wrench", "Jag", "Übersaw", "Amputator", "Shahanshah", "Knife"],
        Base: ["War Paint"],
    },
    dragonSlayer: { // paintkit 390
        Primary: ["Scattergun", "Rocket Launcher", "Dragon's Fury", "Grenade Launcher", "Minigun", "Sniper Rifle"],
        Secondary: ["Medi Gun", "Shotgun"],
        Melee: ["Knife"],
        Base: ["War Paint"],
    },
};

const QUALITIES = [["", "Unique"], ["Unusual", "Unusual"], ["Vintage", "Vintage"], ["Genuine", "Genuine"], ["Haunted", "Haunted"], ["Collector's", "Collector's"]];
const QUALITY_BY_ID = { 5: "Unusual", 3: "Vintage", 1: "Genuine", 13: "Haunted", 14: "Collector's" };

// Builds the market name in the order Steam uses.
export function navigatorName({ strange, quality, festive, killstreak, base, wear, tool }) {
    return [
        strange ? "Strange" : "",
        quality,
        festive ? "Festivized" : "",
        KILLSTREAKS[killstreak] ?? "",
        base,
        wear ? `(${WEARS[wear - 1]})` : "",
        tool ?? "",
    ].filter(Boolean).join(" ");
}

export function renderNavigator(item, marketName) {
    const isFabricator = /Kit Fabricator$/.test(marketName);
    const isKit = !isFabricator && / Kit$/.test(marketName);
    const weaponList = item.paintkit != null && item.paintkit > 86 && item.wear
        ? (item.paintkit === 390 ? WP_WEAPONS.dragonSlayer : WP_WEAPONS.standard)
        : null;

    let base = item.baseName.replace(/ Kit Fabricator$| Kit$/, "");
    let currentWeapon = "";
    if (weaponList && item.paintkitName && base.startsWith(item.paintkitName + " ")) {
        currentWeapon = base.slice(item.paintkitName.length + 1);
        base = item.paintkitName;
    }

    const strange = el("input", { type: "checkbox", checked: item.quality === 11 || item.elevated });
    const festive = el("input", { type: "checkbox", checked: item.festivized });
    const quality = el("select", {}, ...QUALITIES.map(([value, label]) => el("option", { value, selected: QUALITY_BY_ID[item.quality] === value }, label)));
    const killstreak = el("select", {}, ...["No KS", "KS", "Spec", "Prof"].map((label, tier) => el("option", { value: tier, selected: item.killstreak === tier }, label)));
    const wear = item.wear
        ? el("select", {}, ...["FN", "MW", "FT", "WW", "BS"].map((label, i) => el("option", { value: i + 1, selected: item.wear === i + 1 }, label)))
        : null;
    const weapon = weaponList
        ? el("select", { className: "potato-nav-weapon" }, ...Object.entries(weaponList).map(([group, names]) =>
            el("optgroup", { label: group }, ...names.map(name => el("option", { value: name, selected: name === currentWeapon }, name)))))
        : null;
    const tool = isKit || isFabricator
        ? el("select", {}, el("option", { value: "Kit", selected: isKit }, "Kit"), el("option", { value: "Kit Fabricator", selected: isFabricator }, "Fabricator"))
        : null;

    const go = el("button", {
        type: "button",
        className: "potato-market-btn",
        onclick: () => {
            const name = navigatorName({
                strange: strange.checked,
                quality: quality.value,
                festive: festive.checked,
                killstreak: Number(killstreak.value),
                base: weapon ? `${base} ${weapon.value}` : base,
                wear: wear ? Number(wear.value) : null,
                tool: tool?.value,
            });
            location.href = `https://steamcommunity.com/market/listings/440/${encodeURIComponent(name)}`;
        },
    }, "Go");

    return el("div", { className: "potato-market-navigator" },
        el("span", { className: "potato-market-label" }, "Quick navigator"),
        el("label", {}, strange, " Strange"),
        el("label", {}, festive, " Festivized"),
        quality, killstreak, wear, weapon, tool, go,
    );
}
