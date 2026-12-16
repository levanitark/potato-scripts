export default {
    name: "= Potato = Backpack.tf One-Click Offer",
    version: "4.0.1",
    description: "Adds a button to backpack.tf listings that builds and sends the trade offer for you.",
    match: [
        "*://backpack.tf/profiles/*",
        "*://backpack.tf/stats/*",
        "*://backpack.tf/classifieds*",
        "*://backpack.tf/u/*",
        "*://www.backpack.tf/profiles/*",
        "*://www.backpack.tf/stats/*",
        "*://www.backpack.tf/classifieds*",
        "*://www.backpack.tf/u/*",
        "*://next.backpack.tf/*",
        "*://steamcommunity.com/tradeoffer/new*",
    ],
    grant: ["GM_getValue", "GM_setValue"],
    runAt: "document-start",
    credits: [
        "Based on One-Click Offer, Copyright (c) 2026 Zubenko Maxim (MIT), https://github.com/BrBriz/One-Click-Offer",
        "which is based on backpack-offer-sender, Copyright (c) 2022 Peter Leicht (MIT), https://github.com/peleicht/backpack-offer-sender",
    ],
};
