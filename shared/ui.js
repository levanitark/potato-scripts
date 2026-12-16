// UI pieces shared by several scripts.

import { el, addStyle } from "./dom-utils.js";

const CSS = `
.potato-collection {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin-top: 4px;
    font-size: 12px;
    line-height: 1.4;
}
.potato-collection .potato-collection-name {
    color: #c8c8c8;
}
.potato-collection .potato-grade {
    padding: 0 6px;
    border-radius: 3px;
    border: 1px solid currentColor;
    font-weight: bold;
    background: rgba(0, 0, 0, 0.25);
}
`;

// "Concealed Killer Collection  [Elite Grade]", or null when nothing is known.
export function collectionBadge(info) {
    if (!info || (!info.collection && !info.grade)) return null;
    addStyle(CSS, "potato-ui-collection");
    return el("div", { className: "potato-collection", title: "Collection and grade (Potato)" },
        info.collection && el("span", { className: "potato-collection-name" }, "\u{1F4E6} ", info.collection),
        info.grade && el("span", { className: "potato-grade", style: { color: info.gradeColor, "--potato-grade-color": info.gradeColor } }, `${info.grade} Grade`),
    );
}
