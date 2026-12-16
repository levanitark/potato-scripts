// Buttons next to backpack.tf's own price boxes, styled like them.

import { el } from "../../../shared/dom-utils.js";
import { SITES } from "../../../shared/site-links.js";
import { cached, gmJson } from "../../../shared/gm.js";

export const SITE_KEYS = ["scm", "marketplace", "stn", "mannco", "gladiator", "snapshots", "archivist"];
// backpack.tf shows its own box for these sites on some pages; we add ours only when it doesn't.
const NATIVE_BOX_TITLES = { scm: "Steam Community Market", marketplace: "Marketplace.tf" };
const HIDDEN_KEY = "hidden_sites";
const CONTAINER_ID = "potato-site-links";

export function hiddenSites() {
    return new Set(GM_getValue(HIDDEN_KEY, []));
}

function hasNativeBox(key) {
    const title = NATIVE_BOX_TITLES[key];
    return Boolean(title) && [...document.querySelectorAll(".price-boxes > .price-box:not(.potato-site-link)")].some(box =>
        `${box.title} ${box.dataset.originalTitle ?? ""}`.includes(title));
}

function siteButton({ name, icon }, url) {
    return el("a", { className: "price-box potato-site-link", href: url, target: "_blank", rel: "noopener", title: `View on ${name}` },
        el("div", { className: "icon" }, el("img", { src: icon, alt: "", loading: "lazy" })),
        el("div", { className: "text" },
            el("div", { className: "value potato-site-caption" }, "View on"),
            el("div", { className: "subtitle potato-site-name" }, name.replace(/\.(store|tf)$/, "").replace(/^Steam /, "")),
        ),
    );
}

// Steam's lowest price and recent sales for our Steam Market button, like backpack.tf's own box.
// priceoverview answers {"success":true} with no price when nothing is listed or sold.
async function fillSteamPrice(button, url) {
    const name = decodeURIComponent(url.split("/").pop());
    const caption = button.querySelector(".potato-site-caption");
    const subtitle = button.querySelector(".potato-site-name");
    try {
        const data = await cached(`scm_price_${name}`, 60 * 60 * 1000, async () => {
            const res = await gmJson(`https://steamcommunity.com/market/priceoverview/?appid=440&currency=1&market_hash_name=${encodeURIComponent(name)}`);
            if (res?.success !== true) throw new Error("Steam price not available (rate limited?)"); // don't cache
            return res;
        });
        if (data?.lowest_price || data?.median_price) {
            caption.textContent = data.volume ? `${data.volume} sold recently` : "no recent sales";
            subtitle.textContent = data.lowest_price ?? data.median_price;
            button.title = `Steam Community Market: lowest ${data.lowest_price ?? "-"}, median ${data.median_price ?? "-"}`;
        } else {
            caption.textContent = "none listed";
            button.classList.add("is-empty");
            button.title = "Nothing listed or sold on the Steam Community Market right now";
        }
    } catch {
        // keep the plain "View on Market" button
    }
}

export function renderSiteLinks(item) {
    const priceBoxes = document.querySelector(".price-boxes");
    if (!priceBoxes) return;
    document.getElementById(CONTAINER_ID)?.remove();
    const hidden = hiddenSites();
    const buttons = SITE_KEYS
        .filter(key => !hidden.has(key))
        .filter(key => !hasNativeBox(key))
        .map(key => {
            const url = SITES[key].url(item);
            if (!url) return null;
            const button = siteButton(SITES[key], url);
            if (key === "scm") fillSteamPrice(button, url);
            return button;
        })
        .filter(Boolean);
    const settings = el("button", { type: "button", className: "price-box potato-site-settings", title: "Choose which site buttons to show", onclick: () => openSiteSettings(() => renderSiteLinks(item)) },
        el("i", { className: "fa fa-cog" }));
    priceBoxes.append(el("div", { id: CONTAINER_ID, className: "potato-site-links" }, ...buttons, settings));
}

export function openSiteSettings(onChange) {
    if (document.querySelector(".potato-site-settings-panel")) return;
    const hidden = hiddenSites();
    const close = () => panel.remove();
    const panel = el("div", { className: "potato-site-settings-panel" },
        el("div", { className: "potato-panel-title" }, "\u{1F954} Site buttons"),
        ...SITE_KEYS.map(key => el("label", {},
            el("input", {
                type: "checkbox",
                checked: !hidden.has(key),
                onchange: event => {
                    if (event.target.checked) hidden.delete(key);
                    else hidden.add(key);
                    GM_setValue(HIDDEN_KEY, [...hidden]);
                    onChange();
                },
            }),
            " ", SITES[key].name,
        )),
        el("button", { type: "button", className: "btn btn-default btn-xs", onclick: close }, "Close"),
    );
    document.body.append(panel);
}
