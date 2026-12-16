// Shows how many keys / ref / rec / scrap each side has on a trade offer page, and how many
// are in the offer, from the inventories Steam's own page script has already loaded.

import { awaitDocumentReady, waitFor } from "../../../shared/dom-utils.js";

const CURRENCIES = {
    "Mann Co. Supply Crate Key": "keys",
    "Refined Metal": "ref",
    "Reclaimed Metal": "rec",
    "Scrap Metal": "scrap",
};

const PANEL_ID = "oco-currency-balance";
const REFRESH_SECONDS = 1;

export function countCurrency(items) {
    const counts = { keys: 0, ref: 0, rec: 0, scrap: 0 };
    for (const item of items) {
        const kind = CURRENCIES[item?.market_hash_name];
        if (kind) counts[kind]++;
    }
    return counts;
}

export const COLUMNS = [
    { kind: "keys", icon: "\u{1F511}", label: "Keys" },
    { kind: "ref", icon: "\u{1F947}", label: "Ref" },
    { kind: "rec", icon: "\u{1F948}", label: "Rec" },
    { kind: "scrap", icon: "\u{1F949}", label: "Scrap" },
];

// The items one side has put into the offer, looked up in that side's TF2 inventory.
export function offerItems(tradeStatus, side, rgInventory) {
    const assets = tradeStatus?.[side]?.assets ?? [];
    return assets
        .filter(asset => String(asset.appid) === "440" && String(asset.contextid) === "2")
        .map(asset => rgInventory?.[asset.assetid])
        .filter(Boolean);
}

function pageGlobal(read) {
    try {
        return read();
    } catch {
        return undefined; // not defined on this page (yet)
    }
}

function tf2Inventory(user) {
    return user?.rgContexts?.["440"]?.["2"]?.inventory?.rgInventory;
}

// One row per side, plus an "in offer" row under it when that side has put currency in.
export function balanceRows(you, them, tradeStatus) {
    const rows = [];
    for (const [label, rgInventory, side] of [["You", you, "me"], ["Them", them, "them"]]) {
        if (!rgInventory) {
            rows.push({ label, loading: true });
            continue;
        }
        rows.push({ label, counts: countCurrency(Object.values(rgInventory)) });
        const inOffer = countCurrency(offerItems(tradeStatus, side, rgInventory));
        if (Object.values(inOffer).some(n => n > 0)) rows.push({ label: "in offer", counts: inOffer, sub: true });
    }
    return rows;
}

function cell(tag, text, style = {}) {
    const el = document.createElement(tag);
    el.textContent = text;
    Object.assign(el.style, { padding: "3px 6px", textAlign: "center" }, style);
    return el;
}

function renderTable(rows) {
    const table = document.createElement("table");
    Object.assign(table.style, { width: "100%", borderCollapse: "collapse", tableLayout: "fixed" });

    const head = table.insertRow();
    head.appendChild(cell("th", "", { width: "22%" }));
    for (const { icon, label } of COLUMNS) {
        head.appendChild(cell("th", `${icon} ${label}`, {
            color: "#8f98a0", fontWeight: "normal", borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
        }));
    }

    for (const row of rows) {
        const tr = table.insertRow();
        const labelStyle = row.sub
            ? { textAlign: "right", color: "#8f98a0", fontSize: "11px" }
            : { textAlign: "left", fontWeight: "bold" };
        tr.appendChild(cell("td", row.label, labelStyle));
        if (row.loading) {
            tr.appendChild(cell("td", "loading TF2 inventory\u2026", { color: "#8f98a0" })).colSpan = COLUMNS.length;
            continue;
        }
        for (const { kind } of COLUMNS) {
            tr.appendChild(cell("td", String(row.counts[kind]), row.sub
                ? { color: "#a4d007", fontSize: "11px" }
                : { color: "#ffffff", fontSize: "14px", fontWeight: "bold" }));
        }
    }
    return table;
}

function createPanel() {
    const panel = document.createElement("div");
    panel.id = PANEL_ID;
    Object.assign(panel.style, {
        color: "#ebebeb",
        background: "rgba(0, 0, 0, 0.35)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "3px",
        padding: "4px 6px",
        margin: "8px 0",
        fontSize: "12px",
        boxSizing: "border-box",
        width: "100%",
    });
    // Full width of the inventory column, just above the game selector.
    const appSelect = document.getElementById("appselect");
    const filter = document.querySelector("div.filter_ctn");
    if (appSelect) {
        appSelect.before(panel);
    } else if (filter) {
        filter.before(panel);
    } else {
        Object.assign(panel.style, { position: "fixed", left: "10px", bottom: "10px", zIndex: 9999, width: "360px", margin: "0" });
        document.body.appendChild(panel);
    }
    return panel;
}

export async function showCurrencyBalance({ loadInventories }) {
    await awaitDocumentReady();

    // The page only loads TF2 inventories once you open them; load both up front so the totals
    // show straight away. One-click offer pages load them already (see inventory.js).
    if (loadInventories) {
        let you;
        for (let tries = 0; tries < 30 && !(you = pageGlobal(() => UserYou))?.rgContexts?.["440"]; tries++) {
            await waitFor(0.5);
        }
        if (!you?.rgContexts?.["440"]) return; // no TF2 inventory on this page
        try {
            if (!tf2Inventory(you)) you.getInventory(440, 2);
            const them = pageGlobal(() => UserThem);
            if (them && !tf2Inventory(them)) them.LoadForeignAppContextData(pageGlobal(() => g_ulTradePartnerSteamID), 440, 2);
        } catch (err) {
            console.warn("[currency-balance]: Could not request TF2 inventories:", err);
        }
    }

    const panel = createPanel();
    let lastRows = "";
    while (document.getElementById(PANEL_ID)) {
        const rows = balanceRows(
            tf2Inventory(pageGlobal(() => UserYou)),
            tf2Inventory(pageGlobal(() => UserThem)),
            pageGlobal(() => g_rgCurrentTradeStatus),
        );
        const key = JSON.stringify(rows);
        if (key !== lastRows) {
            lastRows = key;
            panel.replaceChildren(renderTable(rows));
        }
        await waitFor(REFRESH_SECONDS);
    }
}
