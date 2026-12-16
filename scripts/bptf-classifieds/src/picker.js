// Effect & quality picker: choose a quality (plus Strange and craftability) and, for Unusuals,
// an effect from a searchable list with effect images. Picking one opens that variant's page.

import { el } from "../../../shared/dom-utils.js";
import { SITES } from "../../../shared/site-links.js";
import { effectsOfType, qualityName, TRADABLE_QUALITIES } from "../../../shared/schema.js";
import { UNUSUAL, STRANGE } from "../../../shared/item.js";

const WEAPON_SLOTS = new Set(["primary", "secondary", "melee", "pda", "pda2", "building"]);

export function effectTypeFor(item, slot) {
    if (slot === "taunt" || /^Taunt:/i.test(item.baseName)) return "taunt";
    if (WEAPON_SLOTS.has(slot) || item.wear) return "weapon";
    return "cosmetic";
}

// Effect ids that backpack.tf lists for this item (it has a stats page for each).
function listedEffectIds() {
    const ids = new Set();
    for (const link of document.querySelectorAll(".stats-quality-list a[href]")) {
        const parts = new URL(link.getAttribute("href"), location.origin).pathname.split("/").filter(Boolean);
        if (parts.length >= 6 && /^\d+$/.test(parts[5])) ids.add(Number(parts[5]));
    }
    return ids;
}

export function particleImage(id) {
    return `/images/440/particles/${id}_94x94.png`;
}

export function renderPicker(item, dataset) {
    const header = document.querySelector(".stats-header");
    if (!header || item.wear) return; // skins have no effect/quality variants on /stats/

    const state = { ...item };
    const listed = listedEffectIds();
    const effects = effectsOfType(effectTypeFor(item, dataset.slot))
        .map(e => ({ ...e, listed: listed.has(e.id) }))
        .sort((a, b) => (b.listed - a.listed) || a.name.localeCompare(b.name));

    const go = () => {
        if (state.quality === UNUSUAL && !state.effectId) {
            openEffects();
            return;
        }
        const url = SITES.bptf.url(state);
        if (url && url !== location.href) location.href = url;
    };

    const quality = el("select", {
        className: "form-control input-sm",
        title: "Quality",
        onchange: () => {
            state.quality = Number(quality.value);
            if (state.quality !== UNUSUAL) {
                state.effectId = null;
                state.effectName = null;
            }
            if (state.quality === STRANGE) state.elevated = false;
            go();
        },
    }, ...TRADABLE_QUALITIES.map(id => el("option", { value: id, selected: id === item.quality }, qualityName(id))));

    const strange = el("label", { className: "potato-picker-check", title: "Strange as an extra quality (Strange Unusual, Strange Genuine…)" },
        el("input", {
            type: "checkbox",
            checked: item.elevated,
            onchange: event => {
                state.elevated = event.target.checked && state.quality !== STRANGE;
                go();
            },
        }), " Strange");

    const craftable = el("select", {
        className: "form-control input-sm",
        title: "Craftable",
        onchange: () => {
            state.craftable = craftable.value === "1";
            go();
        },
    }, el("option", { value: "1", selected: item.craftable }, "Craftable"), el("option", { value: "0", selected: !item.craftable }, "Non-Craftable"));

    // Effect search with a dropdown list.
    const search = el("input", {
        type: "search",
        className: "form-control input-sm potato-effect-search",
        placeholder: item.effectName ? `Effect: ${item.effectName}` : "Search effects…",
        onfocus: () => openEffects(),
        oninput: () => renderList(),
        onkeydown: event => {
            if (event.key === "Enter") list.querySelector(".potato-effect")?.click();
            if (event.key === "Escape") closeEffects();
        },
    });
    const list = el("div", { className: "potato-effect-list", hidden: true });
    const effectBox = el("div", { className: "potato-effect-picker" }, search, list);

    function renderList() {
        const query = search.value.trim().toLowerCase();
        const shown = effects.filter(e => !query || e.name.toLowerCase().includes(query));
        list.replaceChildren(...shown.map(effect => el("a", {
            className: "potato-effect" + (effect.id === item.effectId ? " is-current" : "") + (effect.listed ? " is-listed" : ""),
            href: SITES.bptf.url({ ...state, quality: UNUSUAL, effectId: effect.id, effectName: effect.name }) ?? "#",
            title: effect.listed ? `${effect.name} (#${effect.id}) — has a backpack.tf page` : `${effect.name} (#${effect.id})`,
        },
        el("img", { src: particleImage(effect.id), alt: "", loading: "lazy" }),
        el("span", {}, effect.name)),
        ));
        if (!shown.length) list.append(el("div", { className: "potato-effect-empty" }, "No effect matches."));
    }
    function openEffects() {
        if (!list.hidden) return;
        renderList();
        list.hidden = false;
        search.focus();
    }
    function closeEffects() {
        list.hidden = true;
    }
    document.addEventListener("click", event => {
        if (!effectBox.contains(event.target)) closeEffects();
    });

    const picker = el("div", { className: "potato-picker" },
        el("span", { className: "potato-picker-label" }, "\u{1F954} Go to:"),
        quality, strange, craftable, effectBox,
    );
    header.after(picker);
}
