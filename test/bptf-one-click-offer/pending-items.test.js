import "../setup.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
    getReservedAssetIds, reserveAssetIds, fetchPendingAssetIds, acquireOfferLock, releaseOfferLock,
    RESERVE_TTL_WITH_API_MS, RESERVE_TTL_WITHOUT_API_MS
} from "../../scripts/bptf-one-click-offer/src/steam/pending-items.js";

function memoryStorage() {
    const data = new Map();
    return {
        getItem: key => data.get(key) ?? null,
        setItem: (key, value) => data.set(key, String(value)),
    };
}

test("reserved items are excluded until their TTL runs out", () => {
    const storage = memoryStorage();
    reserveAssetIds(["111", 222], storage, 1_000);

    assert.deepEqual(getReservedAssetIds(RESERVE_TTL_WITH_API_MS, storage, 2_000), new Set(["111", "222"]));
    assert.deepEqual(getReservedAssetIds(RESERVE_TTL_WITH_API_MS, storage, 1_000 + RESERVE_TTL_WITH_API_MS), new Set());
});

test("without an API key reservations last longer", () => {
    const storage = memoryStorage();
    reserveAssetIds(["111"], storage, 0);
    const later = RESERVE_TTL_WITH_API_MS + 1;

    assert.deepEqual(getReservedAssetIds(RESERVE_TTL_WITHOUT_API_MS, storage, later), new Set(["111"]));
});

test("expired reservations are pruned from storage, fresh ones kept", () => {
    const storage = memoryStorage();
    reserveAssetIds(["old"], storage, 0);
    reserveAssetIds(["new"], storage, RESERVE_TTL_WITH_API_MS);
    getReservedAssetIds(RESERVE_TTL_WITH_API_MS, storage, RESERVE_TTL_WITH_API_MS + 1);

    assert.deepEqual(Object.keys(JSON.parse(storage.getItem("one-click-offer:reserved-assets"))), ["new"]);
});

test("corrupt storage reads as no reservations", () => {
    const storage = memoryStorage();
    storage.setItem("one-click-offer:reserved-assets", "{not json");

    assert.deepEqual(getReservedAssetIds(RESERVE_TTL_WITH_API_MS, storage), new Set());
});

test("no API key: no request, empty set", async () => {
    let called = false;
    globalThis.fetch = async () => { called = true; };

    assert.deepEqual(await fetchPendingAssetIds(""), new Set());
    assert.deepEqual(await fetchPendingAssetIds("Null"), new Set());
    assert.equal(called, false);
});

test("API: only items we give in pending offers count", async () => {
    globalThis.fetch = async url => {
        assert.match(String(url), /key=KEY/);
        return {
            ok: true,
            json: async () => ({
                response: {
                    trade_offers_sent: [
                        { trade_offer_state: 2, items_to_give: [{ assetid: "1" }], items_to_receive: [{ assetid: "9" }] },
                        { trade_offer_state: 9, items_to_give: [{ assetid: "2" }] },
                        { trade_offer_state: 3, items_to_give: [{ assetid: "3" }] }, // accepted
                        { trade_offer_state: 2 }, // only receiving
                    ],
                },
            }),
        };
    };

    assert.deepEqual(await fetchPendingAssetIds("KEY"), new Set(["1", "2"]));
});

test("API failure is not fatal", async () => {
    globalThis.fetch = async () => ({ ok: false, status: 403 });
    const error = console.error;
    console.error = () => {};
    try {
        assert.deepEqual(await fetchPendingAssetIds("KEY"), new Set());
    } finally {
        console.error = error;
    }
});

test("offer lock: second caller waits for the first to release", async () => {
    const order = [];
    await acquireOfferLock();
    order.push("first acquired");
    const second = acquireOfferLock().then(() => order.push("second acquired"));
    await new Promise(r => setTimeout(r, 20));
    order.push("first releasing");
    releaseOfferLock();
    await second;
    releaseOfferLock();

    assert.deepEqual(order, ["first acquired", "first releasing", "second acquired"]);
});
