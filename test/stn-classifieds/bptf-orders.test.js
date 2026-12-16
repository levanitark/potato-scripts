import { test } from "node:test";
import assert from "node:assert/strict";
import { summarize, stability, toScrap, isPlainBuyOrder } from "../../scripts/stn-classifieds/src/bptf-orders.js";

test("scrap value of keys and metal", () => {
    assert.equal(toScrap({ keys: 1, metal: 1.33 }, 60), 540 + 12);
});

test("stability: equal top buyers are 100, spread lowers it, too few buyers is null", () => {
    assert.equal(stability([100, 100, 100]), 100);
    assert.equal(stability([100, 90, 80]), 77.7);
    assert.equal(stability([100, 90]), null);
});

test("summary skips buy orders for spelled/parted items", () => {
    const listings = [
        { intent: "sell", currencies: { keys: 80 } },
        { intent: "sell", currencies: { keys: 85 } },
        { intent: "buy", currencies: { keys: 70 }, item: { attributes: [{ defindex: 1004 }] } },
        { intent: "buy", currencies: { keys: 60, metal: 5 }, item: { attributes: [{ defindex: 134 }] } },
        { intent: "buy", currencies: { keys: 60 } },
        { intent: "buy", currencies: { keys: 59 } },
    ];
    const s = summarize(listings, 60);
    assert.deepEqual(s.sell, { keys: 80, metal: 0, usd: 0 });
    assert.deepEqual(s.buy, { keys: 60, metal: 5 });
    assert.equal(s.sellerCount, 2);
    assert.equal(s.buyerCount, 3);
    assert.ok(s.stability > 95);
});

test("buy orders for painted, parted or killstreak versions are left out", () => {
    const attrs = (...ids) => ({ intent: "buy", item: { attributes: ids.map(defindex => ({ defindex })) } });
    assert.equal(isPlainBuyOrder(attrs(229)), true); // craft number only
    assert.equal(isPlainBuyOrder(attrs(142, 229)), false); // painted
    assert.equal(isPlainBuyOrder(attrs(379, 380, 229)), false); // Strange parts
    assert.equal(isPlainBuyOrder(attrs(2025)), false); // killstreak, page item has none
    assert.equal(isPlainBuyOrder(attrs(2025, 2013, 2014), { killstreak: 3 }), true);
    assert.equal(isPlainBuyOrder(attrs(2053), { festivized: true }), true);
});
