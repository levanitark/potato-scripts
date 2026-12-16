import { isTradeHistoryPage, groupTradeHistory } from "./trade-history.js";
import { isTradeOffersPage, groupTradeOffers } from "./trade-offers.js";

if (isTradeHistoryPage(location.pathname)) {
    groupTradeHistory().catch(err => console.error("[Potato Compact History]", err));
} else if (isTradeOffersPage(location.pathname)) {
    groupTradeOffers().catch(err => console.error("[Potato Compact History]", err));
}
