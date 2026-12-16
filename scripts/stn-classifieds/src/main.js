import { addStyle } from "../../../shared/dom-utils.js";
import { initItemPage } from "./item-page.js";
import { initBotPage } from "./bot-page.js";
import css from "./style.css";

addStyle(css, "potato-stn");
const path = location.pathname;
const run = path.startsWith("/item/tf2/") ? initItemPage : path.startsWith("/buy/") ? initBotPage : null;
run?.().catch(err => console.error("[Potato STN]", err));
