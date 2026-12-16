export default {
    name: "= Potato = Backpack.tf Full Price Tags",
    version: "1.0.0",
    description: "Shows the real listing price (20 keys / 30 ref) on backpack.tf item images instead of the rounded 20.46 keys.",
    match: [
        "*://backpack.tf/*",
        "*://www.backpack.tf/*",
    ],
    grant: ["GM_getValue", "GM_setValue", "GM_registerMenuCommand"],
    runAt: "document-end",
};
