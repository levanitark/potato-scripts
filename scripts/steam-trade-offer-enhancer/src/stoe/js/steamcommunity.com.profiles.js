// Ported from Steam Trade Offer Enhancer by Julia Rose (MIT), https://github.com/juliarose/steam-trade-offer-enhancer
export const includes = [/^https?:\/\/steamcommunity\.com\/(?:id|profiles)\/[^\/]+(\/$|\?|$)/];

export function main({ addAttributesToHoverItems }) {
    const itemsList = document.getElementsByClassName('item_showcase_item');
    
    // add attributes to images - so easy!
    addAttributesToHoverItems(itemsList);
}