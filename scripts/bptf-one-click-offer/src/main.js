import { applyWallpaper } from "./backpack/settings-panel.js";
import * as backpack from "./backpack/index.js";
import * as nextBackpack from "./next_backpack/index.js";
import * as steam from "./steam/index.js";

main();

async function main() {
    const hostname = location.hostname;

    if (hostname.endsWith("backpack.tf")) applyWallpaper();

    if (hostname === "backpack.tf" || hostname === "www.backpack.tf") {
        await backpack.run();
    } else if (hostname === "next.backpack.tf") {
        await nextBackpack.run();
    } else if (hostname === "steamcommunity.com" && location.pathname.startsWith("/tradeoffer/new")) {
        await steam.run();
    }
}
