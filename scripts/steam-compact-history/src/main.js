import { isTradeHistoryPage, groupTradeHistory } from "./trade-history.js";

if (isTradeHistoryPage(location.pathname)) {
    groupTradeHistory().catch(err => console.error("[Potato Compact History]", err));
}
