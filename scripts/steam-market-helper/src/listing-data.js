// Listing data for Steam's React market pages. The page no longer exposes g_rgListingInfo /
// g_rgAssets, so listings are collected from:
//   1. the server-rendered query cache (SSR.renderContext.queryData, "market_item_search"), and
//   2. every later /market/actions?q=QueryListingsForItem response, by wrapping the page's fetch.
// Both have the same shape: { listings: [{ listingid, asset, description, unPrice, unFee, eCurrency }] }.

const pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
const listings = new Map(); // listingid → listing
const listeners = new Set();

function ingest(page) {
    let added = false;
    for (const listing of page?.listings ?? []) {
        if (!listing?.listingid) continue;
        listings.set(String(listing.listingid), listing);
        added = true;
    }
    if (added) listeners.forEach(fn => fn());
}

export function readServerData() {
    try {
        const data = JSON.parse(pageWindow.SSR?.renderContext?.queryData ?? "null");
        for (const query of data?.queries ?? []) {
            if (query.queryKey?.[0] === "market_item_search") query.state?.data?.pages?.forEach(ingest);
        }
        return data;
    } catch (err) {
        console.warn("[Potato Market] could not read the page's data:", err);
        return null;
    }
}

// Wallet currency formatting from the page ("₴" suffix, "," decimals...).
export function currencyConfig() {
    try {
        for (const entry of Object.values(pageWindow.SSR?.loaderData ?? {})) {
            const currency = JSON.parse(entry)?.filterConfig?.currency;
            if (currency) return currency;
        }
    } catch {
        // fall through
    }
    return null;
}

export function walletCurrencyId() {
    return currencyConfig()?.eCurrency ?? 1;
}

export function hookFetch() {
    const originalFetch = pageWindow.fetch;
    if (!originalFetch || originalFetch.__potato) return;
    const wrapped = function (input, init) {
        const promise = originalFetch.apply(this, arguments);
        // Steam passes a URL object; others pass a string or a Request.
        const url = typeof input === "string" ? input : input?.href ?? input?.url ?? String(input ?? "");
        if (url.includes("QueryListingsForItem")) {
            promise.then(res => res.clone().json()).then(body => ingest(body?.data ?? body)).catch(() => {});
        }
        return promise;
    };
    wrapped.__potato = true;
    pageWindow.fetch = typeof exportFunction === "function" ? exportFunction(wrapped, pageWindow) : wrapped;
}

export function getListing(listingId) {
    return listings.get(String(listingId)) ?? null;
}

export function onListings(fn) {
    listeners.add(fn);
}

// Buyer price (what the buyer pays, fees included) in the wallet currency's major unit.
export function buyerPrice(listing) {
    const cents = Number(listing.unPrice ?? 0) + Number(listing.unFee ?? 0);
    return cents / 100;
}

export function descriptionLines(listing) {
    return (listing?.description?.descriptions ?? []).map(d => String(d.value ?? "")).filter(Boolean);
}
