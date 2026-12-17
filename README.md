<p align="center">
  <img src="assets/potato.png" alt="Potato" width="120">
</p>

<h1 align="center">Potato Scripts</h1>

<p align="center">
  Userscripts for Team Fortress 2 trading on backpack.tf, Steam and STN.tf.<br>
  Seven scripts, one repo, all named <code>= Potato = …</code>.
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Tampermonkey" src="https://img.shields.io/badge/Tampermonkey-required-00485b">
  <img alt="TF2" src="https://img.shields.io/badge/Team_Fortress_2-orange">
  <img alt="backpack.tf" src="https://img.shields.io/badge/backpack.tf-3a6ea5">
  <img alt="Steam" src="https://img.shields.io/badge/steam-1b2838?logo=steam">
</p>

> 📸 **Screenshot:** a collage or one wide shot showing several scripts at work (e.g. a backpack.tf stats page with site buttons + a Steam market listing with keys prices) → save as `docs/images/hero.png`
<!-- <p align="center"><img src="docs/images/hero.png" alt="Potato Scripts in action" width="800"></p> -->

---

## Contents

- [The scripts](#the-scripts)
- [Which script runs where](#which-script-runs-where)
- [Installing](#installing)
- [Coming from the old One-Click Offer](#coming-from-the-old-one-click-offer)
- Scripts:
  [One-Click Offer](#bptf-one-click-offer) ·
  [Classifieds](#bptf-classifieds) ·
  [Full Price Tags](#bptf-full-price-tags) ·
  [STN.tf Classifieds](#stn-classifieds) ·
  [Steam Market Helper](#steam-market-helper) ·
  [Trade Offer Enhancer](#steam-trade-offer-enhancer) ·
  [Compact Trade/History](#steam-compact-history)
- [Screenshot checklist](#screenshot-checklist)
- [Development](#development)
- [Adding a new script](#adding-a-new-script)
- [Credits and licenses](#credits-and-licenses)
- [Disclaimer](#disclaimer)

## The scripts

| Script | What it does | Install |
|---|---|---|
| **= Potato = Backpack.tf One-Click Offer** | A button on backpack.tf listings that builds and sends the trade offer for you, with change and the right items. | [Install](https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/bptf-one-click-offer.user.js) |
| **= Potato = Backpack.tf Classifieds** | On every backpack.tf item page: buttons to the Steam Market, Marketplace.tf, STN.tf, Mannco.store, Gladiator.tf, Next snapshots and Archivist; the item's collection and grade; an effect & quality picker. | [Install](https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/bptf-classifieds.user.js) |
| **= Potato = Backpack.tf Full Price Tags** | Shows the real listing price (`20 keys` / `30 ref`) on item images instead of the rounded `20.46 keys`. | [Install](https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/bptf-full-price-tags.user.js) |
| **= Potato = STN.tf Classifieds** | STN+ for every item: "View on" buttons for every site, STN's and backpack.tf's best buy and sell orders, stock per bot, an amount picker, sellers and buyer stability, collection & grade, an effect switcher. On bot pages: links on each item. | [Install](https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/stn-classifieds.user.js) |
| **= Potato = Steam Market Helper** | On Steam's new Community Market: site buttons, unusual effect, killstreak sheen and killstreaker, Fabricator parts and the price in keys on every listing, backpack.tf sell / buy (per effect for unusuals); PriceDB buttons and a quick navigator. | [Install](https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/steam-market-helper.user.js) |
| **= Potato = Steam TF2 Trade Offer Enhancer** | Better TF2 trade offers: both sides' keys and metal, quick add/clear items, offer summaries, effect icons and borders. Also adds totals and helpers on backpack.tf. | [Install](https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/steam-trade-offer-enhancer.user.js) |
| **= Potato = Steam Compact Trade/History** | Collapses identical items into one entry with a count (`57 × Refined Metal`) in Steam trade history, inventory history and your trade offers (incoming, sent, and their history). | [Install](https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/steam-compact-history.user.js) |

Each script is independent: install only the ones you want. Every script updates itself through
Tampermonkey.

## Which script runs where

Some scripts touch more than one site. For example, Trade Offer Enhancer is mostly about Steam
trade offers but also runs on backpack.tf.

| Script | backpack.tf | next.backpack.tf | Steam trade offers | Steam profile / inventory | Steam trade & inventory history | Steam Market | stntrading.eu |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| One-Click Offer | ✅ profiles, stats, classifieds | ✅ | ✅ new offer page | | | | |
| Classifieds | ✅ stats pages | | | | | | |
| Full Price Tags | ✅ all pages | | | | | | |
| STN.tf Classifieds | | | | | | | ✅ item & bot pages |
| Steam Market Helper | | | | | | ✅ listings & search | |
| Trade Offer Enhancer | ✅ profiles, stats, classifieds | | ✅ all offer pages | ✅ | | | |
| Compact Trade/History | | | ✅ offers lists | | ✅ | | |

Scripts that load data from other sites ask Tampermonkey for permission the first time
(`@connect`):

| Script | Talks to |
|---|---|
| Backpack.tf Classifieds | steamcommunity.com (Steam Market price) |
| STN.tf Classifieds | backpack.tf, pricedb.io, schema.autobot.tf |
| Steam Market Helper | pricedb.io, backpack.tf, schema.autobot.tf, and your own STN server if you set one (Tampermonkey asks first) |

Choose **Always allow domain** when Tampermonkey asks.

## Installing

1. Install [Tampermonkey](https://www.tampermonkey.net/) for Chrome, Edge or Firefox.
   Greasemonkey and Violentmonkey are not tested.
2. **Chrome / Edge:** open `chrome://extensions`, turn on **Developer mode** (top right), then open
   Tampermonkey's **Details** and turn on **Allow User Scripts**. Without this, Chrome does not run
   any userscript.
3. Click **Install** in the [table above](#the-scripts) for each script you want, then click
   **Install** in Tampermonkey.
4. Open the page the script is for and reload it.

> 📸 **Screenshot:** Tampermonkey's dashboard with all seven `= Potato =` scripts installed and their potato icons → save as `docs/images/tampermonkey-dashboard.png`
<!-- ![Tampermonkey dashboard](docs/images/tampermonkey-dashboard.png) -->

## Coming from the old One-Click Offer

The old **One-Click Offer** script did three jobs. They are now three scripts:

| Old feature | New script |
|---|---|
| Send-offer button on backpack.tf and next.backpack.tf, settings, Fast Sell, wallpaper | [One-Click Offer](#bptf-one-click-offer) |
| Keys and metal balance panel on trade offers | [Trade Offer Enhancer](#steam-trade-offer-enhancer) |
| Grouped trade history and inventory history | [Compact Trade/History](#steam-compact-history) |

1. In Tampermonkey, **remove the old One-Click Offer** script. If you keep it, buttons and panels
   show up twice.
2. Install the three new scripts.
3. The new scripts have new names, so Tampermonkey stores their settings separately. Open
   backpack.tf → your user menu → **⚙️ One Click Offer** and enter your API keys again.

---

<a id="bptf-one-click-offer"></a>
## 🥔 Backpack.tf One-Click Offer

Adds a blue button to backpack.tf listings. Click it and the trade offer is built and sent for
you, as the listing describes: the right items, keys and metal, with change when needed.

**Runs on:** backpack.tf profiles, stats, classifieds and `/u/` pages, next.backpack.tf, and
Steam's new trade offer page (where it fills in and sends the offer).

### Features

- A send-offer button on buy and sell orders, on classic [backpack.tf](https://backpack.tf) and on
  [next.backpack.tf](https://next.backpack.tf).
- Handles almost every buy and sell order, including items with attached parts, half-scrap prices
  and several items at once (choose how many on next.backpack.tf).
- Makes change, and avoids putting the same items in two offers.
- If not all requested items fit, the offer is sent with fewer and an alert tells you how many.
- **Fast Sell:** creates a sell listing through the backpack.tf API when the site is slow.
- **Wallpaper:** your own image or GIF as the backpack.tf background, with an opacity setting.
- DOM attributes (`data-one-click-offer-status`, `-error-id`, `-error-message`, `-count`) so other
  scripts can read what happened.

> 📸 **Screenshot:** a backpack.tf classifieds page with the blue One-Click Offer buttons on sell and buy orders → save as `docs/images/bptf-one-click-offer/buttons-classic.png`
<!-- ![One-Click Offer buttons on backpack.tf](docs/images/bptf-one-click-offer/buttons-classic.png) -->

> 📸 **Screenshot:** the same buttons on next.backpack.tf, with the quantity selector → save as `docs/images/bptf-one-click-offer/buttons-next.png`
<!-- ![One-Click Offer buttons on next.backpack.tf](docs/images/bptf-one-click-offer/buttons-next.png) -->

> 📸 **Screenshot:** the Steam trade offer page while the offer is being filled in and sent → save as `docs/images/bptf-one-click-offer/sending-offer.png`
<!-- ![Sending the offer](docs/images/bptf-one-click-offer/sending-offer.png) -->

### Settings

backpack.tf → your user menu → **⚙️ One Click Offer**:

| Setting | What it is for |
|---|---|
| Steam API Key | Optional. Lets the script check your own items more reliably. Get one at [steamcommunity.com/dev/apikey](https://steamcommunity.com/dev/apikey). |
| backpack.tf API Key / Token | Needed for Fast Sell. Get them at [backpack.tf/developer](https://backpack.tf/developer). |
| Wallpaper, opacity | Background image or GIF and how see-through the page is. |

> 📸 **Screenshot:** the open ⚙️ One Click Offer settings panel (blur or hide your keys!) → save as `docs/images/bptf-one-click-offer/settings.png`
<!-- ![One-Click Offer settings](docs/images/bptf-one-click-offer/settings.png) -->

Your keys stay in Tampermonkey's storage on your computer. They are sent only to Steam and
backpack.tf.

---

<a id="bptf-classifieds"></a>
## 🥔 Backpack.tf Classifieds

Extra tools on backpack.tf item pages (`/stats/...`), for **every** item: hats, weapons, taunts,
skins, tools, Unusuals or not.

**Runs on:** `backpack.tf/stats/*`.

### Features

- **Site buttons** next to backpack.tf's own price boxes: Steam Community Market, Marketplace.tf,
  STN.tf, Mannco.store, Gladiator.tf, Next snapshots and Archivist.tf. Each opens the same item,
  with the same quality, effect, killstreak, australium and craftability. A site with no page for
  that kind of item gets no button.
- **Steam Market button when backpack.tf has none:** backpack.tf often leaves out its Steam
  Community Market box (common on Unique items). Then this script adds one with Steam's lowest
  price and recent sales, or "none listed" (faded) when nothing is on the market. The price is
  cached for an hour. When backpack.tf shows its own Steam or Marketplace.tf box, no second one is
  added.
- **Choose your buttons:** the ⚙ button (or Tampermonkey menu → **Choose site buttons**) hides
  the sites you don't use.
- **Collection and grade** under the item name, for example
  `📦 Winter 2016 Cosmetics Collection` with a `Commando Grade` pill in the grade's color. Unusuals
  unboxed from a case keep their grade, so they show it too. Items from no collection show nothing.
- **Effect & quality picker** under the item header:
  - quality list, a Strange checkbox and Craftable / Non-Craftable;
  - a searchable grid of every Unusual effect for that kind of item (hat, weapon or taunt effects),
    with particle images. Effects that have a page on backpack.tf are marked and listed first.
  - Pick one and you go to that item's page.

> 📸 **Screenshot:** an Unusual hat's stats page showing the site buttons row next to the price boxes → save as `docs/images/bptf-classifieds/site-buttons.png`
<!-- ![Site buttons](docs/images/bptf-classifieds/site-buttons.png) -->

> 📸 **Screenshot:** a non-Unusual item (e.g. a Strange weapon) with its site buttons, to show it works for every item → save as `docs/images/bptf-classifieds/site-buttons-strange.png`
<!-- ![Site buttons on a Strange weapon](docs/images/bptf-classifieds/site-buttons-strange.png) -->

> 📸 **Screenshot:** the collection & grade line under the item name (a collection item such as a war paint or a case cosmetic) → save as `docs/images/bptf-classifieds/collection-grade.png`
<!-- ![Collection and grade](docs/images/bptf-classifieds/collection-grade.png) -->

> 📸 **Screenshot:** the effect & quality picker with the search box used (e.g. "burn") → save as `docs/images/bptf-classifieds/effect-picker.png`
<!-- ![Effect and quality picker](docs/images/bptf-classifieds/effect-picker.png) -->

> 📸 **Screenshot:** the "choose site buttons" settings panel → save as `docs/images/bptf-classifieds/choose-sites.png`
<!-- ![Choose site buttons](docs/images/bptf-classifieds/choose-sites.png) -->

---

<a id="bptf-full-price-tags"></a>
## 🥔 Backpack.tf Full Price Tags

backpack.tf rounds listing prices on item images to one number (`20.46 keys`). This script shows
the real price instead, the way the seller wrote it:

```
20.46 keys   →   20 keys
                 30 ref
```

**Runs on:** all of backpack.tf (classifieds, stats pages, profiles).

### Features

- Exact keys and ref on every listing tag, also on listings loaded later.
- Tampermonkey menu → **Toggle full price tags** turns it off and on without reinstalling.

> 📸 **Screenshot:** a classifieds page before (rounded tags) and after (keys + ref tags), side by side → save as `docs/images/bptf-full-price-tags/before-after.png`
<!-- ![Full price tags, before and after](docs/images/bptf-full-price-tags/before-after.png) -->

---

<a id="stn-classifieds"></a>
## 🥔 STN.tf Classifieds

STN+ for **every** item on [STN.tf](https://stntrading.eu), not only Unusuals, with the same links
and item info as Backpack.tf Classifieds.

**Runs on:** `stntrading.eu/item/tf2/*` (item pages) and `stntrading.eu/buy/*` (bot pages).

### Item pages

Laid out like STN+, for every item:

- **View on** buttons: Backpack.tf, backpack.tf Classifieds, Marketplace.tf, Mannco.store,
  Gladiator.tf, Next snapshots and Archivist.tf, all for the same item (quality, effect,
  killstreak, australium, craftability).
- Square buttons: Steam Community Market, add to / remove from wishlist, request repricing.
- **Sell orders / Buy orders:** STN's prices, how many are in stock, how many more STN buys (and
  its limit), and **Buy** / **Sell** strips that do the same as STN's own buttons. Greyed out when
  STN isn't buying or selling.
- **Amount to buy:** − / + / Max next to the stock, up to what STN allows, with the total price.
  The Buy strip then reads "Buy 3" and buys that many.
- **Bots with stock:** every STN bot that has the item and how many it holds; click one to open
  its inventory.
- **Backpack.tf:** the best sell and buy order. A Marketplace.tf seller shows in dollars, with the
  price in keys under it.
- **Sellers total** and **buy order stability** (how close the top 3 backpack.tf buy orders are).
  Buy orders for painted items, items with Strange parts or spells, and killstreak or festivized
  versions of a plain item are left out, because they pay more than the item itself is worth.
- **Collection and grade** and, for Unusuals, an **effect switcher** under the item name.
- backpack.tf data is cached for 30 minutes per item; "🔄 N min" shows how old it is.

If you have the original STN+ installed, remove it: both would rebuild the same part of the page.

> 📸 **Screenshot:** an STN item page with the View on buttons, Sell/Buy orders, Backpack.tf orders and the sellers / stability pills → save as `docs/images/stn-classifieds/orders-table.png`
<!-- ![STN vs backpack.tf orders](docs/images/stn-classifieds/orders-table.png) -->

> 📸 **Screenshot:** an Unusual on STN with the collection & grade line and the effect switcher → save as `docs/images/stn-classifieds/links-collection.png`
<!-- ![Links and collection](docs/images/stn-classifieds/links-collection.png) -->

### Bot pages

- backpack.tf and Marketplace.tf links in each item's tooltip.
- Tampermonkey menu → **Switch tooltip buttons position** puts the links at the top or bottom of the
  tooltip.
- Tampermonkey menu → **Clear cached item lookups** if a link points to the wrong item after a TF2
  update.

> 📸 **Screenshot:** an STN bot page with an item tooltip showing the backpack.tf / Marketplace.tf links → save as `docs/images/stn-classifieds/bot-tooltip.png`
<!-- ![Bot page tooltip links](docs/images/stn-classifieds/bot-tooltip.png) -->

---

<a id="steam-market-helper"></a>
## 🥔 Steam Market Helper

TF2 tools for Steam's **new** Community Market (the redesigned, card-style market). It is a rebuild
of [scm-helper](https://github.com/matthew44123/scm-helper), which stopped working when Steam
replaced the market.

**Runs on:** `steamcommunity.com/market/*` (TF2 listing pages and search results).

### On every listing (grid and list view)

- **Site buttons:** BPTF (backpack.tf stats), CLS (backpack.tf classifieds), STN, MCS
  (Mannco.store) and MP (Marketplace.tf). For Unusuals they open the page for **that listing's
  effect**.
- **Unusual effect** name.
- **Killstreak sheen** (with its color) and **killstreaker** (Fire Horns and Tornado highlighted).
- **Fabricators:** how many parts were already added (`-12 B -2 P`), highlighted when it's a lot.
- **Price in keys** right above the listing's price: `~12.40 keys`, or `~4.22 ref` when it's
  under 1 key. Hover it to see what the seller gets after Steam's 13% fee.
- **backpack.tf sell / buy** under the keys price: `bp 6.43 / 6.00 keys` is the **lowest sell
  listing / best buy order** on backpack.tf, `—` when there is none. The line turns **green** when
  the listing costs no more than the bp buy order. Hover for the sellers, how fresh the data is
  and, for unusuals, whether the buy order is an any-effect one. Buy orders for painted, parted or
  spelled items are left out.
  - **Unusual and Strange Unusual hats and taunts:** priced for **the listing's own effect**.
    Steam lists every effect under one page, so this is the per-effect price Steam doesn't show.
    The buy order includes "any effect" orders for the hat.
  - **Every other item** (Strange, Unique, Genuine, Vintage, Haunted, killstreak weapons…): one
    price for the whole page, since every listing is the same item. Killstreak and Festivized
    buy orders only count when the page's item is one.
  - **No line** on Killstreak or War Paint unusuals (Steam's market name doesn't say enough to
    price them), or on search results.
  - **Where the prices come from:** backpack.tf's snapshot API with your backpack.tf login (be
    logged in there), one effect or item about every second, cached for 30 minutes.
  - **With your own STN Unusuals server** (see Settings): plain Unusuals come from it in one
    request per page, cached for 10 minutes. Strange Unusuals, effects it has no listings for,
    other items, and any time it can't be reached (e.g. away from home) still go to backpack.tf.

### On the item

- **PriceDB** button for the item, plus:
  - **Naked:** the same item without festivizer and killstreak;
  - **War Paint:** the War Paint of a skin;
  - **Kit stats:** the killstreak kit of a killstreak weapon, kit or Fabricator on backpack.tf.
- The same site buttons, and the item's **collection and grade**.
- **Quick navigator:** change Strange, Festivized, quality, killstreak tier, wear, the weapon of a
  War Paint skin, or Kit ↔ Fabricator, and jump to that market page.

### On search results

- Site buttons, and the price in keys (or ref) above each result's price (no backpack.tf line:
  that would be one backpack.tf request per result).

> 📸 **Screenshot:** a listing page (grid view) of an Unusual hat with the site buttons, effect, keys price and `bp` sell / buy line on each card → save as `docs/images/steam-market-helper/listings-grid.png`
<!-- ![Listings in grid view](docs/images/steam-market-helper/listings-grid.png) -->

> 📸 **Screenshot:** a listing page of a non-unusual item (e.g. Strange Sheriff's Stetson) with the same `bp` sell / buy line on each card → save as `docs/images/steam-market-helper/listings-item.png`
<!-- ![backpack.tf line on a non-unusual item](docs/images/steam-market-helper/listings-item.png) -->

> 📸 **Screenshot:** the same in list view → save as `docs/images/steam-market-helper/listings-list.png`
<!-- ![Listings in list view](docs/images/steam-market-helper/listings-list.png) -->

> 📸 **Screenshot:** a Professional Killstreak weapon's listings showing sheen and killstreaker tags → save as `docs/images/steam-market-helper/killstreak.png`
<!-- ![Killstreak sheen and killstreaker](docs/images/steam-market-helper/killstreak.png) -->

> 📸 **Screenshot:** a Kit Fabricator's listings showing the prefilled-parts tag → save as `docs/images/steam-market-helper/fabricator.png`
<!-- ![Fabricator parts](docs/images/steam-market-helper/fabricator.png) -->

> 📸 **Screenshot:** the item panel at the top of the price chart section: PriceDB / Naked / War Paint / Kit stats buttons, collection & grade and the quick navigator → save as `docs/images/steam-market-helper/item-panel.png`
<!-- ![Item panel and navigator](docs/images/steam-market-helper/item-panel.png) -->

> 📸 **Screenshot:** search results with site buttons and keys prices → save as `docs/images/steam-market-helper/search.png`
<!-- ![Search results](docs/images/steam-market-helper/search.png) -->

### Settings

The ⚙ button at the bottom right of the market (or Tampermonkey menu → **Market Helper settings**):

| Setting | Default |
|---|---|
| Key price in your wallet currency | Empty = the Steam market's current lowest key price, refreshed every 3 hours |
| Ref per key | Empty = the key price from pricedb.io |
| ~keys above prices / also after fees / keys + ref instead of decimal keys | on / off / off |
| Site buttons on each listing | on |
| Killstreak / Fabricator tags | on |
| backpack.tf sell / buy (for unusuals, per effect) | on |
| STN server URL and token | Empty = ask backpack.tf directly. Only for your own STN Unusuals server (its Settings → Userscript shows both). They stay in Tampermonkey's storage on your PC. On the first request Tampermonkey asks about the server's host: choose **Always allow domain**. |
| PriceDB buttons | on |
| Quick navigator | on |
| Hide the item's description text | off |

Prices work in any wallet currency ($, €, ₴, ₾, …), with either decimal comma or point.

> 📸 **Screenshot:** the open settings panel → save as `docs/images/steam-market-helper/settings.png`
<!-- ![Market Helper settings](docs/images/steam-market-helper/settings.png) -->

---

<a id="steam-trade-offer-enhancer"></a>
## 🥔 Steam TF2 Trade Offer Enhancer

A port of Julia Rose's [Steam Trade Offer Enhancer](https://github.com/juliarose/steam-trade-offer-enhancer),
plus the keys and metal balance panel from One-Click Offer.

**Runs on:** Steam trade offer pages (new offer, offers list), Steam profiles and inventories,
**and backpack.tf** profiles, stats and classifieds pages.

### Features

- **Trade offer page:**
  - keys and metal balance for both sides, so you see at a glance what each side gives;
  - add items in bulk: an amount of items, keys or metal, recently received items, the amount a
    backpack.tf listing asked for, or items by asset ID; clear either side;
  - a summary of each side's items under the offer;
  - Unusual effect icons, Strange, killstreak, spell and uncraftable markers on items.
- **Trade offers list:** item summaries and quick buttons on each offer.
- **Profiles and inventories:** effect icons and item details.
- **backpack.tf profiles:** the value of selected or listed items, in keys and metal.
- **backpack.tf classifieds:** prices passed to the trade offer, so the right amount is ready.

> 📸 **Screenshot:** a trade offer with the keys/metal balance panel for both sides → save as `docs/images/steam-trade-offer-enhancer/balance.png`
<!-- ![Balance panel](docs/images/steam-trade-offer-enhancer/balance.png) -->

> 📸 **Screenshot:** the trade offer helper controls (add keys/metal, clear, summary) → save as `docs/images/steam-trade-offer-enhancer/offer-tools.png`
<!-- ![Trade offer tools](docs/images/steam-trade-offer-enhancer/offer-tools.png) -->

> 📸 **Screenshot:** the trade offers list with summaries → save as `docs/images/steam-trade-offer-enhancer/offers-list.png`
<!-- ![Trade offers list](docs/images/steam-trade-offer-enhancer/offers-list.png) -->

> 📸 **Screenshot:** a backpack.tf profile with the enhancer's totals/selection tools → save as `docs/images/steam-trade-offer-enhancer/bptf-profile.png`
<!-- ![backpack.tf profile](docs/images/steam-trade-offer-enhancer/bptf-profile.png) -->

The upstream module for Steam market listings is not included: it was written for the old market
and does nothing on the new one. Use [Steam Market Helper](#steam-market-helper) there.

---

<a id="steam-compact-history"></a>
## 🥔 Steam Compact Trade/History

Steam lists every item of a trade separately, so a trade for 57 refined metal fills the screen.
This script groups identical items into one entry with a count. Items that share a name but differ
(Unusual effects, paints, Strange parts) stay separate.

**Runs on:**

- your trade history (`/tradehistory`) and inventory history (`/inventoryhistory`), including rows
  added with **Load More**: `57 × Refined Metal`;
- your trade offers: incoming (`/tradeoffers/`), sent (`/tradeoffers/sent/`), and the history of
  both (`?history=1`): one tile per item with a blue count badge. Hovering a tile still shows the
  item.

Trade Offer Enhancer groups the trade offer lists the same way; with both installed, whichever runs
first does it.

> 📸 **Screenshot:** trade history before and after grouping → save as `docs/images/steam-compact-history/trade-history.png`
<!-- ![Trade history grouped](docs/images/steam-compact-history/trade-history.png) -->

> 📸 **Screenshot:** inventory history with grouped items → save as `docs/images/steam-compact-history/inventory-history.png`
<!-- ![Inventory history grouped](docs/images/steam-compact-history/inventory-history.png) -->

> 📸 **Screenshot:** incoming offer history with count badges on the tiles → save as `docs/images/steam-compact-history/trade-offers.png`
<!-- ![Trade offers grouped](docs/images/steam-compact-history/trade-offers.png) -->

---

## Screenshot checklist

Save each file at the path shown, then remove the `<!--` and `-->` around its image line in this
README (and delete the `📸` line above it).

- [ ] `docs/images/hero.png`
- [ ] `docs/images/tampermonkey-dashboard.png`
- [ ] `docs/images/bptf-one-click-offer/buttons-classic.png`
- [ ] `docs/images/bptf-one-click-offer/buttons-next.png`
- [ ] `docs/images/bptf-one-click-offer/sending-offer.png`
- [ ] `docs/images/bptf-one-click-offer/settings.png`
- [ ] `docs/images/bptf-classifieds/site-buttons.png`
- [ ] `docs/images/bptf-classifieds/site-buttons-strange.png`
- [ ] `docs/images/bptf-classifieds/collection-grade.png`
- [ ] `docs/images/bptf-classifieds/effect-picker.png`
- [ ] `docs/images/bptf-classifieds/choose-sites.png`
- [ ] `docs/images/bptf-full-price-tags/before-after.png`
- [ ] `docs/images/stn-classifieds/orders-table.png`
- [ ] `docs/images/stn-classifieds/links-collection.png`
- [ ] `docs/images/stn-classifieds/bot-tooltip.png`
- [ ] `docs/images/steam-market-helper/listings-grid.png`
- [ ] `docs/images/steam-market-helper/listings-list.png`
- [ ] `docs/images/steam-market-helper/killstreak.png`
- [ ] `docs/images/steam-market-helper/fabricator.png`
- [ ] `docs/images/steam-market-helper/item-panel.png`
- [ ] `docs/images/steam-market-helper/search.png`
- [ ] `docs/images/steam-market-helper/settings.png`
- [ ] `docs/images/steam-trade-offer-enhancer/balance.png`
- [ ] `docs/images/steam-trade-offer-enhancer/offer-tools.png`
- [ ] `docs/images/steam-trade-offer-enhancer/offers-list.png`
- [ ] `docs/images/steam-trade-offer-enhancer/bptf-profile.png`
- [ ] `docs/images/steam-compact-history/trade-history.png`
- [ ] `docs/images/steam-compact-history/inventory-history.png`
- [ ] `docs/images/steam-compact-history/trade-offers.png`

Tip: hide your API keys, Steam ID and wallet balance before taking a screenshot.

---

## Development

Requires [Node.js](https://nodejs.org/) 20 or newer.

```sh
npm install
npm run build                          # build every script into dist/
npm run build -- --only stn-classifieds,bptf-classifieds   # only some scripts
npm run watch                          # rebuild on every save
npm test                               # unit tests (node --test)
npm run update-data                    # refresh collections, grades, effects (data/schema-data.json)
```

### Layout

```
scripts/<slug>/meta.js       the script's header: name, version, @match, @connect, @grant, credits,
                             devConnect (hosts for the local build only, see API keys below)
scripts/<slug>/src/main.js   entry point (+ its own modules and style.css)
shared/                      code used by several scripts: item names and SKUs, site links,
                             currency, schema data, Tampermonkey helpers, DOM helpers
data/schema-data.json        generated by tools/update-schema-data.mjs, bundled into the scripts
dist/<slug>.user.js          public build (committed; what the Install links point to)
dist/<slug>.meta.js          header only, for Tampermonkey's update check
dist/dev/                    local builds (gitignored), see below
test/                        tests, one folder per script plus shared/
```

`build.mjs` bundles each script with esbuild and writes its header from `meta.js`, adding the
shared fields (author, potato icon, homepage, update URLs, license). Ported code keeps its MIT
notice in a comment under the header (`credits` in `meta.js`).

### Testing your changes in the browser

Tampermonkey can run the local build directly, so a page reload picks up each rebuild:

1. `chrome://extensions` → Tampermonkey → **Details** → turn on **Allow access to file URLs**.
2. `npm run build`, then install `dist/dev/<slug>.loader.user.js` in Tampermonkey (open it in the
   editor and save). The loader `@require`s `dist/dev/<slug>.user.js` from disk.
3. Run `npm run watch` and reload the page after each save.

Reinstall the loader only after changing a script's `meta.js` (new `@match`, `@connect` or `@grant`).

### API keys for local builds

Copy `secrets.local.example.json` to `secrets.local.json` and fill it in. That file is gitignored.
Its values are baked **only** into `dist/dev/`, which is gitignored too; the public `dist/*.user.js`
never contains them. Keys saved in a script's settings panel take precedence.

`STN_URL` / `STN_TOKEN` are for the Steam Market Helper's backpack.tf prices from your own STN
Unusuals server. The host of `STN_URL` is added to the local build's `@connect` only (`devConnect`
in `meta.js`), so the public build never names your server. Reinstall the loader after setting it.

## Adding a new script

1. Copy a small script folder, e.g. `scripts/bptf-full-price-tags/`, to `scripts/<new-slug>/`.
2. Edit `meta.js`: the name must start with `= Potato = `, start at version `1.0.0`, and only list
   the `match`, `connect` and `grant` entries the script needs. Add `credits` lines if it contains
   code from another MIT project (and add that project to `THIRD_PARTY_NOTICES.md`).
3. Write `src/main.js`. Use `shared/` for item names, SKUs, site links and prices.
4. Add tests under `test/<new-slug>/`, run `npm test` and `npm run build`.
5. Add the script to the tables and a section in this README, with screenshot placeholders, and an
   entry in `CHANGELOG.md`.

Bump `version` in `meta.js` on every change you publish, or Tampermonkey won't update.

## Credits and licenses

Potato Scripts is MIT licensed ([LICENSE](LICENSE)). It includes code from these MIT projects
(full notices in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)):

- [One-Click Offer](https://github.com/BrBriz/One-Click-Offer) by Zubenko Maxim (BrBriz), based on
  [backpack-offer-sender](https://github.com/peleicht/backpack-offer-sender) by Peter Leicht
- [Steam Trade Offer Enhancer](https://github.com/juliarose/steam-trade-offer-enhancer) by Julia Rose,
  a fork of [scholtzm's](https://github.com/scholtzm/steam-trade-offer-enhancer)
- [.tf-plus (STN+)](https://github.com/yaboieeek/.tf-plus) by yaboieeek
- [scm-helper](https://github.com/matthew44123/scm-helper) by matthew44123

The site links and effect picker in Backpack.tf Classifieds were inspired by
[backpackTFClassifiedsPlus](https://github.com/yaboieeek/backpackTFClassifiedsPlus) by yaboieeek
(written from scratch; no code copied).

Item data comes from [schema.autobot.tf](https://schema.autobot.tf) and prices from
[pricedb.io](https://pricedb.io), [backpack.tf](https://backpack.tf) and the Steam market.

## Disclaimer

These scripts are not affiliated with Valve, backpack.tf, STN.tf, Marketplace.tf, Mannco.store or
any other site they link to. Sites change their pages without notice, which can break a script or
make it show wrong data. **Always check a trade offer before you confirm it.** Prices shown by
these scripts are estimates, not advice.
