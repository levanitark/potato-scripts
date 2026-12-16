export default {
    name: "= Potato = Steam Compact Trade/History",
    version: "1.1.0",
    description: "Collapses identical items on Steam trade history, inventory history and trade offers (incoming, sent and their history) into one entry with a count (57 × Refined Metal).",
    match: [
        "https://steamcommunity.com/id/*/tradehistory*",
        "https://steamcommunity.com/profiles/*/tradehistory*",
        "https://steamcommunity.com/id/*/inventoryhistory*",
        "https://steamcommunity.com/profiles/*/inventoryhistory*",
        "https://steamcommunity.com/id/*/tradeoffers*",
        "https://steamcommunity.com/profiles/*/tradeoffers*",
    ],
    grant: [],
    runAt: "document-end",
    credits: [
        "Trade history grouping from One-Click Offer, Copyright (c) 2026 Zubenko Maxim (MIT), https://github.com/BrBriz/One-Click-Offer",
    ],
};
