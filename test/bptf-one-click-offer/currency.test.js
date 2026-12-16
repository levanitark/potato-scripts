import { resetPage, pageAttr } from "../setup.js";
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { toCurrencyTypes, pickCurrency, metalToScrap } from "../../scripts/bptf-one-click-offer/src/steam/currency.js";

let nextId = 1;
function items(name, n) {
    return Array.from({ length: n }, () => ({ id: String(nextId++), name }));
}

function countByName(list) {
    const counts = {};
    for (const item of list) counts[item.name] = (counts[item.name] ?? 0) + 1;
    return counts;
}

beforeEach(resetPage);

test("toCurrencyTypes: 1.33 ref x3 rounds to 4 ref", () => {
    assert.deepEqual(toCurrencyTypes("1.33 ref", 3), [0, 4, 0, 0, 0]);
});

test("pickCurrency: enough metal to buy 3 MvM parts at 1.33 ref", () => {
    const ourInventory = [...items("Refined Metal", 3), ...items("Reclaimed Metal", 4)];
    const [taken, change] = pickCurrency(ourInventory, ...toCurrencyTypes("1.33 ref", 3));

    assert.deepEqual(countByName(taken), { "Refined Metal": 3, "Reclaimed Metal": 3 });
    assert.deepEqual(change, [0, 0, 0, 0]);
});

test("pickCurrency: paying 1.11 ref with 2 ref asks for 2 rec + 2 scrap back", () => {
    const ourInventory = items("Refined Metal", 2);
    const [taken, change] = pickCurrency(ourInventory, ...toCurrencyTypes("1.11 ref", 1));

    assert.deepEqual(countByName(taken), { "Refined Metal": 2 });
    assert.deepEqual(change, [0, 2, 2, 0]);
});

test("pickCurrency: not enough metal throws insufficient_metal", () => {
    const ourInventory = items("Refined Metal", 2);

    assert.throws(() => pickCurrency(ourInventory, ...toCurrencyTypes("1.33 ref", 3)));
    assert.equal(pageAttr("data-one-click-offer-status"), "error");
    assert.equal(pageAttr("data-one-click-offer-error-id"), "insufficient_metal");
});

test("pickCurrency: no keys throws insufficient_keys", () => {
    const ourInventory = items("Refined Metal", 10);

    assert.throws(() => pickCurrency(ourInventory, ...toCurrencyTypes("1 key, 5 ref", 1)));
    assert.equal(pageAttr("data-one-click-offer-error-id"), "insufficient_keys");
});

test("toCurrencyTypes: unparsable price throws invalid_price", () => {
    assert.throws(() => toCurrencyTypes("abc", 1));
    assert.equal(pageAttr("data-one-click-offer-error-id"), "invalid_price");
});

test("pickCurrency quiet: change side short on metal returns null without an error", () => {
    const sellerInventory = items("Scrap Metal", 1);

    assert.equal(pickCurrency(sellerInventory, 0, 0, 0, 2, 0, true), null);
    assert.equal(pageAttr("data-one-click-offer-status"), null);
});

test("metalToScrap: TF2 notation is exact whole scrap in every rounding mode", () => {
    for (const rounding of ["up", "down", "nearest"]) {
        assert.equal(metalToScrap("1.11", 1, rounding), 10);
        assert.equal(metalToScrap("1.33", 1, rounding), 12);
        assert.equal(metalToScrap("13.88", 1, rounding), 125);
        assert.equal(metalToScrap("0.55", 1, rounding), 5);
        assert.equal(metalToScrap("2", 1, rounding), 18);
        assert.equal(metalToScrap("57.88", 2, rounding), 1042);
    }
});

test("metalToScrap: half-scrap prices round up when we pay, down when they pay", () => {
    assert.equal(metalToScrap("13.72", 1, "up"), 124);   // 13 ref + 7 scrap = 13.77
    assert.equal(metalToScrap("13.72", 1, "down"), 123); // 13 ref + 6 scrap = 13.66
    assert.equal(metalToScrap("0.05", 1, "up"), 1);
    assert.equal(metalToScrap("0.05", 1, "down"), 0);
});

test("metalToScrap: the total is rounded, not each item", () => {
    // 2 x 6.545 scrap = 13.09 -> 14 up / 13 down (per item would be 14 / 12)
    assert.equal(metalToScrap("0.72", 2, "up"), 14);
    assert.equal(metalToScrap("0.72", 2, "down"), 13);
});

test("toCurrencyTypes: 13.72 ref never asks for half scrap", () => {
    assert.deepEqual(toCurrencyTypes("13.72 ref", 1, "up"), [0, 13, 2, 1, 0]);   // 13.77
    assert.deepEqual(toCurrencyTypes("13.72 ref", 1, "down"), [0, 13, 2, 0, 0]); // 13.66
    assert.deepEqual(toCurrencyTypes("1 key, 13.72 ref", 2, "up"), [2, 27, 1, 2, 0]); // 2 keys + 27.55 (247.09 scrap, up)
});
