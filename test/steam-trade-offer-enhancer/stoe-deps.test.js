import "../setup.js";
import { test } from "node:test";
import assert from "node:assert/strict";

globalThis.unsafeWindow = { jQuery: () => ({}) };
globalThis.GM_getValue = () => undefined;
globalThis.GM_setValue = () => {};

const { createDeps } = await import("../../scripts/steam-trade-offer-enhancer/src/stoe/deps.js");
const pages = await Promise.all([
    "steamcommunity.com.tradeoffer", "steamcommunity.com.profiles.tradeoffers", "steamcommunity.com.profiles.inventory",
    "steamcommunity.com.profiles", "backpack.tf.profiles.inventory", "backpack.tf.classifieds",
].map(name => import(`../../scripts/steam-trade-offer-enhancer/src/stoe/js/${name}.js`)));

test("ported deps parse listing prices", () => {
    const { Utils } = createDeps();
    assert.deepEqual(Utils.stringToCurrencies("2 keys, 10.33 ref"), { keys: 2, metal: 10.33 });
    assert.equal(Utils.stringToCurrencies(""), null);
});

test("every ported page has include patterns and a main()", () => {
    for (const page of pages) {
        assert.ok(page.includes.length > 0 && page.includes.every(p => p instanceof RegExp));
        assert.equal(typeof page.main, "function");
    }
});

test("routes match the pages they are for", () => {
    const [tradeOffer, tradeOffers, inventory, profile, bptfProfile, bptfClassifieds] = pages;
    const matches = (page, url) => page.includes.some(p => p.test(url));
    assert.ok(matches(tradeOffer, "https://steamcommunity.com/tradeoffer/new/?partner=1"));
    assert.ok(matches(tradeOffers, "https://steamcommunity.com/id/someone/tradeoffers/"));
    assert.ok(matches(inventory, "https://steamcommunity.com/id/someone/inventory/"));
    assert.ok(matches(profile, "https://steamcommunity.com/id/someone"));
    assert.ok(!matches(profile, "https://steamcommunity.com/id/someone/tradehistory"));
    assert.ok(matches(bptfProfile, "https://backpack.tf/profiles/76561198000000000"));
    assert.ok(matches(bptfClassifieds, "https://backpack.tf/classifieds?item=Team+Captain"));
});
