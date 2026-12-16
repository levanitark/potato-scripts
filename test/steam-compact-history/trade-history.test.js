import "../setup.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { isTradeHistoryPage, groupByKey, parseHoverCalls } from "../../scripts/steam-compact-history/src/trade-history.js";

test("trade history page paths", () => {
    assert.equal(isTradeHistoryPage("/id/someone/tradehistory"), true);
    assert.equal(isTradeHistoryPage("/profiles/76561198000000000/tradehistory/"), true);
    assert.equal(isTradeHistoryPage("/id/someone/inventoryhistory/"), true);
    assert.equal(isTradeHistoryPage("/profiles/76561198000000000/inventoryhistory"), true);
    assert.equal(isTradeHistoryPage("/id/someone/inventory"), false);
    assert.equal(isTradeHistoryPage("/tradeoffer/new/"), false);
});

test("groups keep first-appearance order and every member", () => {
    const items = ["ref", "ref", "scrap", "ref", "hat"];
    assert.deepEqual(groupByKey(items, x => x), [
        { key: "ref", items: ["ref", "ref", "ref"] },
        { key: "scrap", items: ["scrap"] },
        { key: "hat", items: ["hat"] },
    ]);
});

test("hover calls map element ids to assets", () => {
    const script = `
        HistoryPageCreateItemHover( 'trade0_receiveditem0', 440, '2', '15000000001', '1' );
        HistoryPageCreateItemHover( 'trade0_givenitem3', 440, '2', '15000000002', '1' );
        HistoryPageCreateItemHover( 'trade4_givenitem0', 730, '2', '9', '1' );`;
    const assets = parseHoverCalls(script);
    assert.equal(assets.size, 3);
    assert.deepEqual(assets.get("trade0_givenitem3"), { appid: "440", contextid: "2", assetid: "15000000002" });
    assert.deepEqual(assets.get("trade4_givenitem0"), { appid: "730", contextid: "2", assetid: "9" });
});
