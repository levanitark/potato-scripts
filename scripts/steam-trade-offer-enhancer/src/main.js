// = Potato = Steam TF2 Trade Offer Enhancer
// Steam Trade Offer Enhancer by Julia Rose (MIT), plus the keys/metal balance panel on trade offers.

import { createDeps } from "./stoe/deps.js";
import * as tradeOffer from "./stoe/js/steamcommunity.com.tradeoffer.js";
import * as tradeOffers from "./stoe/js/steamcommunity.com.profiles.tradeoffers.js";
import * as inventory from "./stoe/js/steamcommunity.com.profiles.inventory.js";
import * as profile from "./stoe/js/steamcommunity.com.profiles.js";
import * as bptfProfile from "./stoe/js/backpack.tf.profiles.inventory.js";
import * as bptfClassifieds from "./stoe/js/backpack.tf.classifieds.js";
import tradeOfferCss from "./stoe/css/steamcommunity.com.tradeoffer.css";
import tradeOffersCss from "./stoe/css/steamcommunity.com.profiles.tradeoffers.css";
import inventoryCss from "./stoe/css/steamcommunity.com.profiles.inventory.css";
import profileCss from "./stoe/css/steamcommunity.com.profiles.css";
import { showCurrencyBalance } from "./currency-balance.js";

// Same order as upstream: the first page whose pattern matches runs.
const PAGES = [
    { page: bptfClassifieds },
    { page: bptfProfile },
    // The upstream market module is left out: it reads the old market DOM (#searchResultsRows,
    // g_rgAssets), which Steam removed. Potato Steam Market Helper covers market pages.
    { page: inventory, css: inventoryCss },
    { page: profile, css: profileCss },
    { page: tradeOffers, css: tradeOffersCss },
    { page: tradeOffer, css: tradeOfferCss },
];

function runEnhancer() {
    const match = PAGES.find(({ page }) => page.includes.some(pattern => pattern.test(location.href)));
    if (!match) return;
    if (match.css) GM_addStyle(match.css);
    match.page.main(createDeps());
}

try {
    runEnhancer();
} catch (err) {
    console.error("[Potato Trade Offer Enhancer]", err);
}

if (location.hostname === "steamcommunity.com" && location.pathname.startsWith("/tradeoffer/new")) {
    // One-Click Offer pages load both inventories themselves.
    const isOneClickOffer = new URLSearchParams(location.search).has("tscript_price");
    showCurrencyBalance({ loadInventories: !isOneClickOffer }).catch(err => console.error("[Potato currency balance]", err));
}
