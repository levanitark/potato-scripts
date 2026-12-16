// Buttons next to backpack.tf's own price boxes, styled like them.

import { el } from "../../../shared/dom-utils.js";
import { SITES } from "../../../shared/site-links.js";

export const SITE_KEYS = ["marketplace", "stn", "mannco", "gladiator", "snapshots", "archivist"];
const HIDDEN_KEY = "hidden_sites";
const CONTAINER_ID = "potato-site-links";

export function hiddenSites() {
    return new Set(GM_getValue(HIDDEN_KEY, []));
}

function hasNativeBox(siteName) {
    return [...document.querySelectorAll(".price-boxes > .price-box")].some(box =>
        `${box.title} ${box.dataset.originalTitle ?? ""}`.includes(siteName));
}

function siteButton({ name, icon }, url) {
    return el("a", { className: "price-box potato-site-link", href: url, target: "_blank", rel: "noopener", title: `View on ${name}` },
        el("div", { className: "icon" }, el("img", { src: icon, alt: "", loading: "lazy" })),
        el("div", { className: "text" },
            el("div", { className: "value potato-site-caption" }, "View on"),
            el("div", { className: "subtitle potato-site-name" }, name.replace(/\.(store|tf)$/, "")),
        ),
    );
}

export function renderSiteLinks(item) {
    const priceBoxes = document.querySelector(".price-boxes");
    if (!priceBoxes) return;
    document.getElementById(CONTAINER_ID)?.remove();
    const hidden = hiddenSites();
    const buttons = SITE_KEYS
        .filter(key => !hidden.has(key))
        .filter(key => !(key === "marketplace" && hasNativeBox("Marketplace")))
        .map(key => {
            const url = SITES[key].url(item);
            return url && siteButton(SITES[key], url);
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
