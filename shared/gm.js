// Tampermonkey helpers: cross-site requests as promises, storage, and a TTL cache on top of it.
// Each script has its own GM storage, so keys only need to be unique within a script.

export function gmRequest(url, { method = "GET", headers, data, timeout = 15000, responseType } = {}) {
    return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
            method,
            url,
            headers,
            data,
            timeout,
            responseType,
            onload: res => {
                if (res.status >= 200 && res.status < 300) resolve(res);
                else reject(new Error(`HTTP ${res.status} for ${url}`));
            },
            onerror: () => reject(new Error(`Request failed: ${url}`)),
            ontimeout: () => reject(new Error(`Request timed out: ${url}`)),
        });
    });
}

export async function gmJson(url, options) {
    const res = await gmRequest(url, options);
    return typeof res.response === "object" && res.response !== null && options?.responseType === "json"
        ? res.response
        : JSON.parse(res.responseText);
}

export async function gmText(url, options) {
    return (await gmRequest(url, options)).responseText;
}

export const storage = {
    get: (key, fallback) => GM_getValue(key, fallback),
    set: (key, value) => GM_setValue(key, value),
    toggle(key, fallback = false) {
        const next = !GM_getValue(key, fallback);
        GM_setValue(key, next);
        return next;
    },
};

// Cached value with a time to live. `load` runs only when the stored copy is missing or stale.
export async function cached(key, ttlMs, load) {
    const entry = GM_getValue(key, null);
    if (entry && Date.now() - entry.at < ttlMs) return entry.value;
    try {
        const value = await load();
        GM_setValue(key, { at: Date.now(), value });
        return value;
    } catch (err) {
        if (entry) return entry.value; // stale beats nothing
        throw err;
    }
}

export function cacheAge(key) {
    const entry = GM_getValue(key, null);
    return entry ? Date.now() - entry.at : null;
}

export function clearCache(key) {
    GM_setValue(key, null);
}
