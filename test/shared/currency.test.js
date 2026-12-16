import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePrice, priceParts, refToKeysAndRef, refToScrap, scrapToRef } from "../../shared/currency.js";

test("parses backpack.tf listing prices", () => {
    assert.deepEqual(parsePrice("77 keys, 5 ref"), { keys: 77, metal: 5 });
    assert.deepEqual(parsePrice("2200 keys, 0.11 ref"), { keys: 2200, metal: 0.11 });
    assert.deepEqual(parsePrice("1 key"), { keys: 1, metal: 0 });
    assert.deepEqual(parsePrice("30.66 ref"), { keys: 0, metal: 30.66 });
    assert.equal(parsePrice("$1.20"), null);
    assert.equal(parsePrice(""), null);
});

test("price parts leave out zero currencies", () => {
    assert.deepEqual(priceParts({ keys: 77, metal: 5 }), ["77 keys", "5 ref"]);
    assert.deepEqual(priceParts({ keys: 1, metal: 0 }), ["1 key"]);
    assert.deepEqual(priceParts({ keys: 0, metal: 0.11 }), ["0.11 ref"]);
});

test("scrap grid", () => {
    assert.equal(refToScrap(1.33), 12);
    assert.equal(scrapToRef(12), 1.33);
    assert.equal(scrapToRef(17), 1.88);
    assert.deepEqual(refToKeysAndRef(130.11, 60), { keys: 2, metal: 10.11 });
    assert.deepEqual(refToKeysAndRef(59.88, 60), { keys: 0, metal: 59.88 });
});
