export default {
    name: "= Potato = Steam Market Helper",
    version: "1.2.3",
    description: "TF2 on the new Steam Community Market: site buttons, unusual effect, killstreak sheen/killstreaker and Fabricator parts on every listing, prices in keys, backpack.tf sell / buy (per effect for unusuals), PriceDB buttons, collection & grade and a quick navigator.",
    match: [
        "https://steamcommunity.com/market/*",
    ],
    // "*": Tampermonkey asks before the first request to any other host, i.e. your own STN server
    // (its address is never in the public build); the local build lists it (devConnect, build.mjs).
    connect: ["pricedb.io", "backpack.tf", "schema.autobot.tf", "*"],
    devConnect: ["STN_URL"],
    grant: ["GM_getValue", "GM_setValue", "GM_xmlhttpRequest", "GM_registerMenuCommand", "unsafeWindow"],
    runAt: "document-start",
    credits: [
        "Based on scm-helper, Copyright (c) 2026 matthew44123 (MIT), https://github.com/matthew44123/scm-helper",
    ],
};
