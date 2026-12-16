export default {
    name: "= Potato = Backpack.tf Classifieds",
    version: "1.0.0",
    description: "backpack.tf item pages: links to Marketplace.tf, STN.tf, Mannco, Gladiator, Next snapshots and Archivist for every item, its collection and grade, and an effect & quality picker.",
    match: [
        "*://backpack.tf/stats/*",
        "*://www.backpack.tf/stats/*",
    ],
    grant: ["GM_getValue", "GM_setValue", "GM_registerMenuCommand"],
    runAt: "document-end",
};
