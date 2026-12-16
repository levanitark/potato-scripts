// Keeps several trade offer tabs opened at once from offering the same keys/metal/items.
//
// Each tab loads inventories in parallel, then takes a cross-tab lock before it picks items
// and holds it until the offer is sent. Inside the lock it excludes:
//   - items in our pending sent offers, per the Steam Web API (needs a key), and
//   - items this browser offered recently, from a localStorage list, which covers the
//     seconds before the API shows a new offer, and everything when there is no key.

const LOCK_NAME = "one-click-offer:build-and-send";
const LOCK_WAIT_MS = 90e3;
const STORAGE_KEY = "one-click-offer:reserved-assets";

// With a key the API soon lists the offer, so the local list only bridges that gap and a declined
// offer's items come free quickly. Without a key the list is all there is, so keep it longer.
export const RESERVE_TTL_WITH_API_MS = 3 * 60e3;
export const RESERVE_TTL_WITHOUT_API_MS = 30 * 60e3;

// States whose items_to_give are still tied up: Active, Countered, CreatedNeedsConfirmation.
const PENDING_OFFER_STATES = [2, 4, 9];
const GET_TRADE_OFFERS = "https://api.steampowered.com/IEconService/GetTradeOffers/v1/";

let releaseLock = null;

export async function acquireOfferLock() {
    if (!globalThis.navigator?.locks) return;
    try {
        await new Promise((acquired, failed) => {
            navigator.locks.request(LOCK_NAME, { signal: AbortSignal.timeout(LOCK_WAIT_MS) }, () => {
                acquired();
                return new Promise(release => { releaseLock = release; });
            }).catch(failed);
        });
    } catch (err) {
        console.warn("[pending-items]: Gave up waiting for other tabs, building the offer anyway:", err);
    }
}

export function releaseOfferLock() {
    releaseLock?.();
    releaseLock = null;
}

export async function fetchPendingAssetIds(apiKey) {
    const ids = new Set();
    if (!apiKey || apiKey === "Null") return ids;
    const params = new URLSearchParams({ key: apiKey, get_sent_offers: 1, active_only: 1 });
    try {
        const response = await fetch(GET_TRADE_OFFERS + "?" + params);
        if (!response.ok) throw new Error(`Status ${response.status}`);
        const data = await response.json();
        for (const offer of data.response?.trade_offers_sent ?? []) {
            if (!PENDING_OFFER_STATES.includes(offer.trade_offer_state)) continue;
            for (const item of offer.items_to_give ?? []) ids.add(String(item.assetid));
        }
    } catch (err) {
        console.error("[SteamAPI/GetTradeOffers]: Error:", err);
    }
    return ids;
}

function readReserved(storage) {
    try {
        return JSON.parse(storage.getItem(STORAGE_KEY)) ?? {};
    } catch {
        return {};
    }
}

export function getReservedAssetIds(ttlMs, storage = localStorage, now = Date.now()) {
    const reserved = readReserved(storage);
    const fresh = Object.fromEntries(Object.entries(reserved).filter(([, at]) => now - at < ttlMs));
    storage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return new Set(Object.keys(fresh));
}

export function reserveAssetIds(ids, storage = localStorage, now = Date.now()) {
    const reserved = readReserved(storage);
    for (const id of ids) reserved[String(id)] = now;
    storage.setItem(STORAGE_KEY, JSON.stringify(reserved));
}
