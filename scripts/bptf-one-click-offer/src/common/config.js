// Mutable runtime configuration backed by Tampermonkey/Greasemonkey storage (GM_getValue/GM_setValue).
// Kept as a single object (rather than separate `let` exports) so that every module which imports
// `config` observes updates made by any other module (e.g. after a user fills in a prompt()).
// Keys from secrets.local.json (gitignored) are baked into the local build as fallbacks;
// a value saved in the settings panel takes precedence.
const localSecrets = typeof __LOCAL_SECRETS__ !== "undefined" ? __LOCAL_SECRETS__ : {};

export const config = {
    SteamAPI: GM_getValue("SteamAPI", "") || localSecrets.SteamAPI || "",
    BackpackTF_API: GM_getValue("BackpackTF_API", "") || localSecrets.BackpackTF_API || "",
    BackpackTF_TOKEN: GM_getValue("BackpackTF_TOKEN", "") || localSecrets.BackpackTF_TOKEN || ""
};

export let internal_request_sent = false;

export function setInternalRequestSent(value) {
    internal_request_sent = value;
}
