# Changelog

Each script has its own version (shown in Tampermonkey). Entries are grouped by date.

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
