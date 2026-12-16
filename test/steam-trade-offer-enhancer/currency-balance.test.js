import "../setup.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { countCurrency, offerItems, balanceRows, COLUMNS } from "../../scripts/steam-trade-offer-enhancer/src/currency-balance.js";

const item = name => ({ market_hash_name: name });

test("counts keys and each metal, ignores everything else", () => {
    const items = [
        item("Mann Co. Supply Crate Key"), item("Mann Co. Supply Crate Key"),
        item("Refined Metal"), item("Reclaimed Metal"), item("Reclaimed Metal"),
        item("Scrap Metal"), item("Team Captain"), item("Strange Scattergun"), undefined,
    ];
    assert.deepEqual(countCurrency(items), { keys: 2, ref: 1, rec: 2, scrap: 1 });
});

test("offer items: only this side's TF2 items found in the inventory", () => {
    const rgInventory = { 1: item("Refined Metal"), 2: item("Mann Co. Supply Crate Key") };
    const tradeStatus = {
        me: { assets: [
            { appid: 440, contextid: "2", assetid: "1" },
            { appid: 440, contextid: "2", assetid: "2" },
            { appid: 730, contextid: "2", assetid: "1" }, // CS2 item with a clashing id
            { appid: 440, contextid: "2", assetid: "999" }, // not in inventory
        ] },
        them: { assets: [] },
    };
    assert.deepEqual(countCurrency(offerItems(tradeStatus, "me", rgInventory)), { keys: 1, ref: 1, rec: 0, scrap: 0 });
    assert.deepEqual(offerItems(tradeStatus, "them", rgInventory), []);
    assert.deepEqual(offerItems(undefined, "me", rgInventory), []);
});

test("table rows: each side, an in-offer row only when something is offered, loading when not yet loaded", () => {
    const mine = { 1: item("Refined Metal"), 2: item("Scrap Metal") };
    const tradeStatus = { me: { assets: [{ appid: 440, contextid: "2", assetid: "1" }] }, them: { assets: [] } };

    assert.deepEqual(balanceRows(mine, undefined, tradeStatus), [
        { label: "You", counts: { keys: 0, ref: 1, rec: 0, scrap: 1 } },
        { label: "in offer", counts: { keys: 0, ref: 1, rec: 0, scrap: 0 }, sub: true },
        { label: "Them", loading: true },
    ]);
});

test("columns are keys, ref, rec, scrap in that order", () => {
    assert.deepEqual(COLUMNS.map(c => c.kind), ["keys", "ref", "rec", "scrap"]);
});
