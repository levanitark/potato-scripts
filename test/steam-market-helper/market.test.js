import { test } from "node:test";
import assert from "node:assert/strict";
import { parseMoney, effectFromDescriptions, killstreakFromDescriptions, prefilledParts } from "../../scripts/steam-market-helper/src/attributes.js";
import { priceDbButtons, warPaintDefindex } from "../../scripts/steam-market-helper/src/pricedb.js";
import { navigatorName } from "../../scripts/steam-market-helper/src/navigator.js";

test("parseMoney reads every locale Steam uses", () => {
    assert.equal(parseMoney("UAH 8,623.00"), 8623);
    assert.equal(parseMoney("97,03₴"), 97.03);
    assert.equal(parseMoney("47,71₾"), 47.71);
    assert.equal(parseMoney("14 000₾"), 14000);
    assert.equal(parseMoney("3 000₴"), 3000);
    assert.equal(parseMoney("1.234,56€"), 1234.56);
    assert.equal(parseMoney("$1.71"), 1.71);
    assert.equal(parseMoney("$1,234"), 1234);
    assert.equal(parseMoney(""), 0);
});

test("reads effect and killstreak lines", () => {
    const lines = ["★ Unusual Effect: Nuts n' Bolts", "Killstreaker: Incinerator", "Sheen: Hot Rod", "Killstreaks Active"];
    assert.equal(effectFromDescriptions(lines), "Nuts n' Bolts");
    assert.deepEqual(killstreakFromDescriptions(lines), { sheen: "Hot Rod", killstreaker: "Incinerator" });
    assert.equal(effectFromDescriptions(["Strange Rocket Launcher - Kills: 0"]), null);
});

test("Fabricator prefilled parts", () => {
    const untouched = ["Professional Killstreak Rocket Launcher Kit Fabricator x 1",
        "Unique Strange Weapon x 2", // not a part line we count
        "Battle-Worn Robot Taunt Processor x 16", "Reinforced Robot Emotion Detector x 6", "Pristine Robot Brainstorm Bulb x 3"];
    const filled = ["Battle-Worn Robot Taunt Processor x 4", "Reinforced Robot Emotion Detector x 6", "Pristine Robot Brainstorm Bulb x 1"];
    assert.equal(prefilledParts(filled, true).highlight, true);
    assert.deepEqual(prefilledParts(filled, true).parts.slice(0, 2), ["-12 B", "-2 P"]);
    assert.deepEqual(prefilledParts(untouched.slice(2), true).parts, ["-2 wep"]);
});

test("PriceDB buttons", () => {
    assert.deepEqual(priceDbButtons("205;11;kt-3;festive").map(b => b.label), ["PriceDB", "Naked", "Kit stats"]);
    assert.equal(priceDbButtons("205;11;kt-3;festive")[1].url, "https://pricedb.io/item/205;11");
    assert.equal(priceDbButtons("205;11;kt-3").at(-1).url, "https://backpack.tf/stats/Unique/Professional%20Killstreak%20Kit/Tradable/Non-Craftable/3-205");
    // kits are always non-craftable on the market
    assert.equal(priceDbButtons("6526;6;kt-3;td-205")[0].url, "https://pricedb.io/item/6526;6;uncraftable;kt-3;td-205");
    assert.equal(priceDbButtons("20003;6;kt-3;td-205;od-6526;oq-6").at(-1).url.endsWith("3-205"), true);
    assert.equal(warPaintDefindex(102), "16102");
    assert.equal(warPaintDefindex(410), "17410");
    assert.equal(priceDbButtons("15013;15;w1;pk102").some(b => b.label === "War Paint" && b.url.includes("16102;15;w1;pk102")), true);
});

test("navigator builds market names", () => {
    assert.equal(navigatorName({ strange: true, quality: "", festive: false, killstreak: 3, base: "Rocket Launcher" }), "Strange Professional Killstreak Rocket Launcher");
    assert.equal(navigatorName({ strange: false, quality: "", festive: true, killstreak: 1, base: "Red Rock Roscoe Pistol", wear: 1 }), "Festivized Killstreak Red Rock Roscoe Pistol (Factory New)");
    assert.equal(navigatorName({ strange: false, quality: "", killstreak: 2, base: "Rocket Launcher", tool: "Kit Fabricator" }), "Specialized Killstreak Rocket Launcher Kit Fabricator");
});
