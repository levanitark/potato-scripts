# Changelog

Each script has its own version (shown in Tampermonkey). Entries are grouped by date.

## 2026-12-17

### Steam Market Helper 1.2.3
- The backpack.tf `bp` sell / buy line now shows on every item, not only unusuals: Strange,
  Unique, Genuine, killstreak weapons and so on get one price for the page (from backpack.tf's
  snapshot of the item, cached 30 min). Unusuals keep their per-effect prices. Listing pages
  only: search results still show no `bp` line.

### Steam Market Helper 1.2.2
- The backpack.tf line is now sell / buy: `bp 6.43 / 6.00 keys` is the lowest sell listing, then
  the best buy order (the tooltip lists them in the same order).
- Strange Unusuals (e.g. Strange Unusual California Cap) get the line too, priced as Strange on
  backpack.tf, with their own any-effect orders. They always come from backpack.tf: the STN
  server doesn't keep them up to date.
- An effect the STN server has no listings for is looked up on backpack.tf instead.

### Steam Market Helper 1.2.1
- Fixed: the backpack.tf fallback showed `bp — / —` on every listing. backpack.tf's snapshot API
  wants the item's name ("Nuts n' Bolts Brain-Warming Wear"), not a numeric SKU.
- Fixed: Tampermonkey refused requests to your STN server. It now asks once ("Always allow
  domain"); the server's address is still never in the script.

### Steam Market Helper 1.2.0
- backpack.tf prices for each unusual effect: every Unusual hat / taunt listing shows
  `bp 6.00 / 6.43 keys`, the best buy order and lowest sell for that listing's own effect.
  The buy order includes "any effect" orders. The line is green when the listing costs no more
  than the buy order. Hover for sellers and data age.
- Prices come from backpack.tf's snapshot API (one effect at a time, cached 30 min), or in one
  request from your own STN Unusuals server when its URL and token are set in ⚙ settings.

### STN.tf Classifieds 1.2.0
- Amount to buy: − / + / Max buttons in the sell order box, up to what STN allows, with the total
  price ("= 4.66 ref"). The Buy strip reads "Buy 3" and buys that many.
- Stock is a clear badge ("25 in stock"); the buy order shows how many more STN buys and its limit.
- New "Bots with stock" row: each STN bot holding the item and its count; click one to open its
  inventory. It replaces the single blue bot button.
- Prices under a key show the ref price as the headline instead of "0 keys".

### Backpack.tf One-Click Offer 4.0.1
- Fixed: buy orders on classic backpack.tf for items whose name starts with "The" (e.g. The Head
  Prize) failed with "Could not balance currencies". The item is now found in your inventory.
- A missing item now says "Could not find item in your inventory" (or "already sold") instead of
  the currency error.

## 2026-12-16 — after the first live tests

### Backpack.tf Classifieds 1.1.0
- Steam Community Market button when backpack.tf doesn't show its own, with Steam's lowest price
  and recent sales, or "none listed".
- Collection & grade moved under the item name and made readable on the white header.

### STN.tf Classifieds 1.1.0
- New layout in the style of STN+: "View on" buttons for every site, Steam Market / wishlist /
  repricing / bot inventory buttons, STN's sell and buy orders with Buy / Sell strips, then
  backpack.tf's best orders, sellers total and buy order stability.
- Fixed: backpack.tf buy orders for painted items, items with Strange parts or spells, and
  killstreak or festivized versions no longer count as the item's buy price.

### Steam Compact Trade/History 1.1.0
- Also groups identical items on trade offers pages: incoming, sent, and their history.

### Steam Market Helper 1.1.1
- The item panel sits in the page's centered column, above the price chart.
- The price estimate sits right above each listing's price: `~12.40 keys`, or `~4.22 ref` under
  1 key.
- Fixed: listings loaded while scrolling got no estimate, buttons or tags.

## 2026-12-16 — first release

### Added
- **Backpack.tf One-Click Offer 4.0.0**: the trade-offer button from One-Click Offer 3.1.3, now on
  its own. It runs only on backpack.tf and on `steamcommunity.com/tradeoffer/new`.
- **Steam Compact Trade/History 1.0.0**: the trade history and inventory history grouping that was
  part of One-Click Offer.
- **Steam TF2 Trade Offer Enhancer 1.0.0**: a port of Julia Rose's Steam Trade Offer Enhancer
  2.2.9 plus the keys/metal balance panel from One-Click Offer. The upstream market-listing module
  is left out because it no longer works on Steam's new market; Steam Market Helper covers that page.
- **Backpack.tf Full Price Tags 1.0.0**: exact keys + ref on listing images.
- **Backpack.tf Classifieds 1.0.0**: site links for every item, collection & grade, an effect and
  quality picker.
- **STN.tf Classifieds 1.0.0**: STN+ for every item (not only Unusuals), plus collection & grade and
  links to the other sites.
- **Steam Market Helper 1.0.0**: scm-helper rebuilt for Steam's new market.

### Changed (from the old One-Click Offer)
- One-Click Offer is split into three scripts. The old combined script is retired: remove it
  before installing the new ones, or features will run twice.
