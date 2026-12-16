import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFullName, parseSku, toSku, bptfName, marketName, itemFromBptfDataset } from "../../shared/item.js";
import { SITES, slugify } from "../../shared/site-links.js";
import { collectionInfo } from "../../shared/schema.js";

const pick = (item, keys) => Object.fromEntries(keys.map(k => [k, item[k]]));

test("parses backpack.tf style unusual names", () => {
    const item = parseFullName("Strange Burning Flames Team Captain");
    assert.deepEqual(pick(item, ["quality", "elevated", "effectId", "baseName"]), { quality: 5, elevated: true, effectId: 13, baseName: "Team Captain" });
});

test("parses STN / market style unusual names", () => {
    const item = parseFullName("Unusual Burning Flames Team Captain");
    assert.deepEqual(pick(item, ["quality", "elevated", "effectId", "baseName"]), { quality: 5, elevated: false, effectId: 13, baseName: "Team Captain" });
});

test("parses killstreak, australium, festivized and craftability", () => {
    const item = parseFullName("Non-Craftable Strange Festivized Professional Killstreak Australium Rocket Launcher");
    assert.deepEqual(
        pick(item, ["quality", "elevated", "craftable", "festivized", "killstreak", "australium", "baseName"]),
        { quality: 11, elevated: false, craftable: false, festivized: true, killstreak: 3, australium: true, baseName: "Rocket Launcher" },
    );
});

test("weapon effect words do not eat item names", () => {
    assert.equal(parseFullName("Hot Dogger").effectId, null);
    assert.equal(parseFullName("Unusual Hot Rocket Launcher").effectId, 701);
});

test("parses skins: wear and paintkit", () => {
    const item = parseFullName("Strange Red Rock Roscoe Pistol (Factory New)");
    assert.deepEqual(pick(item, ["quality", "wear", "paintkit", "paintkitName"]), { quality: 11, wear: 1, paintkit: 0, paintkitName: "Red Rock Roscoe" });
});

test("proper names keep The for display, base name drops it", () => {
    const item = parseFullName("The Team Captain");
    assert.equal(item.baseName, "Team Captain");
    assert.equal(marketName(item), "The Team Captain");
    assert.equal(bptfName({ ...item, quality: 3 }), "Vintage Team Captain");
});

test("SKU round trip", () => {
    for (const sku of ["378;5;u13", "378;5;u13;strange", "205;11;australium;kt-3", "15013;11;w1;pk0;kt-3", "5021;6", "30998;6;uncraftable", "200;6;festive", "6526;6;kt-3;td-205", "20003;6;kt-3;td-205;od-6526;oq-6"]) {
        assert.equal(toSku(parseSku(sku)), sku);
    }
});

test("item from a backpack.tf stats header dataset", () => {
    const item = itemFromBptfDataset({ defindex: "378", quality: "5", quality_elevated: "11", effect_id: "13", effect_name: "Burning Flames", craftable: "1", name: "Team Captain" }, "Strange Burning Flames Team Captain");
    assert.equal(toSku(item), "378;5;u13;strange");
    assert.equal(bptfName(item), "Strange Burning Flames Team Captain");
});

test("site links", () => {
    const unusual = parseSku("378;5;u13");
    unusual.baseName = "Team Captain";
    assert.equal(SITES.marketplace.url(unusual), "https://marketplace.tf/items/tf2/378;5;u13");
    assert.equal(SITES.stn.url(unusual), "https://stntrading.eu/item/tf2/Unusual+Burning+Flames+Team+Captain");
    assert.equal(SITES.mannco.url(unusual), "https://mannco.store/item/440-burning-flames-unusual-team-captain");
    assert.equal(SITES.bptf.url(unusual), "https://backpack.tf/stats/Unusual/Team%20Captain/Tradable/Craftable/13");
    assert.equal(SITES.snapshots.url(unusual), "https://next.backpack.tf/classifieds/snapshots/Burning%20Flames%20Team%20Captain");

    const captain = parseFullName("The Team Captain");
    assert.equal(SITES.mannco.url(captain), "https://mannco.store/item/440-the-team-captain");
    assert.equal(SITES.stn.url(captain), "https://stntrading.eu/item/tf2/The+Team+Captain");

    const tyrant = parseFullName("Vintage Tyrant's Helm");
    assert.equal(SITES.mannco.url(tyrant), "https://mannco.store/item/440-vintage-tyrants-helm");

    const skin = parseFullName("Red Rock Roscoe Pistol (Factory New)");
    assert.equal(SITES.mannco.url(skin), "https://mannco.store/item/440-red-rock-roscoe-pistol-factory-new");
    assert.equal(SITES.bptf.url(skin), "https://backpack.tf/stats/Decorated%20Weapon/Red%20Rock%20Roscoe%20%7C%20Pistol%20(Factory%20New)/Tradable/Craftable");

    const ks = parseFullName("Strange Professional Killstreak Australium Rocket Launcher");
    assert.equal(SITES.bptf.url(ks), "https://backpack.tf/stats/Strange/Professional%20Killstreak%20Australium%20Rocket%20Launcher/Tradable/Craftable");
    assert.equal(slugify("Taunt: The Schadenfreude"), "taunt-the-schadenfreude");
});

test("collections and grades", () => {
    assert.deepEqual(collectionInfo({ defindex: 15013 }), { collection: "Concealed Killer Collection", grade: "Elite", gradeColor: "#eb4b4b" });
    assert.equal(collectionInfo({ defindex: 30743 }).collection, "Tough Break Cosmetics Collection");
    assert.equal(collectionInfo({ defindex: 5021 }), null);
    // War paint by paintkit, when the defindex itself is not in a collection.
    assert.equal(collectionInfo({ defindex: 1, paintkit: 0 }).collection, "Concealed Killer Collection");
});

test("backpack.tf skin page dataset", () => {
    const ds = { defindex: "23", quality: "15", craftable: "1", base_name: "Pistol", name: "Red Rock Roscoe | Pistol (Factory New)", paint_kit: "Red Rock Roscoe", wear_tier: "Factory New" };
    const item = itemFromBptfDataset(ds, "Red Rock Roscoe Pistol (Factory New)");
    assert.equal(item.paintkit, 0);
    assert.equal(item.wear, 1);
    assert.equal(toSku(item), "23;15;w1;pk0");
    assert.equal(SITES.bptf.url(item), "https://backpack.tf/stats/Decorated%20Weapon/Red%20Rock%20Roscoe%20%7C%20Pistol%20(Factory%20New)/Tradable/Craftable");
});
