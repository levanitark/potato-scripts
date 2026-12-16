import { awaitDocumentReady, throwError } from "../common/dom-utils.js";
import { config } from "../common/config.js";
import { interceptInventoryRequest, getInventories } from "./inventory.js";
import { normalizeName, toTradeOfferItem, sendOffer } from "./trade-offer.js";
import { toCurrencyTypes, pickCurrency } from "./currency.js";
import { DEBUG, alert_partial_offer } from "../common/constants.js";
import { OfferError, OfferStatus } from "../common/enums.js";
import { set_offer_status, set_offer_count } from "./offer-status.js";
import {
    acquireOfferLock, releaseOfferLock, fetchPendingAssetIds, getReservedAssetIds, reserveAssetIds,
    RESERVE_TTL_WITH_API_MS, RESERVE_TTL_WITHOUT_API_MS
} from "./pending-items.js";

export async function run() {
    try {
        await buildAndSendOffer();
    } finally {
        releaseOfferLock();
    }
}

async function buildAndSendOffer() {
    const params = new URLSearchParams(location.search);
    if (!params.has("tscript_price")) return;

    set_offer_status(OfferStatus.STARTED);
    interceptInventoryRequest();
    await awaitDocumentReady();

    let itemsToGive = [];
    let itemsToReceive = [];
    let sentCount = 0; // listed items only, never the keys/metal added to balance

    set_offer_status(OfferStatus.LOADING_INVENTORIES);
    let [ourInventory, theirInventory] = await getInventories();
    set_offer_status(OfferStatus.BUILDING_OFFER);
    window.our_inv = ourInventory;
    window.their_inv = theirInventory;

    // One tab at a time from here until the offer is sent, so tabs opened together
    // don't offer the same items. See pending-items.js.
    await acquireOfferLock();
    const hasApiKey = Boolean(config.SteamAPI && config.SteamAPI !== "Null");
    const pendingAssetIds = await fetchPendingAssetIds(config.SteamAPI);
    for (const id of getReservedAssetIds(hasApiKey ? RESERVE_TTL_WITH_API_MS : RESERVE_TTL_WITHOUT_API_MS)) {
        pendingAssetIds.add(id);
    }
    console.log(`[pending-items]: excluding ${pendingAssetIds.size} items already in offers` + (hasApiKey ? "" : " (no Steam API key: this browser's recent offers only)"));

    let ourFilteredInventory = (ourInventory.filter(item => !pendingAssetIds.has(String(item.id)))).map(item => ({
        ...item,
        name: normalizeName(item.name)
    }));
    // tscript_name is in next.backpack.tf style, while Steam says e.g. "Non-Craftable The Festivizer"
    theirInventory = theirInventory.map(item => ({ ...item, name: normalizeName(item.name) }));

    if (!params.has("tscript_id")) {
        // normalized like the inventories: classic backpack.tf sends "The Head Prize", Steam's name loses the "The"
        const neededItemName = normalizeName(decodeURIComponent(decodeURIComponent(params.get("tscript_name"))).replace("u0023", "#"));
        const currencyString = params.get("tscript_price");
        const requestedCount = parseInt(params.get("tscript_count") || "1", 10);
        const strangeParts = params.get("tscript_strangeParts")?.split(',').filter(Boolean) || [];

        console.groupCollapsed("[Buy Order]: Request: ");
        console.table({
            itemName: neededItemName,
            currency: currencyString,
            count: requestedCount,
            strangeParts: strangeParts
        });
        console.groupEnd();
        const neededItems = [];

        DEBUG && console.log("[Buy Order]: ourFilteredInventory: ", ourFilteredInventory);

        let itemsByName = ourFilteredInventory.filter(item => item.name === neededItemName);
        if (strangeParts && strangeParts.length > 0) {
            itemsByName = itemsByName.filter(item => {
                const myItemParts = item.tags?.strangeParts;

                if (!myItemParts || myItemParts.length === 0) {
                    return false;
                }
                return strangeParts.every(neededPart => {
                    return myItemParts.some(myPart => myPart.includes(neededPart));
                });
            });
        }

        console.log("[Buy Order]: itemsByName: ", itemsByName);
        for (let i = 0; i < requestedCount; i++) {
            if (i < itemsByName.length) {
                neededItems.push(itemsByName[i]);
            }
        }

        if (neededItems.length === 0) return throwError(OfferError.ITEM_NOT_FOUND, "[Buy Order]: Could not find item in your inventory.");

        let actualCount = neededItems.length;
        if (requestedCount == actualCount) {
            console.log(`[Buy Order]: Requested ${requestedCount}, Found ${actualCount}`);
        } else {
            console.warn(`[Buy Order]: Requested ${requestedCount} != Found ${actualCount}`)
        }  

        while (actualCount >= 1) {
            console.log(`[Buy Order]: Trying to buy ${actualCount} items`);
            const tempItemsToGive = [];
            for (const item of neededItems) {
                tempItemsToGive.push(toTradeOfferItem(item.id));
            }

            const currencies = toCurrencyTypes(currencyString, actualCount, "down"); // they pay: round down
            const [theirCurrency, change] = pickCurrency(theirInventory, ...currencies);

            if (change.find(c => c !== 0)) {
                const changePick = pickCurrency(ourFilteredInventory, 0, ...change, true);
                // null: we can't give that change at all, so retry with one item less like an unbalanced change
                if (!changePick || changePick[1].find(c => c !== 0)) {
                    actualCount--;
                    // Remove one item to try new balance
                    for (let i = 0; i < neededItems.length; i++) {
                        neededItems.splice(i, 1);
                        break;
                    }
                    continue;
                }
                for (const c of changePick[0]) tempItemsToGive.push(toTradeOfferItem(c.id));
            }
            console.warn(`[Buy Order]: Actual count balanced items: ${actualCount}`);
            itemsToGive = tempItemsToGive;
            for (const c of theirCurrency) itemsToReceive.push(toTradeOfferItem(c.id));
            break;
        }

        if (actualCount === 0) return throwError(OfferError.CANNOT_BALANCE, "[Buy Order]: Could not balance currencies.");
        sentCount = actualCount;
        if (alert_partial_offer && actualCount < requestedCount) window.alert(`[One-Click-Offer]: Only ${actualCount} of ${requestedCount} items could be added (not enough items, or the currency could not be balanced).`);

    } else {
        const itemId = params.get("tscript_id");
        const itemName = normalizeName(decodeURIComponent(decodeURIComponent(params.get("tscript_name"))).replace("u0023", "#"));
        const currencyString = params.get("tscript_price");
        const requestedCount = parseInt(params.get("tscript_count") || "1", 10);
        const strangeParts = params.get("tscript_strangeParts")?.split(',').filter(Boolean) || [];

        console.groupCollapsed("[Sell Order]: Request: ");
        console.table({
            itemId: itemId,
            itemName: itemName,
            currency: currencyString,
            count: requestedCount,
            strangeParts: strangeParts
        });
        console.groupEnd();
        const neededItems = [];

        const itemById = theirInventory.find(item => item.id === itemId);
        if (itemById) neededItems.push(itemById);

        DEBUG && console.log("[Sell Order]: theirInventory: ", theirInventory.filter(item => item.name));
        let itemsByName = theirInventory.filter(item => item.name === itemName && item.id !== itemId);

        if (strangeParts && strangeParts.length > 0) {
            itemsByName = itemsByName.filter(item => {
                const myItemParts = item.tags?.strangeParts;

                if (!myItemParts || myItemParts.length === 0) {
                    return false;
                }

                return strangeParts.every(neededPart => {
                    return myItemParts.some(myPart => myPart.includes(neededPart));
                });
            });
        }

        for (let i = 0; i < requestedCount - 1; i++) {
            if (i < itemsByName.length) {
                neededItems.push(itemsByName[i]);
            }
        }

        if (neededItems.length === 0) return throwError(OfferError.ITEM_SOLD, "[Sell Order]: Item(-s) has already been sold.");

        let actualCount = neededItems.length;
        if (actualCount == requestedCount) {
             console.log(`[Sell Order]: Requested ${requestedCount}, Found ${actualCount}`);
        } else {
             console.warn(`[Sell Order]: Requested ${requestedCount} != Found ${actualCount}`);
        }

        while (actualCount >= 1) {
            console.log(`[Sell Order]: Trying to buy ${actualCount} items`);

            const tempItemsToReceive = [];
            for (const item of neededItems) {
                tempItemsToReceive.push(toTradeOfferItem(item.id));
            }

            console.log("[Sell Order]: Items to receive: ", tempItemsToReceive);

            const totalPrice = toCurrencyTypes(decodeURIComponent(decodeURIComponent(currencyString)), actualCount, "up"); // we pay: round up

            console.log(`[Sell Order]: Total price for ${actualCount} items: ${totalPrice}`);

            const [ourCurrency, change] = pickCurrency(ourFilteredInventory, ...totalPrice);

            if (change.find(c => c !== 0)) {
                const changePick = pickCurrency(theirInventory, 0, ...change, true);
                console.log("[Post_pickCurrency]: change 2 " + changePick?.[1]);
                // null: they can't give that change at all, so retry with one item less like an unbalanced change
                if (!changePick || changePick[1].find(c => c !== 0)) {
                    actualCount--;
                    // Remove one item to try new balance
                    for (let i = 0; i < neededItems.length; i++) {
                        if (neededItems[i].id !== itemId) {
                            neededItems.splice(i, 1);
                            break;
                        }
                    }
                    continue;
                }
                for (let c of changePick[0]) tempItemsToReceive.push(toTradeOfferItem(c.id));
            }
            console.warn(`[Sell Order]: Actual count balanced items: ${actualCount}`);
            itemsToReceive = tempItemsToReceive;

            for (const currency_item of ourCurrency) {
                itemsToGive.push(toTradeOfferItem(currency_item.id));
            }
            break;
        }

        if (actualCount === 0) return throwError(OfferError.CANNOT_BALANCE, "[Sell Order]: Could not balance currencies.");
        sentCount = actualCount;
        if (alert_partial_offer && actualCount < requestedCount) window.alert(`[One-Click-Offer]: Only ${actualCount} of ${requestedCount} items could be added (not enough items, or the currency could not be balanced).`);

    }

    set_offer_status(OfferStatus.SENDING);
    const offerId = await sendOffer(itemsToGive, itemsToReceive);
    if (offerId) {
        reserveAssetIds(itemsToGive.map(item => item.assetid));
        set_offer_count(sentCount);
        set_offer_status(OfferStatus.SENT);
        console.log("[One-Click-Offer/Final]: Success");
    }
    if (offerId && !DEBUG) window.close();
}
