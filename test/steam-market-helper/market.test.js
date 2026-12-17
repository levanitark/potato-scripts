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

import { stnName, snapshotNames, fromStnItem, merge, bpLine, isDeal, bpTooltip } from "../../scripts/steam-market-helper/src/bptf-prices.js";
import { summarize } from "../../shared/bptf-orders.js";

test("STN names for plain unusuals only", () => {
    assert.equal(stnName("Unusual Brain-Warming Wear", "Nuts n' Bolts"), "Unusual Nuts n' Bolts Brain-Warming Wear");
    assert.equal(stnName("Unusual Taunt: The Schadenfreude", "Showstopper"), "Unusual Showstopper Taunt: The Schadenfreude");
    assert.equal(stnName("Unusual Brain-Warming Wear", null), null);
    assert.equal(stnName("Strange Unusual California Cap", "Vivid Plasma"), "Strange Unusual Vivid Plasma California Cap");
    assert.equal(stnName("Strange Rocket Launcher", "Isotope"), null);
    assert.equal(stnName("Unusual Professional Killstreak Rocket Launcher", "Isotope"), null);
    assert.equal(stnName("Unusual Sandcats Rocket Launcher (Factory New)", "Isotope"), null);
});

test("snapshot API names are backpack.tf item names, not numeric SKUs", () => {
    assert.deepEqual(snapshotNames("Unusual Brain-Warming Wear", "Nuts n' Bolts"),
        { own: "Nuts n' Bolts Brain-Warming Wear", any: "Unusual Brain-Warming Wear" });
    assert.deepEqual(snapshotNames("Strange Unusual California Cap", "Vivid Plasma"),
        { own: "Strange Vivid Plasma California Cap", any: "Strange Unusual California Cap" });
});

test("STN server answer → keys, any-effect order flagged", () => {
    const p = fromStnItem({ price: 473.28, own_price: 409.73, any_effect_price: 473.28, lowest_sell: 507.28, sellers: 4, bot_sellers: 3, snapshot_time: 1797492764 }, 78.88);
    assert.equal(p.buyKeys.toFixed(2), "6.00");
    assert.equal(p.sellKeys.toFixed(2), "6.43");
    assert.equal(p.anyEffect, true);
    assert.equal(p.updatedAt, 1797492764000);
    const own = fromStnItem({ price: 462.54, own_price: 462.54, any_effect_price: 442.32, lowest_sell: null, sellers: 0 }, 73.72);
    assert.equal(own.anyEffect, false);
    assert.equal(own.sellKeys, null);
    assert.deepEqual(fromStnItem(undefined, 70).buyKeys, null);
});

test("backpack.tf fallback: the higher of the effect's own and the any-effect buy order", () => {
    const own = summarize([
        { intent: "sell", currencies: { keys: 6, metal: 34 } },
        { intent: "buy", currencies: { keys: 5, metal: 10 } },
        { intent: "buy", currencies: { keys: 9 }, item: { attributes: [{ defindex: 1004 }] } }, // spelled: left out
    ], 80);
    const any = summarize([{ intent: "buy", currencies: { keys: 6 } }], 80);
    const p = merge(own, any, 80, "bptf");
    assert.equal(p.buyKeys, 6);
    assert.equal(p.anyEffect, true);
    assert.equal(p.sellKeys, 6.425);
    assert.equal(p.sellers, 1);
    assert.equal(merge(own, null, 80, "bptf").buyKeys, 5.125);
    assert.equal(merge(own, null, 80, "bptf").anyEffect, false);
    assert.equal(merge(null, null, 0, "bptf").buyKeys, null);
});

test("bp line formatting", () => {
    const options = { refPerKey: 80, showRef: false };
    assert.equal(bpLine({ buyKeys: 6, sellKeys: 6.43 }, options), "bp 6.43 / 6.00 keys");
    assert.equal(bpLine({ buyKeys: null, sellKeys: 6.43 }, options), "bp 6.43 / — keys");
    assert.equal(bpLine({ buyKeys: null, sellKeys: null }, options), "bp — / —");
    assert.equal(bpLine({ buyKeys: 0.5, sellKeys: 2 }, options), "bp 2 keys / 40 ref");
    assert.equal(bpLine({ buyKeys: 5.125, sellKeys: 6 }, { refPerKey: 80, showRef: true }), "bp 6 keys / 5 keys 10 ref");
    assert.match(bpTooltip({ buyKeys: 6, sellKeys: 6.43, anyEffect: true, sellers: 4, botSellers: 3, updatedAt: null, source: "stn" }, options),
        /Lowest sell: 6\.43 keys, 4 sellers \(3 bots\)\nBest buy order: 6\.00 keys \(any-effect order\)\nNever snapshotted/);
});

test("deal: the listing costs no more than the bp buy order", () => {
    assert.equal(isDeal(5.9, { buyKeys: 6 }), true);
    assert.equal(isDeal(6, { buyKeys: 6 }), true);
    assert.equal(isDeal(6.2, { buyKeys: 6 }), false);
    assert.equal(isDeal(5, { buyKeys: null }), false);
    assert.equal(isDeal(0, { buyKeys: 6 }), false);
});
