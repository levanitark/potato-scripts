export default {
    name: "= Potato = STN.tf Classifieds",
    version: "1.2.0",
    description: "STN.tf item pages: backpack.tf orders next to STN's prices, buyer stability, collection and grade, an effect switcher and links to every other site. Bot pages: backpack.tf and Marketplace.tf links on each item.",
    match: [
        "https://stntrading.eu/item/tf2/*",
        "https://stntrading.eu/buy/*",
    ],
    connect: ["backpack.tf", "pricedb.io", "schema.autobot.tf"],
    grant: ["GM_getValue", "GM_setValue", "GM_xmlhttpRequest", "GM_registerMenuCommand", "unsafeWindow"],
    runAt: "document-end",
    credits: [
        "Based on STN+ from .tf-plus, Copyright (c) 2025 yaboieeek (MIT), https://github.com/yaboieeek/.tf-plus",
    ],
};
