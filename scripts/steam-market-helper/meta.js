export default {
    name: "= Potato = Steam Market Helper",
    version: "1.2.0",
    description: "TF2 on the new Steam Community Market: site buttons, unusual effect, killstreak sheen/killstreaker and Fabricator parts on every listing, prices in keys, backpack.tf buy / sell for each unusual effect, PriceDB buttons, collection & grade and a quick navigator.",
    match: [
        "https://steamcommunity.com/market/*",
    ],
    connect: ["pricedb.io", "backpack.tf", "schema.autobot.tf"],
    devConnect: ["STN_URL"], // your STN Unusuals server: local build only (build.mjs)
    grant: ["GM_getValue", "GM_setValue", "GM_xmlhttpRequest", "GM_registerMenuCommand", "unsafeWindow"],
    runAt: "document-start",
    credits: [
        "Based on scm-helper, Copyright (c) 2026 matthew44123 (MIT), https://github.com/matthew44123/scm-helper",
    ],
};
