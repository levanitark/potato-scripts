// ==UserScript==
// @name         = Potato = STN.tf Classifieds
// @namespace    https://github.com/levanitark/potato-scripts
// @version      1.2.0
// @description  STN.tf item pages: backpack.tf orders next to STN's prices, buyer stability, collection and grade, an effect switcher and links to every other site. Bot pages: backpack.tf and Marketplace.tf links on each item.
// @author       Potato
// @homepageURL  https://github.com/levanitark/potato-scripts#stn-classifieds
// @supportURL   https://github.com/levanitark/potato-scripts/issues
// @icon         data:image/png;base64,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
// @updateURL    https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/stn-classifieds.meta.js
// @downloadURL  https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/stn-classifieds.user.js
// @license      MIT
// @match        https://stntrading.eu/item/tf2/*
// @match        https://stntrading.eu/buy/*
// @connect      backpack.tf
// @connect      pricedb.io
// @connect      schema.autobot.tf
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @run-at       document-end
// @noframes
// ==/UserScript==

// Based on STN+ from .tf-plus, Copyright (c) 2025 yaboieeek (MIT), https://github.com/yaboieeek/.tf-plus
// Full license texts: https://github.com/levanitark/potato-scripts/blob/main/THIRD_PARTY_NOTICES.md

(() => {
  // shared/dom-utils.js
  function waitFor(seconds) {
    return new Promise((res) => setTimeout(res, seconds * 1e3));
  }
  function addStyle(css, id) {
    if (id && document.getElementById(id)) return;
    const style = document.createElement("style");
    if (id) style.id = id;
    style.textContent = css;
    (document.head ?? document.documentElement).append(style);
  }
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props ?? {})) {
      if (value == null || value === false) continue;
      if (key === "style" && typeof value === "object") {
        for (const [prop, v] of Object.entries(value)) {
          if (prop.startsWith("--")) node.style.setProperty(prop, v);
          else node.style[prop] = v;
        }
      } else if (key === "dataset") Object.assign(node.dataset, value);
      else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
      else if (key in node && key !== "list") node[key] = value;
      else node.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : String(child));
    }
    return node;
  }

  // data/schema-data.json
  var schema_data_default = { generatedAt: "2026-12-16", grades: { "1": { name: "Civilian", color: "#b0c3d9" }, "2": { name: "Freelance", color: "#5e98d9" }, "3": { name: "Mercenary", color: "#4b69ff" }, "4": { name: "Commando", color: "#8847ff" }, "5": { name: "Assassin", color: "#d32ce6" }, "6": { name: "Elite", color: "#eb4b4b" } }, collections: ["Concealed Killer Collection", "Craftsmann Collection", "Teufort Collection", "Powerhouse Collection", "Gun Mettle Cosmetics Collection", "Quarantined Collection", "Confidential Collection", "Gargoyle Collection", "Harvest Collection", "Gentlemanne's Collection", "Pyroland Collection", "Warbird Collection", "Tough Break Cosmetics Collection", "Mayflower Cosmetics Collection", "Creepy Crawly Collection", "Winter 2016 Cosmetics Collection", "Rainy Day Cosmetics Collection", "Abominable Cosmetic Collection", "Unleash the Beast Cosmetic Collection", "Decorated War Hero Collection", "Contract Campaigner Collection", "Jungle Jackpot Collection", "Infernal Reward Collection", "Winter 2017 Collection", "Saxton Select Collection", "Mann Co. Events Collection", "Winter 2017 Cosmetics Collection", "Blue Moon Cosmetics Collection", "Violet Vermin Collection", "Scream Fortress X Collection", "Winter 2018 Cosmetics Collection", "Summer 2019 Cosmetics Collection", "Spooky Spoils Collection", "Winter 2019 Cosmetics Collection", "Winter 2019 Collection", "Summer 2020 Cosmetics Collection", "Wicked Windfall Collection", "Scream Fortress XII Collection", "Winter 2020 Cosmetics Collection", "Winter 2020 Collection", "Summer 2021 Cosmetics Collection", "Crimson Cache Collection", "Scream Fortress XIII Collection", "Winter 2021 Cosmetics Collection", "Summer 2022 Cosmetics Collection", "Ghoulish Gains Collection", "Scream Fortress XIV Collection", "Winter 2022 Cosmetics Collection", "Summer 2023 Cosmetics Collection", "Summer 2023 Collection", "Bone-Chilling Bonanza Collection", "Winter 2023 Cosmetics Collection", "Summer 2024 Cosmetics Collection", "Terrifying Trove Collection", "Scream Fortress XVI Collection", "Winter 2024 Cosmetics Collection", "Summer 2025 Cosmetics Collection", "Spectral Stash Collection", "Winter 2025 Cosmetics Collection", "Summer 2026 Cosmetics Collection", "Summer 2026 Collection", "Haunted Hoard Collection", "Winter 2026 Cosmetics Collection"], items: { "15000": [0, 3], "15001": [0, 3], "15002": [0, 4], "15003": [0, 3], "15004": [0, 3], "15005": [0, 3], "15006": [0, 4], "15007": [0, 5], "15008": [0, 3], "15009": [0, 5], "15010": [0, 4], "15011": [0, 5], "15012": [0, 4], "15013": [0, 6], "15014": [0, 6], "15015": [1, 4], "15016": [1, 3], "15017": [1, 3], "15018": [1, 3], "15019": [1, 4], "15020": [1, 2], "15021": [1, 2], "15022": [1, 2], "15023": [1, 2], "15024": [1, 2], "15025": [1, 1], "15026": [1, 1], "15027": [1, 1], "15028": [1, 1], "15029": [1, 1], "15030": [2, 4], "15031": [2, 4], "15032": [2, 3], "15033": [2, 3], "15034": [2, 3], "15035": [2, 2], "15036": [2, 2], "15037": [2, 2], "15038": [2, 2], "15039": [2, 1], "15040": [2, 1], "15041": [2, 1], "15042": [2, 1], "15043": [2, 1], "15044": [2, 1], "15045": [3, 6], "15046": [3, 4], "15047": [3, 3], "15048": [3, 5], "15049": [3, 4], "15050": [3, 4], "15051": [3, 4], "15052": [3, 5], "15053": [3, 5], "15054": [3, 3], "15055": [3, 3], "15056": [3, 4], "15057": [3, 3], "15058": [3, 3], "15059": [3, 6], "15060": [8, 2], "15061": [8, 1], "15062": [8, 4], "15063": [8, 1], "15064": [8, 2], "15065": [8, 2], "15066": [8, 2], "15067": [8, 3], "15068": [8, 1], "15069": [8, 1], "15070": [8, 3], "15071": [8, 4], "15072": [8, 1], "15073": [8, 1], "15074": [8, 1], "15075": [8, 4], "15076": [8, 1], "15077": [8, 2], "15078": [8, 1], "15079": [8, 2], "15080": [8, 3], "15081": [8, 1], "15082": [8, 2], "15083": [8, 3], "15084": [8, 2], "15085": [8, 1], "15086": [8, 2], "15087": [8, 3], "15088": [8, 1], "15089": [10, 5], "15090": [10, 6], "15091": [10, 6], "15092": [10, 5], "15094": [10, 4], "15095": [10, 3], "15096": [10, 3], "15097": [10, 3], "15098": [10, 3], "15099": [10, 4], "15100": [10, 4], "15101": [10, 3], "15102": [10, 3], "15103": [10, 3], "15104": [10, 4], "15105": [10, 3], "15106": [10, 4], "15107": [10, 3], "15108": [10, 4], "15109": [10, 3], "15110": [10, 3], "15111": [10, 5], "15112": [10, 6], "15113": [10, 5], "15114": [10, 4], "15115": [9, 1], "15116": [9, 2], "15117": [9, 4], "15118": [9, 1], "15119": [9, 3], "15120": [9, 1], "15121": [9, 1], "15122": [9, 3], "15123": [9, 1], "15124": [9, 1], "15125": [9, 4], "15126": [9, 1], "15127": [9, 1], "15128": [9, 3], "15129": [9, 2], "15130": [9, 2], "15131": [9, 2], "15132": [9, 2], "15133": [9, 1], "15134": [9, 3], "15135": [9, 1], "15136": [9, 1], "15137": [9, 1], "15138": [9, 1], "15139": [9, 1], "15140": [9, 4], "15141": [11, 5], "15142": [11, 5], "15143": [11, 3], "15144": [11, 4], "15145": [11, 3], "15146": [11, 4], "15147": [11, 4], "15148": [11, 3], "15149": [11, 3], "15150": [11, 6], "15151": [11, 6], "15152": [11, 5], "15153": [11, 3], "15154": [11, 4], "15155": [11, 4], "15156": [11, 3], "15157": [11, 3], "15158": [11, 3], "16102": [19, 4], "16104": [19, 4], "16105": [20, 3], "16106": [19, 4], "16109": [19, 3], "16112": [20, 3], "16113": [19, 3], "16114": [19, 3], "16120": [20, 2], "16122": [19, 2], "16130": [20, 4], "16139": [19, 1], "16143": [20, 1], "16144": [19, 1], "16151": [20, 4], "16160": [19, 2], "16161": [20, 1], "16163": [20, 2], "16300": [21, 5], "16301": [21, 6], "16302": [21, 3], "16303": [21, 4], "16304": [21, 5], "16305": [21, 3], "16306": [21, 3], "16307": [21, 3], "16308": [21, 4], "16309": [21, 4], "16310": [21, 3], "16390": [24, 6], "16391": [25, 4], "17200": [22, 3], "17201": [22, 3], "17202": [22, 4], "17203": [22, 3], "17204": [22, 4], "17205": [22, 6], "17206": [22, 4], "17207": [22, 5], "17208": [22, 3], "17209": [22, 4], "17210": [22, 5], "17211": [22, 3], "17212": [22, 5], "17213": [23, 6], "17214": [23, 4], "17215": [23, 3], "17217": [23, 3], "17218": [23, 4], "17220": [23, 3], "17221": [23, 3], "17223": [23, 4], "17224": [23, 3], "17225": [23, 4], "17226": [23, 3], "17228": [23, 5], "17230": [23, 5], "17232": [23, 3], "17234": [23, 3], "17235": [29, 4], "17236": [29, 3], "17237": [29, 4], "17238": [29, 3], "17239": [29, 3], "17240": [29, 3], "17241": [29, 6], "17242": [29, 5], "17243": [29, 5], "17244": [29, 4], "17245": [34, 4], "17246": [34, 4], "17247": [34, 5], "17248": [34, 3], "17249": [34, 3], "17250": [34, 5], "17251": [34, 4], "17252": [34, 3], "17253": [34, 3], "17254": [34, 6], "17255": [37, 5], "17256": [37, 3], "17257": [37, 6], "17258": [37, 3], "17259": [37, 5], "17260": [37, 4], "17261": [37, 4], "17262": [37, 3], "17263": [37, 3], "17264": [37, 4], "17265": [37, 3], "17266": [37, 4], "17267": [37, 3], "17268": [37, 5], "17269": [37, 3], "17270": [39, 3], "17271": [39, 5], "17272": [39, 4], "17273": [39, 3], "17275": [39, 3], "17276": [39, 3], "17277": [39, 3], "17278": [39, 4], "17279": [39, 4], "17280": [39, 6], "17281": [39, 5], "17282": [39, 3], "17283": [39, 4], "17284": [42, 3], "17285": [42, 4], "17286": [42, 3], "17287": [42, 6], "17289": [42, 4], "17290": [42, 3], "17291": [42, 5], "17292": [42, 3], "17293": [42, 3], "17294": [42, 5], "17295": [42, 4], "17296": [42, 3], "17297": [42, 4], "17400": [46, 5], "17401": [46, 3], "17402": [46, 3], "17403": [46, 6], "17404": [46, 4], "17405": [46, 5], "17406": [46, 3], "17407": [46, 3], "17408": [46, 3], "17409": [46, 4], "17410": [46, 4], "17411": [49, 4], "17412": [49, 3], "17413": [49, 6], "17414": [49, 3], "17415": [49, 5], "17416": [49, 5], "17417": [49, 3], "17418": [49, 4], "17419": [49, 3], "17420": [49, 4], "17421": [54, 5], "17422": [54, 3], "17423": [54, 3], "17424": [54, 3], "17425": [54, 4], "17426": [54, 4], "17427": [54, 4], "17428": [54, 3], "17429": [54, 3], "17430": [54, 5], "17431": [54, 3], "17432": [54, 6], "17433": [60, 4], "17434": [60, 3], "17435": [60, 3], "17436": [60, 5], "17437": [60, 3], "17438": [60, 4], "17439": [60, 6], "17440": [60, 3], "17441": [60, 5], "17442": [60, 4], "30621": [6, 5], "30623": [4, 3], "30625": [4, 4], "30626": [4, 3], "30627": [4, 5], "30628": [4, 4], "30629": [4, 3], "30631": [4, 3], "30633": [4, 3], "30634": [4, 5], "30635": [4, 3], "30636": [4, 4], "30637": [4, 3], "30640": [4, 6], "30643": [4, 6], "30644": [4, 4], "30645": [4, 5], "30646": [5, 4], "30647": [6, 4], "30648": [5, 6], "30649": [5, 3], "30650": [5, 5], "30651": [6, 3], "30652": [5, 3], "30653": [5, 6], "30654": [5, 3], "30655": [5, 4], "30658": [5, 3], "30661": [6, 3], "30662": [6, 3], "30663": [6, 4], "30664": [6, 3], "30665": [5, 4], "30666": [6, 4], "30667": [6, 6], "30668": [5, 5], "30669": [6, 5], "30675": [7, 3], "30676": [7, 3], "30680": [7, 4], "30681": [7, 3], "30682": [7, 3], "30684": [7, 4], "30685": [7, 3], "30686": [7, 4], "30693": [7, 5], "30698": [7, 4], "30700": [7, 4], "30704": [7, 3], "30706": [7, 6], "30707": [7, 5], "30708": [7, 3], "30716": [7, 5], "30717": [7, 6], "30718": [7, 4], "30719": [7, 3], "30742": [12, 3], "30743": [12, 3], "30744": [12, 3], "30745": [12, 3], "30746": [12, 5], "30747": [12, 4], "30748": [12, 4], "30749": [12, 4], "30750": [12, 3], "30751": [12, 4], "30752": [12, 3], "30753": [12, 3], "30754": [12, 3], "30755": [12, 3], "30756": [12, 3], "30767": [13, 3], "30768": [13, 6], "30769": [13, 4], "30770": [13, 3], "30771": [13, 3], "30773": [13, 3], "30775": [13, 6], "30777": [13, 4], "30779": [13, 5], "30780": [13, 4], "30785": [13, 5], "30786": [13, 4], "30788": [13, 3], "30789": [13, 3], "30792": [14, 3], "30796": [14, 4], "30797": [14, 3], "30798": [14, 4], "30799": [14, 6], "30800": [14, 3], "30801": [14, 3], "30803": [14, 4], "30804": [14, 3], "30805": [14, 3], "30806": [14, 4], "30807": [14, 4], "30808": [14, 6], "30809": [14, 3], "30810": [14, 3], "30811": [14, 5], "30812": [14, 5], "30813": [14, 3], "30814": [14, 4], "30815": [14, 3], "30817": [14, 5], "30818": [15, 4], "30819": [15, 4], "30820": [15, 5], "30821": [15, 3], "30822": [15, 3], "30823": [15, 4], "30824": [15, 4], "30825": [15, 3], "30826": [15, 3], "30827": [15, 3], "30829": [15, 6], "30830": [15, 6], "30831": [15, 3], "30833": [15, 4], "30835": [15, 5], "30836": [15, 3], "30838": [15, 5], "30846": [16, 5], "30848": [16, 3], "30849": [16, 4], "30853": [16, 3], "30856": [16, 4], "30857": [16, 5], "30858": [16, 4], "30859": [16, 3], "30862": [16, 3], "30863": [16, 3], "30866": [16, 3], "30867": [16, 6], "30868": [16, 5], "30869": [16, 4], "30871": [16, 6], "30872": [16, 3], "30873": [16, 3], "30874": [16, 4], "30875": [16, 3], "30877": [17, 4], "30878": [17, 6], "30879": [18, 6], "30880": [18, 4], "30881": [17, 4], "30882": [18, 5], "30883": [18, 6], "30884": [18, 3], "30885": [17, 3], "30886": [18, 5], "30887": [17, 6], "30888": [17, 5], "30889": [17, 4], "30890": [17, 3], "30891": [18, 3], "30892": [18, 4], "30893": [17, 3], "30894": [17, 3], "30895": [17, 4], "30896": [17, 3], "30897": [17, 3], "30898": [18, 3], "30899": [18, 4], "30900": [17, 3], "30901": [17, 4], "30902": [18, 3], "30903": [18, 4], "30904": [18, 5], "30905": [18, 4], "30906": [18, 3], "30907": [18, 3], "30908": [17, 3], "30909": [17, 5], "30910": [18, 3], "30911": [18, 3], "30912": [18, 3], "30913": [18, 3], "30914": [17, 5], "30915": [17, 3], "30916": [17, 3], "30923": [26, 4], "30928": [26, 6], "30929": [26, 3], "30930": [26, 3], "30936": [26, 4], "30937": [26, 5], "30939": [26, 4], "30940": [26, 5], "30945": [26, 3], "30954": [26, 6], "30955": [26, 5], "30958": [26, 3], "30959": [26, 3], "30960": [26, 4], "30964": [26, 3], "30969": [26, 3], "30971": [26, 3], "30972": [26, 3], "30973": [26, 4], "30974": [26, 3], "30975": [27, 6], "30976": [27, 3], "30977": [27, 3], "30978": [27, 3], "30979": [27, 5], "30980": [27, 3], "30981": [27, 4], "30982": [27, 4], "30983": [27, 4], "30984": [27, 3], "30985": [27, 5], "30986": [27, 3], "30987": [27, 4], "30988": [27, 4], "30989": [27, 3], "30990": [27, 3], "30991": [27, 4], "30992": [27, 5], "30993": [27, 4], "30996": [28, 5], "30997": [28, 3], "30998": [28, 6], "30999": [28, 3], "31000": [28, 3], "31001": [28, 4], "31002": [28, 4], "31003": [28, 3], "31004": [28, 4], "31006": [28, 5], "31007": [28, 3], "31008": [28, 3], "31010": [28, 3], "31011": [28, 5], "31012": [28, 4], "31013": [28, 3], "31014": [28, 4], "31015": [28, 3], "31016": [28, 3], "31017": [28, 4], "31018": [30, 5], "31019": [30, 4], "31020": [30, 6], "31021": [30, 3], "31022": [30, 3], "31023": [30, 5], "31024": [30, 3], "31025": [30, 3], "31026": [30, 3], "31027": [30, 4], "31028": [30, 3], "31029": [30, 4], "31030": [30, 3], "31031": [30, 3], "31032": [30, 4], "31033": [30, 4], "31034": [30, 3], "31035": [30, 5], "31036": [31, 3], "31037": [31, 4], "31038": [31, 4], "31039": [31, 3], "31040": [31, 5], "31041": [31, 3], "31042": [31, 3], "31043": [31, 3], "31044": [31, 6], "31045": [31, 3], "31046": [31, 6], "31047": [31, 5], "31048": [31, 3], "31049": [31, 3], "31050": [31, 4], "31051": [31, 3], "31052": [31, 3], "31053": [31, 4], "31054": [31, 5], "31055": [31, 4], "31056": [31, 4], "31057": [31, 5], "31058": [32, 3], "31059": [32, 6], "31060": [32, 3], "31061": [32, 3], "31062": [32, 3], "31063": [32, 4], "31064": [32, 5], "31065": [32, 5], "31066": [32, 4], "31067": [32, 3], "31069": [32, 4], "31070": [32, 3], "31071": [32, 5], "31072": [32, 4], "31074": [32, 3], "31076": [32, 6], "31077": [32, 4], "31078": [32, 3], "31079": [32, 4], "31080": [32, 3], "31081": [32, 3], "31084": [32, 5], "31085": [33, 3], "31086": [33, 3], "31087": [33, 3], "31088": [33, 3], "31089": [33, 5], "31090": [33, 4], "31091": [33, 3], "31092": [33, 6], "31093": [33, 3], "31094": [33, 4], "31095": [33, 5], "31096": [33, 4], "31097": [33, 5], "31098": [33, 4], "31099": [33, 3], "31100": [33, 3], "31101": [33, 3], "31102": [33, 4], "31103": [35, 6], "31104": [35, 6], "31105": [35, 5], "31106": [35, 3], "31107": [35, 5], "31108": [35, 3], "31109": [35, 3], "31110": [35, 4], "31111": [35, 5], "31112": [35, 3], "31113": [35, 4], "31114": [35, 3], "31115": [35, 4], "31116": [35, 3], "31117": [35, 3], "31118": [35, 3], "31119": [35, 4], "31120": [35, 3], "31121": [35, 4], "31122": [35, 3], "31123": [35, 4], "31124": [35, 5], "31125": [36, 4], "31126": [36, 6], "31127": [36, 4], "31128": [36, 3], "31129": [36, 3], "31130": [36, 3], "31131": [36, 4], "31132": [36, 5], "31133": [36, 3], "31134": [36, 4], "31135": [36, 3], "31136": [36, 5], "31143": [36, 3], "31144": [36, 5], "31145": [36, 3], "31146": [36, 3], "31147": [36, 4], "31148": [36, 5], "31149": [36, 4], "31150": [36, 3], "31151": [36, 3], "31152": [36, 6], "31163": [38, 3], "31164": [38, 3], "31165": [38, 3], "31166": [38, 4], "31167": [38, 3], "31168": [38, 5], "31169": [38, 3], "31170": [38, 4], "31171": [38, 3], "31172": [38, 3], "31173": [38, 6], "31174": [38, 5], "31175": [38, 4], "31176": [38, 3], "31177": [38, 4], "31178": [38, 4], "31179": [38, 4], "31180": [38, 3], "31181": [38, 3], "31182": [38, 5], "31183": [40, 6], "31184": [40, 3], "31185": [40, 3], "31186": [40, 3], "31187": [40, 3], "31188": [40, 4], "31189": [40, 4], "31190": [40, 4], "31191": [40, 3], "31192": [40, 3], "31193": [40, 4], "31194": [40, 5], "31195": [40, 5], "31196": [40, 4], "31197": [40, 3], "31198": [40, 3], "31199": [40, 5], "31200": [40, 3], "31208": [41, 3], "31209": [41, 3], "31210": [41, 6], "31211": [41, 3], "31212": [41, 3], "31213": [41, 4], "31214": [41, 4], "31215": [41, 4], "31216": [41, 3], "31217": [41, 4], "31218": [41, 5], "31219": [41, 3], "31220": [41, 3], "31221": [41, 5], "31222": [41, 3], "31223": [41, 4], "31224": [41, 4], "31225": [41, 3], "31227": [41, 5], "31241": [43, 3], "31242": [43, 3], "31243": [43, 5], "31244": [43, 4], "31245": [43, 6], "31246": [43, 3], "31247": [43, 5], "31248": [43, 3], "31249": [43, 4], "31250": [43, 3], "31251": [43, 3], "31252": [43, 3], "31253": [43, 4], "31254": [43, 4], "31255": [43, 3], "31256": [43, 3], "31257": [43, 3], "31258": [43, 4], "31259": [43, 5], "31260": [43, 4], "31261": [44, 6], "31262": [44, 3], "31263": [44, 5], "31264": [44, 3], "31265": [44, 5], "31266": [44, 4], "31267": [44, 4], "31268": [44, 3], "31269": [44, 6], "31270": [44, 4], "31271": [44, 3], "31272": [44, 4], "31273": [44, 5], "31274": [44, 4], "31275": [44, 3], "31276": [44, 3], "31277": [44, 4], "31278": [44, 3], "31279": [44, 5], "31280": [44, 5], "31281": [44, 4], "31282": [44, 3], "31283": [44, 3], "31284": [44, 4], "31285": [44, 3], "31293": [45, 3], "31294": [45, 3], "31295": [45, 6], "31296": [45, 6], "31297": [45, 4], "31298": [45, 3], "31299": [45, 4], "31300": [45, 5], "31301": [45, 3], "31302": [45, 3], "31303": [45, 4], "31304": [45, 3], "31305": [45, 5], "31306": [45, 4], "31307": [45, 5], "31308": [45, 3], "31309": [45, 3], "31310": [45, 3], "31311": [45, 4], "31312": [45, 5], "31313": [45, 4], "31314": [45, 3], "31323": [47, 6], "31324": [47, 5], "31325": [47, 5], "31326": [47, 3], "31327": [47, 6], "31328": [47, 4], "31329": [47, 3], "31331": [47, 3], "31332": [47, 4], "31333": [47, 3], "31334": [47, 4], "31335": [47, 3], "31336": [47, 3], "31337": [47, 4], "31338": [47, 4], "31339": [47, 5], "31340": [47, 3], "31341": [47, 4], "31342": [47, 3], "31343": [47, 5], "31344": [47, 3], "31345": [47, 4], "31346": [47, 3], "31355": [48, 6], "31356": [48, 3], "31357": [48, 5], "31358": [48, 4], "31359": [48, 3], "31360": [48, 5], "31361": [48, 3], "31362": [48, 5], "31363": [48, 4], "31364": [48, 5], "31365": [48, 3], "31366": [48, 3], "31367": [48, 4], "31368": [48, 5], "31369": [48, 3], "31370": [48, 4], "31371": [48, 3], "31372": [48, 4], "31373": [48, 3], "31374": [48, 4], "31375": [48, 6], "31376": [48, 4], "31377": [48, 3], "31378": [48, 4], "31379": [48, 3], "31383": [50, 3], "31384": [50, 6], "31385": [50, 3], "31386": [50, 5], "31387": [50, 3], "31388": [50, 4], "31389": [50, 4], "31390": [50, 3], "31391": [50, 3], "31392": [50, 4], "31393": [50, 5], "31394": [50, 4], "31395": [50, 3], "31396": [50, 4], "31397": [50, 3], "31398": [50, 3], "31399": [50, 3], "31400": [50, 4], "31401": [50, 5], "31402": [50, 6], "31403": [50, 3], "31404": [50, 5], "31405": [50, 4], "31406": [50, 5], "31407": [50, 4], "31415": [51, 6], "31416": [51, 3], "31417": [51, 5], "31418": [51, 4], "31419": [51, 3], "31420": [51, 3], "31421": [51, 4], "31422": [51, 3], "31423": [51, 5], "31424": [51, 4], "31425": [51, 4], "31426": [51, 3], "31427": [51, 4], "31428": [51, 3], "31429": [51, 6], "31430": [51, 3], "31431": [51, 5], "31432": [51, 3], "31433": [51, 4], "31434": [51, 3], "31435": [51, 3], "31436": [51, 4], "31437": [51, 5], "31442": [52, 6], "31443": [52, 3], "31444": [52, 3], "31445": [52, 3], "31446": [52, 4], "31447": [52, 4], "31448": [52, 5], "31449": [52, 5], "31450": [52, 3], "31451": [52, 4], "31452": [52, 4], "31453": [52, 3], "31454": [52, 5], "31455": [52, 6], "31456": [52, 4], "31457": [52, 3], "31458": [52, 3], "31459": [52, 3], "31460": [52, 4], "31461": [52, 3], "31462": [52, 5], "31463": [52, 3], "31464": [52, 4], "31469": [53, 3], "31470": [53, 3], "31471": [53, 3], "31472": [53, 5], "31473": [53, 4], "31474": [53, 3], "31475": [53, 3], "31476": [53, 4], "31477": [53, 6], "31478": [53, 5], "31479": [53, 3], "31480": [53, 3], "31481": [53, 4], "31482": [53, 4], "31483": [53, 3], "31484": [53, 3], "31485": [53, 4], "31486": [53, 5], "31487": [53, 4], "31488": [53, 5], "31489": [53, 3], "31494": [55, 3], "31495": [55, 6], "31496": [55, 3], "31497": [55, 3], "31498": [55, 4], "31499": [55, 5], "31500": [55, 3], "31501": [55, 4], "31502": [55, 5], "31503": [55, 4], "31504": [55, 3], "31505": [55, 3], "31506": [55, 4], "31507": [55, 4], "31508": [55, 3], "31509": [55, 4], "31510": [55, 5], "31511": [55, 5], "31512": [55, 3], "31513": [55, 4], "31514": [55, 4], "31515": [55, 3], "31516": [55, 3], "31522": [56, 6], "31523": [56, 3], "31524": [56, 4], "31525": [56, 3], "31526": [56, 4], "31527": [56, 5], "31528": [56, 3], "31529": [56, 4], "31530": [56, 5], "31531": [56, 3], "31532": [56, 4], "31533": [56, 5], "31534": [56, 4], "31535": [56, 3], "31536": [56, 3], "31537": [56, 4], "31538": [56, 5], "31539": [56, 3], "31540": [56, 3], "31541": [56, 4], "31542": [56, 3], "31543": [56, 4], "31544": [56, 3], "31549": [57, 4], "31550": [57, 3], "31551": [57, 3], "31552": [57, 5], "31553": [57, 4], "31554": [57, 3], "31555": [57, 3], "31556": [57, 4], "31557": [57, 6], "31558": [57, 6], "31559": [57, 3], "31560": [57, 5], "31561": [57, 4], "31562": [57, 5], "31563": [57, 3], "31564": [57, 4], "31565": [57, 3], "31566": [57, 3], "31567": [57, 4], "31568": [57, 5], "31569": [57, 3], "31570": [57, 4], "31571": [57, 3], "31579": [58, 3], "31580": [58, 3], "31581": [58, 6], "31582": [58, 4], "31583": [58, 3], "31584": [58, 4], "31585": [58, 3], "31586": [58, 4], "31587": [58, 5], "31588": [58, 3], "31589": [58, 5], "31590": [58, 4], "31591": [58, 3], "31592": [58, 3], "31593": [58, 3], "31594": [58, 5], "31595": [58, 4], "31596": [58, 4], "31597": [58, 3], "31598": [58, 4], "31599": [58, 4], "31600": [58, 5], "31601": [58, 3], "31606": [59, 6], "31607": [59, 5], "31608": [59, 5], "31609": [59, 5], "31610": [59, 3], "31611": [59, 4], "31612": [59, 4], "31613": [59, 3], "31614": [59, 3], "31615": [59, 3], "31616": [59, 6], "31617": [59, 3], "31618": [59, 4], "31619": [59, 4], "31620": [59, 3], "31621": [59, 3], "31622": [59, 4], "31623": [59, 5], "31624": [59, 4], "31625": [59, 3], "31626": [59, 4], "31627": [59, 3], "31628": [59, 3], "31629": [59, 4], "31635": [61, 3], "31636": [61, 4], "31637": [61, 6], "31638": [61, 3], "31639": [61, 5], "31640": [61, 3], "31641": [61, 4], "31642": [61, 4], "31643": [61, 3], "31644": [61, 5], "31645": [61, 3], "31646": [61, 4], "31647": [61, 5], "31648": [61, 3], "31649": [61, 4], "31650": [61, 3], "31651": [61, 3], "31652": [61, 4], "31653": [61, 3], "31654": [61, 4], "31655": [61, 4], "31656": [61, 5], "31657": [61, 3], "31661": [62, 6], "31662": [62, 3], "31663": [62, 4], "31664": [62, 4], "31665": [62, 3], "31666": [62, 4], "31667": [62, 3], "31668": [62, 3], "31669": [62, 4], "31670": [62, 5], "31671": [62, 5], "31672": [62, 4], "31673": [62, 5], "31674": [62, 3], "31675": [62, 3], "31676": [62, 5], "31677": [62, 4], "31678": [62, 3], "31679": [62, 3], "31680": [62, 4], "31681": [62, 3], "31682": [62, 3], "31683": [62, 4] }, paintkits: { "0": ["Red Rock Roscoe", 0, 6], "1": ["Sand Cannon", 0, 6], "2": ["Wrapped Reviver", 0, 4], "3": ["Psychedelic Slugger", 0, 5], "4": ["Carpet Bomber", 0, 4], "5": ["Masked Mender", 0, 3], "6": ["Woodland Warrior", 0, 4], "7": ["Purple Range", 0, 5], "8": ["Sudden Flurry", 0, 5], "9": ["Forest Fire", 0, 3], "10": ["King of the Jungle", 0, 3], "11": ["Night Terror", 0, 4], "12": ["Backwoods Boomstick", 0, 3], "13": ["Woodsy Widowmaker", 0, 3], "14": ["Night Owl", 0, 3], "15": ["Tartan Torpedo", 1, 4], "16": ["Rustic Ruiner", 1, 3], "17": ["Barn Burner", 1, 3], "18": ["Homemade Heater", 1, 3], "19": ["Lumber From Down Under", 1, 4], "20": ["Iron Wood", 1, 2], "21": ["Country Crusher", 1, 2], "22": ["Plaid Potshotter", 1, 2], "23": ["Shot in the Dark", 1, 2], "24": ["Blasted Bombardier", 1, 2], "25": ["Reclaimed Reanimator", 1, 1], "26": ["Antique Annihilator", 1, 1], "27": ["Old Country", 1, 1], "28": ["American Pastoral", 1, 1], "29": ["Backcountry Blaster", 1, 1], "30": ["Bovine Blazemaker", 2, 4], "31": ["War Room", 2, 4], "32": ["Treadplate Tormenter", 2, 3], "33": ["Bogtrotter", 2, 3], "34": ["Earth, Sky and Fire", 2, 3], "35": ["Hickory Hole-Puncher", 2, 2], "36": ["Spruce Deuce", 2, 2], "37": ["Team Sprayer", 2, 2], "38": ["Rooftop Wrangler", 2, 2], "39": ["Civil Servant", 2, 1], "40": ["Citizen Pain", 2, 1], "41": ["Local Hero", 2, 1], "42": ["Mayor", 2, 1], "43": ["Smalltown Bringdown", 2, 1], "44": ["Civic Duty", 2, 1], "45": ["Liquid Asset", 3, 6], "46": ["Black Dahlia", 3, 4], "47": ["Lightning Rod", 3, 3], "48": ["Pink Elephant", 3, 5], "49": ["Flash Fryer", 3, 4], "50": ["Spark of Life", 3, 4], "51": ["Dead Reckoner", 3, 4], "52": ["Shell Shocker", 3, 5], "53": ["Current Event", 3, 5], "54": ["Turbine Torcher", 3, 3], "55": ["Brick House", 3, 3], "56": ["Sandstone Special", 3, 4], "57": ["Aqua Marine", 3, 3], "58": ["Low Profile", 3, 3], "59": ["Thunderbolt", 3, 6], "60": ["Autumn", 8, 1], "61": ["Nutcracker", 8, 1], "62": ["Pumpkin Patch", 8, 3], "63": ["Macabre Web", 8, 2], "64": ["Boneyard", 8, 3], "65": ["Wildwood", 8, 1], "66": ["Balloonicorn", 10, 5], "67": ["Rainbow", 10, 6], "68": ["Sweet Dreams", 10, 5], "69": ["Blue Mew", 10, 3], "70": ["Brain Candy", 10, 3], "71": ["Stabbed to Hell", 10, 3], "72": ["Flower Power", 10, 3], "73": ["Mister Cuddles", 10, 4], "74": ["Shot to Hell", 10, 3], "75": ["Torqued to Hell", 10, 4], "76": ["Coffin Nail", 9, 1], "77": ["Top Shelf", 9, 3], "78": ["Dressed to Kill", 9, 1], "79": ["High Roller's", 9, 2], "80": ["Warhawk", 11, 5], "81": ["Blitzkrieg", 11, 3], "82": ["Airwolf", 11, 3], "83": ["Corsair", 11, 3], "84": ["Butcher Bird", 11, 3], "85": ["Killer Bee", 11, 6], "86": ["Red Bear", 11, 5], "102": ["Wrapped Reviver Mk.II", 19, 4], "104": ["Carpet Bomber Mk.II", 19, 4], "105": ["Masked Mender Mk.II", 20, 3], "106": ["Woodland Warrior Mk.II", 19, 4], "109": ["Forest Fire Mk.II", 19, 3], "112": ["Backwoods Boomstick Mk.II", 20, 3], "113": ["Woodsy Widowmaker Mk.II", 19, 3], "114": ["Night Owl Mk.II", 19, 3], "120": ["Iron Wood Mk.II", 20, 2], "122": ["Plaid Potshotter Mk.II", 19, 2], "130": ["Bovine Blazemaker Mk.II", 20, 4], "139": ["Civil Servant Mk.II", 19, 1], "143": ["Smalltown Bringdown Mk.II", 20, 1], "144": ["Civic Duty Mk.II", 19, 1], "151": ["Dead Reckoner Mk.II", 20, 4], "160": ["Autumn Mk.II", 19, 2], "161": ["Nutcracker Mk.II", 20, 1], "163": ["Macabre Web Mk.II", 20, 2], "200": ["Bloom Buffed", 22, 3], "201": ["Quack Canvassed", 22, 3], "202": ["Bank Rolled", 22, 4], "203": ["Merc Stained", 22, 3], "204": ["Kill Covered", 22, 4], "205": ["Fire Glazed", 22, 6], "206": ["Pizza Polished", 22, 4], "207": ["Bonk Varnished", 22, 5], "208": ["Star Crossed", 22, 3], "209": ["Clover Camo'd", 22, 4], "210": ["Freedom Wrapped", 22, 5], "211": ["Cardboard Boxed", 22, 3], "212": ["Dream Piped", 22, 5], "213": ["Miami Element", 23, 6], "214": ["Neo Tokyo", 23, 4], "215": ["Geometrical Teams", 23, 3], "217": ["Bomber Soul", 23, 3], "218": ["Uranium", 23, 4], "220": ["Cabin Fevered", 23, 3], "221": ["Polar Surprise", 23, 3], "223": ["Hana", 23, 4], "224": ["Dovetailed", 23, 3], "225": ["Cosmic Calamity", 23, 4], "226": ["Hazard Warning", 23, 3], "228": ["Mosaic", 23, 5], "230": ["Jazzy", 23, 5], "232": ["Alien Tech", 23, 3], "234": ["Damascus and Mahogany", 23, 3], "235": ["Skull Study", 29, 4], "236": ["Haunted Ghosts", 29, 3], "237": ["Spectral Shimmered", 29, 4], "238": ["Spirit of Halloween", 29, 3], "239": ["Horror Holiday", 29, 3], "240": ["Totally Boned", 29, 3], "241": ["Electroshocked", 29, 6], "242": ["Ghost Town", 29, 5], "243": ["Tumor Toasted", 29, 5], "244": ["Calavera Canvas", 29, 4], "245": ["Snow Covered", 34, 4], "246": ["Frost Ornamented", 34, 4], "247": ["Smissmas Village", 34, 5], "248": ["Igloo", 34, 3], "249": ["Seriously Snowed", 34, 3], "250": ["Smissmas Camo", 34, 5], "251": ["Sleighin' Style", 34, 4], "252": ["Alpine", 34, 3], "253": ["Gift Wrapped", 34, 3], "254": ["Winterland Wrapped", 34, 6], "255": ["Helldriver", 37, 5], "256": ["Organ-ically Hellraised", 37, 3], "257": ["Spectrum Splattered", 37, 6], "258": ["Candy Coated", 37, 3], "259": ["Pumpkin Pied", 37, 5], "260": ["Sweet Toothed", 37, 4], "261": ["Crawlspace Critters", 37, 4], "262": ["Portal Plastered", 37, 3], "263": ["Death Deluxe", 37, 3], "264": ["Raving Dead", 37, 4], "265": ["Eyestalker", 37, 3], "266": ["Spider's Cluster", 37, 4], "267": ["Gourdy Green", 37, 3], "268": ["Mummified Mimic", 37, 5], "269": ["Spider Season", 37, 3], "270": ["Gingerbread Winner", 39, 3], "271": ["Saccharine Striped", 39, 5], "272": ["Elfin Enamel", 39, 4], "273": ["Peppermint Swirl", 39, 3], "275": ["Snow Globalization", 39, 3], "276": ["Gifting Mann's Wrapping Paper", 39, 3], "277": ["Snowflake Swirled", 39, 3], "278": ["Smissmas Spycrabs", 39, 4], "279": ["Frozen Aurora", 39, 4], "280": ["Starlight Serenity", 39, 6], "281": ["Frosty Delivery", 39, 5], "282": ["Glacial Glazed", 39, 3], "283": ["Cookie Fortress", 39, 4], "284": ["Sarsaparilla Sprayed", 42, 3], "285": ["Swashbuckled", 42, 4], "286": ["Skull Cracked", 42, 3], "287": ["Misfortunate", 42, 6], "289": ["Neon-ween", 42, 4], "290": ["Simple Spirits", 42, 3], "291": ["Broken Bones", 42, 5], "292": ["Potent Poison", 42, 3], "293": ["Searing Souls", 42, 3], "294": ["Party Phantoms", 42, 5], "295": ["Polter-Guised", 42, 4], "296": ["Kiln and Conquer", 42, 3], "297": ["Necromanced", 42, 4], "300": ["Yeti Coated", 21, 5], "301": ["Park Pigmented", 21, 6], "302": ["Mannana Peeled", 21, 3], "303": ["Macaw Masked", 21, 4], "304": ["Sax Waxed", 21, 5], "305": ["Anodized Aloha", 21, 3], "306": ["Bamboo Brushed", 21, 3], "307": ["Tiger Buffed", 21, 3], "308": ["Croc Dusted", 21, 4], "309": ["Piña Polished", 21, 4], "310": ["Leopard Printed", 21, 3], "390": ["Dragon Slayer", 24, 6], "391": ["Smissmas Sweater", 25, 4], "400": ["Ghoul Blaster", 46, 5], "401": ["Cream Corned", 46, 3], "402": ["Sunriser", 46, 3], "403": ["Sacred Slayer", 46, 6], "404": ["Metalized Soul", 46, 4], "405": ["Bonzo Gnawed", 46, 5], "406": ["Health and Hell", 46, 3], "407": ["Health and Hell (Green)", 46, 3], "408": ["Hypergon", 46, 3], "409": ["Pumpkin Plastered", 46, 4], "410": ["Chilly Autumn", 46, 4], "411": ["Steel Brushed", 49, 4], "412": ["Secretly Serviced", 49, 3], "413": ["Sky Stallion", 49, 6], "414": ["Bomb Carrier", 49, 3], "415": ["Business Class", 49, 5], "416": ["Deadly Dragon", 49, 5], "417": ["Team Serviced", 49, 3], "418": ["Warborn", 49, 4], "419": ["Pacific Peacemaker", 49, 3], "420": ["Mechanized Monster", 49, 4], "421": ["Stardust", 54, 5], "422": ["Team Detail", 54, 3], "423": ["Gobi Glazed", 54, 3], "424": ["Sleek Greek", 54, 3], "425": ["Graphite Gripped", 54, 4], "426": ["Stealth Specialist", 54, 4], "427": ["Piranha Mania", 54, 4], "428": ["Team Charged", 54, 3], "429": ["Brawler's Iron", 54, 3], "430": ["Necropolish", 54, 5], "431": ["Blackout", 54, 3], "432": ["Broken Record", 54, 6], "433": ["Sandwich Diner", 60, 4], "434": ["Beachy Boy", 60, 3], "435": ["Army Guns", 60, 3], "436": ["Taxi Cabbed", 60, 5], "437": ["Ocean Mapped", 60, 3], "438": ["Krak-coated", 60, 4], "439": ["Team Union", 60, 6], "440": ["Sideshow", 60, 3], "441": ["Storage War", 60, 5], "442": ["Die'n Dasher", 60, 4] }, effects: { "6": ["Green Confetti", "c"], "7": ["Purple Confetti", "c"], "8": ["Haunted Ghosts", "c"], "9": ["Green Energy", "c"], "10": ["Purple Energy", "c"], "11": ["Circling TF Logo", "c"], "12": ["Massed Flies", "c"], "13": ["Burning Flames", "c"], "14": ["Scorching Flames", "c"], "15": ["Searing Plasma", "c"], "16": ["Vivid Plasma", "c"], "17": ["Sunbeams", "c"], "18": ["Circling Peace Sign", "c"], "19": ["Circling Heart", "c"], "20": ["Map Stamps", "c"], "28": ["Genteel Smoke", "c"], "29": ["Stormy Storm", "c"], "30": ["Blizzardy Storm", "c"], "31": ["Nuts n' Bolts", "c"], "32": ["Orbiting Planets", "c"], "33": ["Orbiting Fire", "c"], "34": ["Bubbling", "c"], "35": ["Smoking", "c"], "36": ["Steaming", "c"], "37": ["Flaming Lantern", "c"], "38": ["Cloudy Moon", "c"], "39": ["Cauldron Bubbles", "c"], "40": ["Eerie Orbiting Fire", "c"], "43": ["Knifestorm", "c"], "44": ["Misty Skull", "c"], "45": ["Harvest Moon", "c"], "46": ["It's a Secret to Everybody", "c"], "47": ["Stormy 13th Hour", "c"], "56": ["Kill-a-Watt", "c"], "57": ["Terror-Watt", "c"], "58": ["Cloud 9", "c"], "59": ["Aces High", "c"], "60": ["Dead Presidents", "c"], "61": ["Miami Nights", "c"], "62": ["Disco Beat Down", "c"], "63": ["Phosphorous", "c"], "64": ["Sulphurous", "c"], "65": ["Memory Leak", "c"], "66": ["Overclocked", "c"], "67": ["Electrostatic", "c"], "68": ["Power Surge", "c"], "69": ["Anti-Freeze", "c"], "70": ["Time Warp", "c"], "71": ["Green Black Hole", "c"], "72": ["Roboactive", "c"], "73": ["Arcana", "c"], "74": ["Spellbound", "c"], "75": ["Chiroptera Venenata", "c"], "76": ["Poisoned Shadows", "c"], "77": ["Something Burning This Way Comes", "c"], "78": ["Hellfire", "c"], "79": ["Darkblaze", "c"], "80": ["Demonflame", "c"], "81": ["Bonzo the All-Gnawing", "c"], "82": ["Amaranthine", "c"], "83": ["Stare from Beyond", "c"], "84": ["The Ooze", "c"], "85": ["Ghastly Ghosts Jr", "c"], "86": ["Haunted Phantasm Jr", "c"], "87": ["Frostbite", "c"], "88": ["Molten Mallard", "c"], "89": ["Morning Glory", "c"], "90": ["Death at Dusk", "c"], "91": ["Abduction", "c"], "92": ["Atomic", "c"], "93": ["Subatomic", "c"], "94": ["Electric Hat Protector", "c"], "95": ["Magnetic Hat Protector", "c"], "96": ["Voltaic Hat Protector", "c"], "97": ["Galactic Codex", "c"], "98": ["Ancient Codex", "c"], "99": ["Nebula", "c"], "100": ["Death by Disco", "c"], "101": ["It's a Mystery to Everyone", "c"], "102": ["It's a Puzzle to Me", "c"], "103": ["Ether Trail", "c"], "104": ["Nether Trail", "c"], "105": ["Ancient Eldritch", "c"], "106": ["Eldritch Flame", "c"], "107": ["Neutron Star", "c"], "108": ["Tesla Coil", "c"], "109": ["Starstorm Insomnia", "c"], "110": ["Starstorm Slumber", "c"], "111": ["Brain Drain", "c"], "112": ["Open Mind", "c"], "113": ["Head of Steam", "c"], "114": ["Galactic Gateway", "c"], "115": ["The Eldritch Opening", "c"], "116": ["The Dark Doorway", "c"], "117": ["Ring of Fire", "c"], "118": ["Vicious Circle", "c"], "119": ["White Lightning", "c"], "120": ["Omniscient Orb", "c"], "121": ["Clairvoyance", "c"], "122": ["Fifth Dimension", "c"], "123": ["Vicious Vortex", "c"], "124": ["Menacing Miasma", "c"], "125": ["Abyssal Aura", "c"], "126": ["Wicked Wood", "c"], "127": ["Ghastly Grove", "c"], "128": ["Mystical Medley", "c"], "129": ["Ethereal Essence", "c"], "130": ["Twisted Radiance", "c"], "131": ["Violet Vortex", "c"], "132": ["Verdant Vortex", "c"], "133": ["Valiant Vortex", "c"], "134": ["Sparkling Lights", "c"], "135": ["Frozen Icefall", "c"], "136": ["Fragmented Gluons", "c"], "137": ["Fragmented Quarks", "c"], "138": ["Fragmented Photons", "c"], "139": ["Defragmenting Reality", "c"], "141": ["Fragmenting Reality", "c"], "142": ["Refragmenting Reality", "c"], "143": ["Snowfallen", "c"], "144": ["Snowblinded", "c"], "145": ["Pyroland Daydream", "c"], "147": ["Verdatica", "c"], "148": ["Aromatica", "c"], "149": ["Chromatica", "c"], "150": ["Prismatica", "c"], "151": ["Bee Swarm", "c"], "152": ["Frisky Fireflies", "c"], "153": ["Smoldering Spirits", "c"], "154": ["Wandering Wisps", "c"], "155": ["Kaleidoscope", "c"], "156": ["Green Giggler", "c"], "157": ["Laugh-O-Lantern", "c"], "158": ["Plum Prankster", "c"], "159": ["Pyroland Nightmare", "c"], "160": ["Gravelly Ghoul", "c"], "161": ["Vexed Volcanics", "c"], "162": ["Gourdian Angel", "c"], "163": ["Pumpkin Party", "c"], "164": ["Frozen Fractals", "c"], "165": ["Lavender Landfall", "c"], "166": ["Special Snowfall", "c"], "167": ["Divine Desire", "c"], "168": ["Distant Dream", "c"], "169": ["Violent Wintertide", "c"], "170": ["Blighted Snowstorm", "c"], "171": ["Pale Nimbus", "c"], "172": ["Genus Plasmos", "c"], "173": ["Serenus Lumen", "c"], "174": ["Ventum Maris", "c"], "175": ["Mirthful Mistletoe", "c"], "177": ["Resonation", "c"], "178": ["Aggradation", "c"], "179": ["Lucidation", "c"], "180": ["Stunning", "c"], "181": ["Ardentum Saturnalis", "c"], "182": ["Fragrancium Elementalis", "c"], "183": ["Reverium Irregularis", "c"], "185": ["Perennial Petals", "c"], "186": ["Flavorsome Sunset", "c"], "187": ["Raspberry Bloom", "c"], "188": ["Iridescence", "c"], "189": ["Tempered Thorns", "c"], "190": ["Devilish Diablo", "c"], "191": ["Severed Serration", "c"], "192": ["Shrieking Shades", "c"], "193": ["Restless Wraiths", "c"], "194": ["Restless Wraiths", "c"], "195": ["Infernal Wraith", "c"], "196": ["Phantom Crown", "c"], "197": ["Ancient Specter", "c"], "198": ["Viridescent Peeper", "c"], "199": ["Eyes of Molten", "c"], "200": ["Ominous Stare", "c"], "201": ["Pumpkin Moon", "c"], "202": ["Frantic Spooker", "c"], "203": ["Frightened Poltergeist", "c"], "204": ["Energetic Haunter", "c"], "205": ["Smissmas Tree", "c"], "206": ["Hospitable Festivity", "c"], "207": ["Condescending Embrace", "c"], "208": ["Condescending Embrace", "c"], "209": ["Sparkling Spruce", "c"], "210": ["Glittering Juniper", "c"], "211": ["Prismatic Pine", "c"], "212": ["Spiraling Lights", "c"], "213": ["Twisting Lights", "c"], "214": ["Stardust Pathway", "c"], "215": ["Flurry Rush", "c"], "216": ["Spark of Smissmas", "c"], "217": ["Spark of Smissmas", "c"], "218": ["Polar Forecast", "c"], "219": ["Shining Stag", "c"], "220": ["Holiday Horns", "c"], "221": ["Ardent Antlers", "c"], "222": ["Ardent Antlers", "c"], "223": ["Festive Lights", "c"], "224": ["Crustacean Sensation", "c"], "225": ["Crustacean Sensation", "c"], "226": ["Frosted Decadence", "c"], "227": ["Frosted Decadence", "c"], "228": ["Sprinkled Delights", "c"], "229": ["Terrestrial Favor", "c"], "230": ["Tropical Thrill", "c"], "231": ["Flourishing Passion", "c"], "232": ["Dazzling Fireworks", "c"], "233": ["Blazing Fireworks", "c"], "234": ["Shimmering Fireworks", "c"], "235": ["Twinkling Fireworks", "c"], "236": ["Sparkling Fireworks", "c"], "237": ["Glowing Fireworks", "c"], "238": ["Glimmering Fireworks", "c"], "239": ["Flying Lights", "c"], "240": ["Flying Lights", "c"], "241": ["Limelight", "c"], "242": ["Shining Star", "c"], "243": ["Cold Cosmos", "c"], "244": ["Refracting Fractals", "c"], "245": ["Startrance", "c"], "246": ["Startrance", "c"], "247": ["Starlush", "c"], "248": ["Starfire", "c"], "249": ["Stardust", "c"], "250": ["Contagious Eruption", "c"], "251": ["Daydream Eruption", "c"], "252": ["Volcanic Eruption", "c"], "253": ["Divine Sunlight", "c"], "254": ["Audiophile", "c"], "255": ["Soundwave", "c"], "256": ["Synesthesia", "c"], "257": ["Haunted Kraken", "c"], "258": ["Eerie Kraken", "c"], "259": ["Soulful Slice", "c"], "260": ["Horsemann's Hack", "c"], "261": ["Haunted Forever!", "c"], "262": ["Haunted Forever!", "c"], "263": ["Forever and Forever!", "c"], "264": ["Cursed Forever!", "c"], "265": ["Moth Plague", "c"], "266": ["Malevolent Monoculi", "c"], "267": ["Haunted Wick", "c"], "268": ["Haunted Wick", "c"], "269": ["Wicked Wick", "c"], "270": ["Spectral Wick", "c"], "271": ["Musical Maelstrom", "c"], "272": ["Verdant Virtuoso", "c"], "273": ["Silver Serenade", "c"], "274": ["Cosmic Constellations", "c"], "275": ["Cosmic Constellations", "c"], "276": ["Dazzling Constellations", "c"], "277": ["Tainted Frost", "c"], "278": ["Starlight Haze", "c"], "279": ["Hard Carry", "c"], "280": ["Hard Carry", "c"], "281": ["Jellyfish Field", "c"], "282": ["Jellyfish Field", "c"], "283": ["Jellyfish Hunter", "c"], "284": ["Jellyfish Jam", "c"], "285": ["Global Clusters", "c"], "286": ["Celestial Starburst", "c"], "287": ["Sylicone Succiduous", "c"], "288": ["Sakura Smoke Bomb", "c"], "289": ["Treasure Trove", "c"], "290": ["Bubble Breeze", "c"], "291": ["Fireflies", "c"], "292": ["Mountain Halo", "c"], "293": ["Celestial Summit", "c"], "294": ["Stellar Ascent", "c"], "295": ["Sapped", "c"], "296": ["Sapped", "c"], "297": ["Hellspawned Horns", "c"], "298": ["Hellspawned Horns", "c"], "299": ["Demonic Impaler", "c"], "300": ["Revenant's Rack", "c"], "301": ["Sixth Sense", "c"], "302": ["Sixth Sense", "c"], "303": ["Amygdala", "c"], "304": ["The Bone Zone", "c"], "305": ["Arachne's Web", "c"], "306": ["Acidic Climate", "c"], "307": ["Otherworldly Weather", "c"], "308": ["Nightmarish Storm", "c"], "309": ["Icestruck", "c"], "310": ["Icestruck", "c"], "311": ["Goldstruck", "c"], "312": ["Radiant Rivalry", "c"], "313": ["Radiant Rivalry", "c"], "314": ["Radiant Legacy", "c"], "315": ["Frosty Flavours", "c"], "316": ["Frosty Flavours", "c"], "317": ["Mint Frost", "c"], "318": ["North Star", "c"], "319": ["North Star", "c"], "320": ["Prettiest Star", "c"], "321": ["Festive Falling Star", "c"], "322": ["Lunar Lights", "c"], "323": ["Lunar Lights", "c"], "324": ["Fairy Lights", "c"], "325": ["Natural Lights", "c"], "327": ["Loyalist's Coronet", "c"], "328": ["Loyalist's Coronet", "c"], "329": ["Knight's Prideful Spirit", "c"], "330": ["Baron's Cherished Chaplet", "c"], "331": ["Lure of the Deep", "c"], "332": ["Lure of the Deep", "c"], "333": ["Violent Viridian", "c"], "334": ["Magenta Monstrum", "c"], "335": ["Rainbow Reverie", "c"], "336": ["Cuban Smoke", "c"], "337": ["Melting Mohawk", "c"], "338": ["Melting Mohawk", "c"], "339": ["Scorched Scalp", "c"], "340": ["Ignited Crest", "c"], "341": ["Rare Shine", "c"], "342": ["Distant Drift", "c"], "343": ["Distant Drift", "c"], "344": ["Warp Drive", "c"], "345": ["Overdrive", "c"], "346": ["Butterfly Season", "c"], "347": ["Butterfly Season", "c"], "348": ["Psycho-Delic", "c"], "349": ["Bewitching Bugs", "c"], "350": ["Spectral Fire", "c"], "351": ["Galactic Flame", "c"], "352": ["Revived Recharge", "c"], "353": ["Undead Electricity", "c"], "354": ["Frankencharged", "c"], "355": ["Phantom Plague", "c"], "356": ["Haunting Haze", "c"], "357": ["Vicious Vampires", "c"], "358": ["Ravenous Ravens", "c"], "359": ["Delightful Doves", "c"], "360": ["Searing Stove", "c"], "361": ["Searing Stove", "c"], "362": ["Über Blaze", "c"], "363": ["Über Blaze", "c"], "364": ["Sizzling", "c"], "365": ["Crystal Crown", "c"], "366": ["Crystal Crown", "c"], "367": ["Halcyon Halo", "c"], "368": ["Ghosts of Smissmas Time", "c"], "369": ["Aurora Skies", "c"], "370": ["Shining Bokeh", "c"], "371": ["Playful Aurora", "c"], "372": ["Frisky Morning", "c"], "373": ["Drunkard", "c"], "374": ["Blades of Betrayal", "c"], "375": ["Blades of Betrayal", "c"], "376": ["Death's Daggers", "c"], "377": ["Fully Charged", "c"], "378": ["Fully Charged", "c"], "379": ["Overcharged", "c"], "380": ["Piercing Headache", "c"], "381": ["Decimating Wind", "c"], "382": ["Ocean Swirl", "c"], "383": ["Ocean Swirl", "c"], "384": ["Toxic Swirl", "c"], "385": ["Candle Flame", "c"], "386": ["Candle Flame", "c"], "387": ["Sizzling Aroma", "c"], "388": ["Sizzling Aroma", "c"], "389": ["Toxic Aroma", "c"], "390": ["Current Conductor", "c"], "391": ["Current Conductor", "c"], "392": ["Sandy", "c"], "393": ["Chromatic Blaze", "c"], "394": ["Frostfire", "c"], "395": ["Spectrum Inferno", "c"], "396": ["Calm Snowfall", "c"], "397": ["Team Recognition", "c"], "398": ["Team Recognition", "c"], "399": ["Old Hire", "c"], "400": ["Old Hire", "c"], "401": ["Analog Fortress", "c"], "402": ["Winter Whiteout", "c"], "403": ["Midnight Frostfall", "c"], "404": ["Twilight Snowfall", "c"], "405": ["Cryogenic", "c"], "407": ["Umbral Lights", "c"], "408": ["Polar Prism", "c"], "409": ["Solar Singed", "c"], "410": ["Floral Growth", "c"], "411": ["Floral Growth", "c"], "412": ["Stellar Orbit", "c"], "413": ["Blissful Butterflies", "c"], "414": ["Blissful Butterflies", "c"], "415": ["Wispful Wings", "c"], "416": ["Flor de Muerto", "c"], "417": ["Flor de Muerto", "c"], "418": ["Autumn Breeze", "c"], "419": ["Spirit Swirl", "c"], "420": ["Ghost Swirl", "c"], "421": ["Fable Feathers", "c"], "422": ["Fable Feathers", "c"], "423": ["Fable Quills", "c"], "424": ["Grudge n' Drudge", "c"], "425": ["Boil n' Toil", "c"], "426": ["Screaming Soul", "c"], "427": ["Screeching Soul", "c"], "428": ["Shrieking Soul", "c"], "429": ["Celestial Aegis", "c"], "430": ["Celestial Aegis", "c"], "431": ["Celestial Dial", "c"], "432": ["Celestial Gyre", "c"], "433": ["Company Gift", "c"], "434": ["Company Gift", "c"], "435": ["Fimbulwinter", "c"], "436": ["Fimbulwinter", "c"], "437": ["Gilded Snowflakes", "c"], "438": ["Gilded Snowflakes", "c"], "439": ["Blessed Snowflakes", "c"], "701": ["Hot", "w"], "702": ["Isotope", "w"], "703": ["Cool", "w"], "704": ["Energy Orb", "w"], "3001": ["Showstopper", "t"], "3002": ["Showstopper", "t"], "3003": ["Holy Grail", "t"], "3004": ["'72", "t"], "3005": ["Fountain of Delight", "t"], "3006": ["Screaming Tiger", "t"], "3007": ["Skill Gotten Gains", "t"], "3008": ["Midnight Whirlwind", "t"], "3009": ["Silver Cyclone", "t"], "3010": ["Mega Strike", "t"], "3011": ["Haunted Phantasm", "t"], "3012": ["Ghastly Ghosts", "t"], "3013": ["Hellish Inferno", "t"], "3014": ["Spectral Swirl", "t"], "3015": ["Infernal Flames", "t"], "3016": ["Infernal Smoke", "t"], "3017": ["Acidic Bubbles of Envy", "t"], "3018": ["Flammable Bubbles of Attraction", "t"], "3019": ["Poisonous Bubbles of Regret", "t"], "3020": ["Roaring Rockets", "t"], "3021": ["Spooky Night", "t"], "3022": ["Ominous Night", "t"], "3023": ["Bewitched", "t"], "3024": ["Accursed", "t"], "3025": ["Enchanted", "t"], "3026": ["Static Mist", "t"], "3027": ["Eerie Lightning", "t"], "3028": ["Terrifying Thunder", "t"], "3029": ["Jarate Shock", "t"], "3030": ["Nether Void", "t"], "3031": ["Good-Hearted Goodies", "t"], "3032": ["Wintery Wisp", "t"], "3033": ["Arctic Aurora", "t"], "3034": ["Winter Spirit", "t"], "3035": ["Festive Spirit", "t"], "3036": ["Magical Spirit", "t"], "3037": ["Spectral Escort", "t"], "3038": ["Astral Presence", "t"], "3039": ["Arcane Assistance", "t"], "3040": ["Arcane Assistance", "t"], "3041": ["Emerald Allurement", "t"], "3042": ["Pyrophoric Personality", "t"], "3043": ["Spellbound Aspect", "t"], "3044": ["Static Shock", "t"], "3045": ["Veno Shock", "t"], "3046": ["Toxic Terrors", "t"], "3047": ["Arachnid Assault", "t"], "3048": ["Creepy Crawlies", "t"], "3049": ["Delightful Star", "t"], "3050": ["Frosted Star", "t"], "3051": ["Apotheosis", "t"], "3052": ["Ascension", "t"], "3053": ["Reindoonicorn Rancher", "t"], "3054": ["Reindoonicorn Rancher", "t"], "3055": ["Twinkling Lights", "t"], "3056": ["Shimmering Lights", "t"], "3059": ["Spectral Shackles", "t"], "3060": ["Cursed Confinement", "t"], "3061": ["Cavalier de Carte", "t"], "3062": ["Cavalier de Carte", "t"], "3063": ["Hollow Flourish", "t"], "3064": ["Magic Shuffle", "t"], "3065": ["Vigorous Pulse", "t"], "3066": ["Thundering Spirit", "t"], "3067": ["Galvanic Defiance", "t"], "3068": ["Wispy Halos", "t"], "3069": ["Nether Wisps", "t"], "3070": ["Aurora Borealis", "t"], "3071": ["Aurora Australis", "t"], "3072": ["Aurora Polaris", "t"], "3073": ["Amethyst Winds", "t"], "3074": ["Golden Gusts", "t"], "3075": ["Smissmas Swirls", "t"], "3076": ["Smissmas Swirls", "t"], "3077": ["Minty Cypress", "t"], "3078": ["Pristine Pine", "t"], "3079": ["Sparkly Spruce", "t"], "3080": ["Sparkly Spruce", "t"], "3081": ["Festive Fever", "t"], "3082": ["Festive Fever", "t"], "3083": ["Golden Glimmer", "t"], "3084": ["Frosty Silver", "t"], "3085": ["Glamorous Dazzle", "t"], "3086": ["Glamorous Dazzle", "t"], "3087": ["Sublime Snowstorm", "t"], "3088": ["Marigold Ritual", "t"], "3089": ["Marigold Ritual", "t"], "3090": ["Pungent Poison", "t"], "3091": ["Blazed Brew", "t"], "3092": ["Mysterious Mixture", "t"], "3093": ["Linguistic Deviation", "t"], "3094": ["Aurelian Seal", "t"], "3095": ["Runic Imprisonment", "t"], "3096": ["Runic Imprisonment", "t"], "3097": ["Prismatic Haze", "t"], "3098": ["Rising Ritual", "t"], "3099": ["Rising Ritual", "t"], "3100": ["Bloody Grip", "t"], "3101": ["Bloody Grip", "t"], "3102": ["Toxic Grip", "t"], "3103": ["Infernal Grip", "t"], "3104": ["Death Grip", "t"], "3105": ["Charged Arcane", "t"], "3106": ["Thunderous Rage", "t"], "3107": ["Convulsive Fiery", "t"], "3108": ["Festivized Formation", "t"], "3109": ["Festivized Formation", "t"], "3110": ["Twirling Spirits", "t"], "3111": ["Squash n' Twist", "t"], "3112": ["Midnight Sparklers", "t"], "3113": ["Boundless Blizzard", "t"], "3114": ["Solar Scorched", "t"], "3115": ["Deepsea Rave", "t"], "3116": ["Deepsea Rave", "t"], "3117": ["Blooming Beacon", "t"], "3118": ["Beaming Beacon", "t"], "3119": ["Blazing Beacon", "t"], "3120": ["Floppin' Frenzy", "t"], "3121": ["Pastel Trance", "t"], "3122": ["Pastel Trance", "t"], "3123": ["Wildflower Meadows", "t"], "3124": ["Deep-Sea Devourer", "t"], "3125": ["Eldritch Horror", "t"], "3126": ["Autumn Leaves", "t"], "3127": ["Dead Man's Party", "t"], "3128": ["Potion Explosion", "t"], "3129": ["Haunted Cremation", "t"], "3130": ["Cremation", "t"], "3131": ["Snowfall", "t"], "3132": ["Galactic Connection", "t"], "3133": ["Galactic Connection", "t"], "3134": ["Dark Twilight", "t"], "3135": ["Eldritch Rift", "t"], "3136": ["Selfless Sensation", "t"], "3137": ["Distant Desire", "t"], "3138": ["Glamorous Glance", "t"], "3139": ["Permafrost Essence", "t"], "3140": ["Permafrost Essence", "t"], "3141": ["Arctic Delight", "t"], "3142": ["Winning Spirit", "t"], "3143": ["Petal Prance", "t"], "3144": ["Petal Prance", "t"], "3145": ["Dragonflies' Embrace", "t"], "3146": ["Dragonflies' Embrace", "t"], "3147": ["Dragonflies' Nature", "t"], "3148": ["Dragonflies' Lucent", "t"], "3149": ["Electrocution", "t"], "3150": ["Electrocution", "t"], "3151": ["Distress Signal", "t"], "3152": ["Distress Signal", "t"], "3153": ["Carioca's Call", "t"], "3154": ["Fiesta Royale", "t"], "3155": ["Fiesta Royale", "t"], "3156": ["Grand Jubilee", "t"], "3157": ["Elemental", "t"], "3158": ["Elemental", "t"], "3159": ["Godlike", "t"], "3160": ["Teamwork Valorance", "t"], "3161": ["Teamwork Valorance", "t"], "3162": ["Legacy Logo", "t"], "3163": ["Desert Wind", "t"], "3164": ["Monsoon Season", "t"], "3165": ["Bountiful Riches", "t"], "3166": ["Bountiful Riches", "t"], "3167": ["Luxurious Lover", "t"], "3168": ["Amatory", "t"], "3169": ["Amatory", "t"], "3170": ["Electrum", "t"], "3171": ["Sakura Blessings", "t"], "3172": ["Sakura Blessings", "t"], "3173": ["Violent Violets", "t"], "3174": ["Power Pressure", "t"], "3175": ["Power Pressure", "t"], "3176": ["Magnifying Momentum", "t"], "3177": ["Charging Catalyst", "t"], "3178": ["Amplifying Aura", "t"], "3179": ["Mystic Fusion", "t"], "3180": ["Obnoxious Confetti", "t"], "3181": ["Lovable Confetti", "t"], "3182": ["Confetti Celebration", "t"], "3183": ["Heavy Rain", "t"], "3184": ["Pumpkin Patch", "t"], "3185": ["Snowy Day", "t"], "3186": ["Snowy Spirit", "t"], "3187": ["Snowy Spirit", "t"], "3188": ["Lavender Sensation", "t"], "3189": ["Verdant Phenomenon", "t"], "3190": ["Award Winning", "t"], "3191": ["Award Winning", "t"], "3192": ["Operatic Triumph", "t"], "3193": ["Tangled Lights", "t"], "3194": ["Seamine", "t"], "3195": ["Seamine", "t"], "3196": ["Iconic Outline", "t"], "3197": ["Iconic Outline", "t"], "3198": ["Subtle Silhouette", "t"], "3199": ["Ocean Reef", "t"], "3200": ["Lost Signal", "t"], "3201": ["Summer Wave", "t"], "3202": ["Shark Attack", "t"], "3203": ["Hazardous Gas", "t"], "3204": ["Phantasmal Fog", "t"], "3205": ["Haunted Mist", "t"], "3206": ["Split Malice", "t"], "3207": ["Split Malice", "t"], "3208": ["Void Crawlers", "t"], "3209": ["Fossil Fueled", "t"], "3210": ["Tar Pit", "t"], "3211": ["Morbidly Beast", "t"], "3212": ["Morbidly Beast", "t"], "3213": ["Snow Dome", "t"], "3214": ["Snow Dome", "t"], "3215": ["Scorching Sensation", "t"], "3216": ["Burning Sensation", "t"], "3217": ["Galactic Dust", "t"], "3218": ["Galactic Cloud", "t"], "3219": ["Aurora Aura", "t"], "3220": ["Aurora Aura", "t"], "3221": ["Northern Nights", "t"], "3222": ["Chilling Mist", "t"], "3223": ["Circuit Break", "t"], "3224": ["Wheat Field", "t"], "3225": ["Luminous Drift", "t"], "3226": ["Luminous Drift", "t"], "3227": ["Luminous Shift", "t"], "3228": ["Showtime Spotlights", "t"], "3229": ["Deep Dive", "t"], "3230": ["Electric Impulse", "t"], "3231": ["Electric Impulse", "t"], "3232": ["Primordial Ooze", "t"], "3233": ["Geiger Breaker", "t"], "3234": ["Sulfuric Acid", "t"], "3235": ["Shroud of Darkness", "t"], "3236": ["Gradient Gale", "t"], "3237": ["Gradient Gale", "t"], "3238": ["Amethyst Gale", "t"], "3239": ["Gamma Rays", "t"], "3240": ["Gamma Rays", "t"], "3241": ["Meltdown", "t"], "3242": ["Radioactive", "t"], "3243": ["Hexed Helix", "t"], "3244": ["Twisting Trance", "t"], "3245": ["Wicked Whirl", "t"], "3246": ["Rivalry Surge", "t"], "3247": ["Rivalry Surge", "t"], "3248": ["Boreal Maelstrom", "t"], "3249": ["Ornamental Orb", "t"], "3250": ["Splendent Snow Festival", "t"], "3251": ["Splendent Snow Festival", "t"], "3252": ["Alluring Snow Festival", "t"], "3253": ["Mystic Snow Festival", "t"] }, qualities: { "0": "Normal", "1": "Genuine", "2": "rarity2", "3": "Vintage", "4": "rarity3", "5": "Unusual", "6": "Unique", "7": "Community", "8": "Valve", "9": "Self-Made", "10": "Customized", "11": "Strange", "12": "Completed", "13": "Haunted", "14": "Collector's", "15": "Decorated Weapon" } };

  // shared/schema.js
  var QUALITIES = Object.fromEntries(Object.entries(schema_data_default.qualities).map(([id, name]) => [Number(id), name]));
  var QUALITY_IDS = Object.fromEntries(Object.entries(QUALITIES).map(([id, name]) => [name.toLowerCase(), Number(id)]));
  function qualityName(id) {
    return QUALITIES[Number(id)] ?? null;
  }
  function qualityId(name) {
    return QUALITY_IDS[String(name).toLowerCase()] ?? null;
  }
  var GRADES = schema_data_default.grades;
  function toInfo(collectionIndex, gradeId) {
    const grade = GRADES[gradeId];
    return {
      collection: collectionIndex >= 0 ? schema_data_default.collections[collectionIndex] : null,
      grade: grade ? grade.name : null,
      gradeColor: grade ? grade.color : null
    };
  }
  function collectionInfo({ defindex, paintkit } = {}) {
    const byDefindex = defindex != null ? schema_data_default.items[String(defindex)] : null;
    if (byDefindex && byDefindex[0] >= 0) return toInfo(...byDefindex);
    const byPaintkit = paintkit != null ? schema_data_default.paintkits[String(paintkit)] : null;
    if (byPaintkit && (byPaintkit[1] >= 0 || byPaintkit[2])) return toInfo(byPaintkit[1], byPaintkit[2]);
    if (byDefindex) return toInfo(...byDefindex);
    return null;
  }
  function paintkitName(id) {
    return schema_data_default.paintkits[String(id)]?.[0] ?? null;
  }
  function paintkitId(name) {
    const wanted = String(name).toLowerCase();
    for (const [id, [pkName]] of Object.entries(schema_data_default.paintkits)) if (pkName.toLowerCase() === wanted) return Number(id);
    return null;
  }
  var EFFECT_TYPES = { c: "cosmetic", w: "weapon", t: "taunt" };
  var EFFECTS = Object.entries(schema_data_default.effects).map(([id, [name, type]]) => ({ id: Number(id), name, type: EFFECT_TYPES[type] }));
  var effectById = new Map(EFFECTS.map((e) => [e.id, e]));
  var effectByName = new Map(EFFECTS.map((e) => [e.name.toLowerCase(), e]));
  function effectName(id) {
    return effectById.get(Number(id))?.name ?? null;
  }
  function effectId(name) {
    return effectByName.get(String(name).toLowerCase())?.id ?? null;
  }
  function effectsOfType(type) {
    return EFFECTS.filter((e) => e.type === type);
  }
  var EFFECT_NAMES_LONGEST_FIRST = EFFECTS.map((e) => e.name).sort((a, b) => b.length - a.length);
  var SCHEMA_DATE = schema_data_default.generatedAt;

  // shared/item.js
  var WEARS = ["Factory New", "Minimal Wear", "Field-Tested", "Well-Worn", "Battle Scarred"];
  var KILLSTREAKS = ["", "Killstreak", "Specialized Killstreak", "Professional Killstreak"];
  var NAME_QUALITIES = ["Strange", "Vintage", "Genuine", "Haunted", "Collector's", "Self-Made", "Community", "Valve", "Normal", "Unusual", "Decorated Weapon"];
  var UNIQUE = 6;
  var UNUSUAL = 5;
  var STRANGE = 11;
  var DECORATED = 15;
  var WEAPON_EFFECTS = new Set(EFFECTS.filter((e) => e.type === "weapon").map((e) => e.name));
  function emptyItem() {
    return {
      defindex: null,
      quality: UNIQUE,
      elevated: false,
      effectId: null,
      effectName: null,
      baseName: "",
      properName: "",
      craftable: true,
      australium: false,
      festivized: false,
      killstreak: 0,
      wear: null,
      paintkit: null,
      paintkitName: null,
      target: null,
      output: null,
      outputQuality: null
      // kits and fabricators: td-, od-, oq-
    };
  }
  function stripPrefix(text, prefix) {
    return text.toLowerCase().startsWith(prefix.toLowerCase() + " ") ? text.slice(prefix.length + 1) : null;
  }
  function parseFullName(fullName) {
    const item = emptyItem();
    let rest = String(fullName).replace(/\s+/g, " ").trim().replace(/^★\s*/, "");
    let next;
    if ((next = stripPrefix(rest, "Non-Craftable")) ?? (next = stripPrefix(rest, "Uncraftable"))) {
      item.craftable = false;
      rest = next;
    }
    const wear = rest.match(/\s*\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle Scarred)\)$/);
    if (wear) {
      item.wear = WEARS.indexOf(wear[1]) + 1;
      rest = rest.slice(0, wear.index);
    }
    let strange = false;
    if (next = stripPrefix(rest, "Strange")) {
      strange = true;
      rest = next;
    }
    let quality = null;
    for (const name of NAME_QUALITIES) {
      if (name === "Strange") continue;
      if (next = stripPrefix(rest, name)) {
        quality = qualityId(name);
        rest = next;
        break;
      }
    }
    if (quality === null || quality === UNUSUAL) {
      for (const effect of EFFECT_NAMES_LONGEST_FIRST) {
        if (next = stripPrefix(rest, effect)) {
          if (quality !== UNUSUAL && WEAPON_EFFECTS.has(effect)) continue;
          item.effectName = effect;
          item.effectId = effectId(effect);
          quality = UNUSUAL;
          rest = next;
          break;
        }
      }
    }
    if (next = stripPrefix(rest, "Festivized")) {
      item.festivized = true;
      rest = next;
    }
    for (let tier = 3; tier >= 1; tier--) {
      if (next = stripPrefix(rest, KILLSTREAKS[tier])) {
        item.killstreak = tier;
        rest = next;
        break;
      }
    }
    if ((next = stripPrefix(rest, "Australium")) && !/^gold\b/i.test(next)) {
      item.australium = true;
      rest = next;
    }
    if (quality === null) quality = strange ? STRANGE : item.wear ? DECORATED : UNIQUE;
    else if (strange) item.elevated = true;
    item.quality = quality;
    item.properName = rest;
    item.baseName = rest.replace(/^The /, "");
    if (item.wear) {
      const words = item.baseName.split(" ");
      for (let i = words.length - 1; i > 0; i--) {
        const id = paintkitId(words.slice(0, i).join(" "));
        if (id !== null) {
          item.paintkit = id;
          item.paintkitName = words.slice(0, i).join(" ");
          break;
        }
      }
    }
    return item;
  }
  function toSku(item) {
    if (item.defindex == null) return null;
    const parts = [item.defindex, item.quality];
    if (item.effectId) parts.push(`u${item.effectId}`);
    if (item.australium) parts.push("australium");
    if (!item.craftable) parts.push("uncraftable");
    if (item.wear) parts.push(`w${item.wear}`);
    if (item.paintkit != null) parts.push(`pk${item.paintkit}`);
    if (item.elevated) parts.push("strange");
    if (item.killstreak) parts.push(`kt-${item.killstreak}`);
    if (item.target) parts.push(`td-${item.target}`);
    if (item.festivized) parts.push("festive");
    if (item.output) parts.push(`od-${item.output}`);
    if (item.outputQuality) parts.push(`oq-${item.outputQuality}`);
    return parts.join(";");
  }
  function parseSku(sku) {
    const item = emptyItem();
    const [defindex, quality, ...attrs] = String(sku).split(";");
    item.defindex = defindex === "null" || defindex === "" ? null : Number(defindex);
    item.quality = Number(quality);
    for (const attr of attrs) {
      if (/^u\d+$/.test(attr)) {
        item.effectId = Number(attr.slice(1));
        item.effectName = effectName(item.effectId);
      } else if (attr === "australium") item.australium = true;
      else if (attr === "uncraftable") item.craftable = false;
      else if (/^w\d$/.test(attr)) item.wear = Number(attr.slice(1));
      else if (/^pk\d+$/.test(attr)) {
        item.paintkit = Number(attr.slice(2));
        item.paintkitName = paintkitName(item.paintkit);
      } else if (attr === "strange") item.elevated = true;
      else if (/^kt-\d$/.test(attr)) item.killstreak = Number(attr.slice(3));
      else if (attr === "festive") item.festivized = true;
      else if (/^td-\d+$/.test(attr)) item.target = Number(attr.slice(3));
      else if (/^od-\d+$/.test(attr)) item.output = Number(attr.slice(3));
      else if (/^oq-\d+$/.test(attr)) item.outputQuality = Number(attr.slice(3));
    }
    return item;
  }
  function isUnusual(item) {
    return item.quality === UNUSUAL || !!item.effectId;
  }
  function modifiers(item) {
    return [
      item.festivized ? "Festivized" : "",
      KILLSTREAKS[item.killstreak] ?? "",
      item.australium ? "Australium" : ""
    ].filter(Boolean);
  }
  function wearSuffix(item) {
    return item.wear ? ` (${WEARS[item.wear - 1]})` : "";
  }
  function bptfName(item, { proper = false } = {}) {
    const parts = [];
    if (!item.craftable) parts.push("Non-Craftable");
    if (item.elevated) parts.push("Strange");
    if (isUnusual(item)) {
      if (item.effectName) parts.push(item.effectName);
      else parts.push("Unusual");
    } else if (item.quality !== UNIQUE && item.quality !== DECORATED) {
      parts.push(qualityName(item.quality));
    }
    parts.push(...modifiers(item));
    const base = proper && parts.length === 0 ? item.properName || item.baseName : item.baseName;
    parts.push(base);
    return parts.join(" ") + wearSuffix(item);
  }
  function marketName(item) {
    const parts = [];
    if (item.elevated) parts.push("Strange");
    if (isUnusual(item)) parts.push("Unusual");
    else if (item.quality !== UNIQUE && item.quality !== DECORATED) parts.push(qualityName(item.quality));
    parts.push(...modifiers(item));
    parts.push(parts.length === 0 ? item.properName || item.baseName : item.baseName);
    return parts.join(" ") + wearSuffix(item);
  }
  function bptfQualityPath(item) {
    if (item.wear && item.quality !== STRANGE && !(item.elevated && isUnusual(item))) return qualityName(DECORATED);
    const name = qualityName(item.quality) ?? "Unique";
    return item.elevated && item.quality !== STRANGE ? `Strange ${name}` : name;
  }
  function bptfStatsName(item) {
    let base = item.baseName;
    if (item.wear && item.paintkitName && base.startsWith(item.paintkitName + " ")) {
      base = `${item.paintkitName} | ${base.slice(item.paintkitName.length + 1)}`;
    }
    return [...modifiers(item), base].join(" ") + wearSuffix(item);
  }

  // shared/site-links.js
  var enc = encodeURIComponent;
  function slugify(text) {
    return String(text).toLowerCase().replace(/[★'’!(|):.,]/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
  }
  function today() {
    return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  }
  var SITES = {
    marketplace: {
      name: "Marketplace.tf",
      icon: "https://marketplace.tf/favicon.ico",
      url: (item) => {
        const sku = toSku(item);
        return sku ? `https://marketplace.tf/items/tf2/${sku}` : null;
      }
    },
    stn: {
      name: "STN.tf",
      icon: "https://stntrading.eu/assets/img/logos/icon.svg",
      url: (item) => {
        const prefix = item.craftable ? "" : "Non-Craftable ";
        const name = isUnusual(item) && item.effectName ? `${prefix}Unusual ${item.effectName} ${item.baseName}` : prefix + marketName(item);
        return `https://stntrading.eu/item/tf2/${name.split(" ").map(enc).join("+")}`;
      }
    },
    mannco: {
      name: "Mannco.store",
      icon: "https://mannco.store/favicon.ico",
      url: (item) => {
        const slug = isUnusual(item) && item.effectName ? slugify(`${item.effectName} Unusual ${item.baseName}`) : (item.craftable ? "" : "uncraftable-") + slugify(marketName(item));
        return `https://mannco.store/item/440-${slug}`;
      }
    },
    gladiator: {
      name: "Gladiator.tf",
      icon: "https://gladiator.tf/favicon.ico",
      url: (item) => `https://gladiator.tf/sales?item=${enc(bptfName(item))}`
    },
    snapshots: {
      name: "Next snapshots",
      icon: "https://next.backpack.tf/favicon.ico",
      url: (item) => `https://next.backpack.tf/classifieds/snapshots/${enc(bptfName(item))}`
    },
    archivist: {
      name: "Archivist.tf",
      icon: "https://archivist.tf/favicon.ico",
      url: (item) => `https://archivist.tf/history?item=${enc(bptfName(item))}&at=${today()}`
    },
    bptf: {
      name: "Backpack.tf",
      icon: "https://backpack.tf/favicon.ico",
      url: (item) => {
        if (!item.baseName) return null;
        const path2 = [
          enc(bptfQualityPath(item)),
          enc(bptfStatsName(item)),
          "Tradable",
          item.craftable ? "Craftable" : "Non-Craftable"
        ];
        if (item.effectId) path2.push(item.effectId);
        return `https://backpack.tf/stats/${path2.join("/")}`;
      }
    },
    bptfClassifieds: {
      name: "Backpack.tf classifieds",
      icon: "https://backpack.tf/favicon.ico",
      url: (item) => {
        const params = new URLSearchParams({ item: item.baseName, quality: String(item.quality) });
        if (item.effectId) params.set("particle", item.effectId);
        if (!item.craftable) params.set("craftable", "-1");
        if (item.killstreak) params.set("killstreak_tier", item.killstreak);
        if (item.australium) params.set("australium", "1");
        if (item.elevated) params.set("elevated", "11");
        if (item.wear) params.set("wear_tier", item.wear);
        return `https://backpack.tf/classifieds?${params}`;
      }
    },
    scm: {
      name: "Steam Market",
      icon: "https://steamcommunity.com/favicon.ico",
      url: (item) => item.craftable ? `https://steamcommunity.com/market/listings/440/${enc(marketName(item))}` : null
    },
    pricedb: {
      name: "PriceDB",
      icon: "https://pricedb.io/favicon.ico",
      url: (item) => {
        const sku = toSku(item);
        return sku ? `https://pricedb.io/item/${enc(sku)}` : null;
      }
    }
  };

  // shared/ui.js
  var CSS = `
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
  function collectionBadge(info) {
    if (!info || !info.collection && !info.grade) return null;
    addStyle(CSS, "potato-ui-collection");
    return el(
      "div",
      { className: "potato-collection", title: "Collection and grade (Potato)" },
      info.collection && el("span", { className: "potato-collection-name" }, "📦 ", info.collection),
      info.grade && el("span", { className: "potato-grade", style: { color: info.gradeColor, "--potato-grade-color": info.gradeColor } }, `${info.grade} Grade`)
    );
  }

  // shared/gm.js
  function gmRequest(url, { method = "GET", headers, data, timeout = 15e3, responseType } = {}) {
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method,
        url,
        headers,
        data,
        timeout,
        responseType,
        onload: (res) => {
          if (res.status >= 200 && res.status < 300) resolve(res);
          else reject(new Error(`HTTP ${res.status} for ${url}`));
        },
        onerror: () => reject(new Error(`Request failed: ${url}`)),
        ontimeout: () => reject(new Error(`Request timed out: ${url}`))
      });
    });
  }
  async function gmJson(url, options) {
    const res = await gmRequest(url, options);
    return typeof res.response === "object" && res.response !== null && options?.responseType === "json" ? res.response : JSON.parse(res.responseText);
  }
  async function cached(key, ttlMs, load) {
    const entry = GM_getValue(key, null);
    if (entry && Date.now() - entry.at < ttlMs) return entry.value;
    try {
      const value = await load();
      GM_setValue(key, { at: Date.now(), value });
      return value;
    } catch (err) {
      if (entry) return entry.value;
      throw err;
    }
  }
  function cacheAge(key) {
    const entry = GM_getValue(key, null);
    return entry ? Date.now() - entry.at : null;
  }

  // shared/autobot.js
  var CACHE_KEY = "sku_by_name";
  function readCache() {
    return GM_getValue(CACHE_KEY, {});
  }
  function clearSkuCache() {
    GM_setValue(CACHE_KEY, {});
  }
  async function skuFromName(name) {
    const cache = readCache();
    if (cache[name]) return cache[name];
    const data = await gmJson(`https://schema.autobot.tf/getSku/fromName/${encodeURIComponent(name)}`);
    if (!data?.success || !data.sku) throw new Error(data?.message ?? `no SKU for ${name}`);
    GM_setValue(CACHE_KEY, { ...readCache(), [name]: data.sku });
    return data.sku;
  }
  async function skusFromNames(names) {
    const cache = readCache();
    const missing = [...new Set(names)].filter((name) => !cache[name]);
    if (missing.length) {
      const res = await gmRequest("https://schema.autobot.tf/getSku/fromNameBulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        data: JSON.stringify(missing)
      });
      const body = JSON.parse(res.responseText);
      const skus = body.skus ?? body.result ?? body.items ?? body;
      if (Array.isArray(skus)) missing.forEach((name, i) => skus[i] && (cache[name] = typeof skus[i] === "string" ? skus[i] : skus[i].sku));
      else if (skus && typeof skus === "object") Object.assign(cache, skus);
      GM_setValue(CACHE_KEY, cache);
    }
    return Object.fromEntries(names.map((name) => [name, cache[name] ?? null]));
  }

  // shared/key-price.js
  var TTL = 12 * 60 * 60 * 1e3;
  var DEFAULT_KEY_REF = 60;
  var DEFAULT_KEY_USD = 1.8;
  async function keyPriceRef() {
    try {
      return await cached("key_price_ref", TTL, async () => {
        const data = await gmJson("https://pricedb.io/api/item/5021;6");
        const metal = Number(data?.buy?.metal ?? data?.sell?.metal);
        if (!(metal > 0)) throw new Error("no key price in pricedb.io response");
        return metal;
      });
    } catch (err) {
      console.warn("[Potato] key price (ref):", err);
      return DEFAULT_KEY_REF;
    }
  }
  async function keyPriceUsd() {
    try {
      return await cached("key_price_usd", TTL, async () => {
        const data = await gmJson("https://backpack.tf/item/get_third_party_prices/Unique/Mann%20Co.%20Supply%20Crate%20Key/Tradable/Craftable");
        const usd = Number(String(data?.prices?.mp?.lowest_price ?? "").replace("$", ""));
        if (!(usd > 0)) throw new Error("no Marketplace.tf key price");
        return usd;
      });
    } catch (err) {
      console.warn("[Potato] key price (USD):", err);
      return DEFAULT_KEY_USD;
    }
  }

  // shared/currency.js
  function parsePrice(text) {
    const value = String(text ?? "").trim();
    if (!value) return null;
    let keys = 0;
    let metal = 0;
    let matched = false;
    for (const part of value.split(/\s*,\s*/)) {
      const m = part.match(/^(\d+(?:[.,]\d+)?)\s*(keys?|ref|refined)$/i);
      if (!m) return null;
      const amount = Number(m[1].replace(",", "."));
      if (/^key/i.test(m[2])) keys += amount;
      else metal += amount;
      matched = true;
    }
    return matched ? { keys, metal: Math.round(metal * 100) / 100 } : null;
  }
  function formatKeys(keys) {
    return `${keys} ${keys === 1 ? "key" : "keys"}`;
  }
  function formatRef(metal) {
    return `${Math.round(metal * 100) / 100} ref`;
  }
  function priceParts({ keys = 0, metal = 0 }) {
    const parts = [];
    if (keys) parts.push(formatKeys(keys));
    if (metal) parts.push(formatRef(metal));
    return parts.length ? parts : [formatRef(0)];
  }
  function refToScrap(metal) {
    const whole = Math.trunc(metal);
    return whole * 9 + Math.round((metal - whole) * 100 / 11);
  }
  function scrapToRef(scrap) {
    const whole = Math.trunc(scrap / 9);
    return Number((whole + (scrap - whole * 9) * 0.11).toFixed(2));
  }

  // scripts/stn-classifieds/src/bptf-orders.js
  var TTL2 = 30 * 60 * 1e3;
  var STABILITY_COUNT = 3;
  var cacheKey = (sku) => `bptf_orders2:${sku}`;
  function toScrap({ keys = 0, metal = 0 }, keyRef) {
    return keys * refToScrap(keyRef) + refToScrap(metal);
  }
  function stability(prices) {
    if (prices.length < STABILITY_COUNT) return null;
    const max = Math.max(...prices);
    const min = Math.min(...prices);
    const avg = prices.reduce((sum, p) => sum + p, 0) / prices.length;
    if (!avg) return null;
    const spread = (max - min) / avg * 100;
    return Math.max(0, Math.floor((100 - spread) * 10) / 10);
  }
  var SPECIAL_ATTRIBUTES = /* @__PURE__ */ new Set([142, 261, 379, 380, 381, 382, 383, 384, 494, 495, 1004, 1005, 1006, 1007, 1008, 1009]);
  var KILLSTREAK_TIER = 2025;
  var FESTIVIZED = 2053;
  function isPlainBuyOrder(listing, item = {}) {
    return !(listing.item?.attributes ?? []).some((attr) => {
      const id = Number(attr.defindex);
      if (SPECIAL_ATTRIBUTES.has(id)) return true;
      if (id === KILLSTREAK_TIER) return !item.killstreak;
      if (id === FESTIVIZED) return !item.festivized;
      return false;
    });
  }
  function summarize(listings, keyRef, item = {}) {
    const sells = listings.filter((l) => l.intent === "sell").map((l) => l.currencies ?? {});
    const buys = listings.filter((l) => l.intent === "buy" && isPlainBuyOrder(l, item)).map((l) => l.currencies ?? {});
    const top = buys.slice(0, STABILITY_COUNT).map((c) => toScrap(c, keyRef));
    return {
      sell: sells[0] ? { keys: sells[0].keys ?? 0, metal: sells[0].metal ?? 0, usd: sells[0].usd ?? 0 } : null,
      buy: buys[0] ? { keys: buys[0].keys ?? 0, metal: buys[0].metal ?? 0 } : null,
      sellerCount: sells.length,
      buyerCount: buys.length,
      stability: stability(top)
    };
  }
  async function bptfOrders(sku, item = {}) {
    return cached(cacheKey(sku), TTL2, async () => {
      const data = await gmJson(`https://backpack.tf/api/classifieds/listings/snapshot?sku=${encodeURIComponent(sku)}&appid=440`);
      if (data?.message) throw new Error(data.message);
      return summarize(data?.listings ?? [], await keyPriceRef(), item);
    });
  }
  function ordersCacheAgeMinutes(sku) {
    const age = cacheAge(cacheKey(sku));
    return age == null ? null : Math.round(age / 6e4);
  }

  // scripts/stn-classifieds/src/item-page.js
  var VIEW_ON = [
    ["bptf", "Backpack.tf"],
    ["bptfClassifieds", "Classifieds"],
    ["marketplace", "Marketplace"],
    ["mannco", "Mannco"],
    ["gladiator", "Gladiator"],
    ["snapshots", "Snapshots"],
    ["archivist", "Archivist"]
  ];
  function pageItemName() {
    const data = (typeof unsafeWindow !== "undefined" ? unsafeWindow : window).itemData;
    return data?.itemName ?? document.querySelector(".card-title")?.textContent.trim() ?? null;
  }
  async function resolveItem(name) {
    const parsed = parseFullName(name);
    try {
      const fromSku = parseSku(await skuFromName(name));
      return { ...fromSku, baseName: parsed.baseName, properName: parsed.properName, effectName: fromSku.effectName ?? parsed.effectName };
    } catch (err) {
      console.warn("[Potato STN] no SKU, using the name only:", err);
      return parsed;
    }
  }
  function readStnRow(row) {
    const [sellToStn, buyFromStn] = row.querySelectorAll(".col-sm-6");
    const side = (col, button) => {
      const countEl = col?.querySelector(".text-success b, .text-danger b");
      const count = countEl ? Number(countEl.textContent.trim()) : null;
      const limit = countEl?.dataset.stockLimit;
      const select = col?.querySelector("#quickBuySelect, select") ?? null;
      return {
        price: parsePrice(col?.querySelector("b")?.textContent.trim()),
        available: Boolean(col?.querySelector(".text-success")),
        count: Number.isFinite(count) ? count : null,
        limit: limit != null && limit !== "" ? Number(limit) : null,
        select,
        maxAmount: select ? Math.max(1, ...[...select.options].map((o) => Number(o.value)).filter(Number.isFinite)) : 1,
        button: col?.querySelector(button) ?? null
      };
    };
    return {
      stnBuys: side(sellToStn, "button.btn-success"),
      stnSells: side(buyFromStn, "button.btn-warning"),
      stockButtons: [row.querySelector("#wishlist_add"), row.querySelector("#wishlist_remove"), row.querySelector("#request_reprice")].filter(Boolean),
      bots: [...row.querySelectorAll(".tfip-pg-bx-wrap")].map((node) => ({
        node,
        name: node.querySelector(".tfip-pg-bt-botname")?.textContent.trim() ?? "STN bot",
        count: Number(node.querySelector("b")?.textContent.trim()) || 0
      }))
    };
  }
  function viewOnButton(site, label, url) {
    return el(
      "a",
      { className: "potato-viewon", href: url, target: "_blank", rel: "noopener", title: `View on ${site.name}` },
      el("img", { src: site.icon, alt: "", loading: "lazy" }),
      el("span", {}, el("span", { className: "potato-viewon-small" }, "View on"), el("span", { className: "potato-viewon-name" }, label))
    );
  }
  function squareButton(icon, title, { href, className = "", ...rest } = {}) {
    return el(
      href ? "a" : "button",
      { type: href ? null : "button", href, className: `potato-square ${className}`, title, ...rest },
      el("i", { className: icon })
    );
  }
  function stockButtons(item, stn) {
    const buttons = [];
    const scm = SITES.scm.url(item);
    if (scm) buttons.push(squareButton("fab fa-steam-symbol", "Steam Community Market", { href: scm, target: "_blank", rel: "noopener", className: "is-grey" }));
    const icons = { wishlist_add: ["fas fa-heart", "Add to wishlist"], wishlist_remove: ["far fa-heart", "Remove from wishlist"], request_reprice: ["fas fa-search-dollar", "Request repricing"] };
    for (const original of stn.stockButtons) {
      const [icon, title] = icons[original.id] ?? ["fas fa-circle", original.textContent.trim()];
      buttons.push(squareButton(icon, title, {
        className: original.id === "request_reprice" ? "is-grey" : "is-red",
        onclick: (event) => {
          event.preventDefault();
          original.click();
        }
      }));
    }
    return el("div", { className: "potato-stock-buttons" }, ...buttons);
  }
  function priceLines(price, emptyText) {
    if (!price || !price.keys && !price.metal && !price.usd) {
      return [el("div", { className: "potato-keys" }, emptyText), el("div", { className: "potato-metal" }, " ")];
    }
    if (price.usd) return [el("div", { className: "potato-keys is-usd" }, `$${price.usd}`), el("div", { className: "potato-metal potato-usd-keys" }, " ")];
    if (!price.keys) return [el("div", { className: "potato-keys" }, `${price.metal ?? 0} ref`), el("div", { className: "potato-metal" }, " ")];
    return [
      el("div", { className: "potato-keys" }, `${price.keys} key${price.keys === 1 ? "" : "s"}`),
      el("div", { className: "potato-metal" }, price.metal ? `${price.metal} ref` : " ")
    ];
  }
  function orderBox(price, intent) {
    const text = el("div", { className: "potato-order-text" }, ...priceLines(price, `No ${intent === "sell" ? "sellers" : "buyers"}!`));
    return el("div", { className: `potato-order is-${intent}` }, text);
  }
  function timesAmount(price, amount) {
    if (!price) return "";
    const keys = Math.round((price.keys ?? 0) * amount * 100) / 100;
    const metal = scrapToRef(refToScrap(price.metal ?? 0) * amount);
    return priceParts({ keys, metal }).join(", ");
  }
  function amountStepper(side, onChange) {
    const max = side.maxAmount;
    const input = el("input", { type: "number", min: 1, max, value: 1, className: "potato-qty-input", title: `Amount to buy (1–${max})` });
    const set = (value) => {
      const n = Math.min(max, Math.max(1, Math.round(Number(value)) || 1));
      input.value = n;
      minus.disabled = n <= 1;
      plus.disabled = n >= max;
      if (side.select) side.select.value = String(n);
      onChange(n);
    };
    const minus = el("button", { type: "button", className: "potato-qty-btn", title: "One less", onclick: () => set(Number(input.value) - 1) }, "−");
    const plus = el("button", { type: "button", className: "potato-qty-btn", title: "One more", onclick: () => set(Number(input.value) + 1) }, "+");
    input.addEventListener("change", () => set(input.value));
    input.addEventListener("wheel", (event) => {
      if (document.activeElement !== input) return;
      event.preventDefault();
      set(Number(input.value) + (event.deltaY < 0 ? 1 : -1));
    }, { passive: false });
    const maxButton = el("button", { type: "button", className: "potato-qty-max", title: `Buy as many as possible (${max})`, onclick: () => set(max) }, "max");
    const stepper = el("div", { className: "potato-qty" }, minus, input, plus, max > 1 ? maxButton : null);
    queueMicrotask(() => set(1));
    return stepper;
  }
  function stnSellBox(side) {
    const text = el("div", { className: "potato-order-text" }, ...priceLines(side.price, "Not selling"));
    const count = side.count ?? 0;
    text.append(el(
      "div",
      { className: `potato-stock-badge ${count > 0 ? "is-good" : "is-bad"}` },
      el("b", {}, String(count)),
      " in stock"
    ));
    const strip = el("button", {
      type: "button",
      className: "potato-strip is-buy",
      disabled: !side.available || !side.button,
      onclick: () => {
        if (side.select) side.select.value = String(stepperValue());
        side.button?.click();
      }
    }, "Buy");
    let stepperValue = () => 1;
    if (side.available && side.select) {
      const total = el("div", { className: "potato-qty-total" });
      const stepper = amountStepper(side, (n) => {
        total.textContent = n > 1 ? `= ${timesAmount(side.price, n)}` : "";
        strip.textContent = n > 1 ? `Buy ${n}` : "Buy";
      });
      stepperValue = () => Number(stepper.querySelector("input").value) || 1;
      text.append(el("div", { className: "potato-qty-row" }, stepper, total));
    }
    const box = el("div", { className: "potato-order is-sell" }, text, strip);
    if (!side.available) {
      box.classList.add("is-unavailable");
      box.title = "STN is not selling this item right now.";
    }
    return box;
  }
  function stnBuyBox(side) {
    const text = el("div", { className: "potato-order-text" }, ...priceLines(side.price, "Not buying"));
    const count = side.count ?? 0;
    text.append(el(
      "div",
      { className: `potato-stock-badge ${count > 0 ? "is-good" : "is-bad"}` },
      "buying ",
      el("b", {}, String(count)),
      " more",
      side.limit != null ? el("span", { className: "potato-stock-limit" }, ` · limit ${side.limit}`) : null
    ));
    const box = el("div", { className: "potato-order is-buy" }, text, el("button", {
      type: "button",
      className: "potato-strip is-sell",
      disabled: !side.available || !side.button,
      onclick: () => side.button?.click()
    }, "Sell"));
    if (!side.available) {
      box.classList.add("is-unavailable");
      box.title = "STN is not buying this item right now.";
    }
    return box;
  }
  function botsRow(bots) {
    if (!bots.length) return null;
    const total = bots.reduce((sum, b) => sum + b.count, 0);
    return el(
      "div",
      { className: "potato-bots" },
      el("p", { className: "potato-section-label" }, `Bots with stock (${total}):`),
      el("div", { className: "potato-bots-list" }, ...bots.map((bot) => el("button", {
        type: "button",
        className: "potato-bot",
        title: `Open ${bot.name}'s inventory`,
        onclick: () => bot.node.click()
      }, el("i", { className: "fab fa-steam-symbol" }), el("span", { className: "potato-bot-name" }, bot.name), el("span", { className: "potato-bot-count" }, String(bot.count)))))
    );
  }
  function sellersPill(count) {
    const cls = count <= 1 ? "is-good" : count === 2 ? "is-warn" : "is-bad";
    return el("div", { className: `potato-pill ${cls}` }, `${count} seller${count === 1 ? "" : "s"} total`);
  }
  function stabilityPill({ stability: stability2, buyerCount }) {
    if (stability2 == null) {
      return el(
        "div",
        { className: "potato-pill is-invalid", title: `Needs at least ${STABILITY_COUNT} buy orders; backpack.tf has ${buyerCount}.` },
        `${buyerCount} buyer${buyerCount === 1 ? "" : "s"}`
      );
    }
    const [cls, text] = stability2 > 90 ? ["is-good", "Stable"] : stability2 > 50 ? ["is-warn", "Check buyers"] : ["is-bad", "Not stable!"];
    return el("div", { className: `potato-pill ${cls}`, title: `How close the top ${STABILITY_COUNT} backpack.tf buy orders are to each other` }, `${stability2}% | ${text}`);
  }
  function effectSwitcher(item) {
    const type = /^Taunt:/i.test(item.baseName) ? "taunt" : item.wear ? "weapon" : "cosmetic";
    const effects = effectsOfType(type).sort((a, b) => a.name.localeCompare(b.name));
    const select = el("select", {
      className: "potato-effects",
      title: "Switch effect",
      onchange: () => {
        const effect = effects.find((e) => String(e.id) === select.value);
        location.href = SITES.stn.url({ ...item, effectId: effect.id, effectName: effect.name });
      }
    }, ...effects.map((e) => el("option", { value: e.id, selected: e.id === item.effectId }, e.name)));
    return el("label", { className: "potato-effect-switch" }, el("span", {}, "★ Effect"), select);
  }
  async function fillBackpack(container, header, item) {
    const sku = bptfName(item);
    const row = container.querySelector(".potato-orders-row");
    try {
      const [data, keyUsd] = await Promise.all([bptfOrders(sku, item), keyPriceUsd().catch(() => null)]);
      const sellBox = orderBox(data.sell, "sell");
      const usdKeys = sellBox.querySelector(".potato-usd-keys");
      if (usdKeys && keyUsd) {
        usdKeys.textContent = `~${Math.floor(data.sell.usd / keyUsd * 100) / 100} keys`;
        usdKeys.title = `Marketplace.tf seller. Key rate: $${keyUsd}`;
      }
      row.replaceChildren(sellBox, orderBox(data.buy, "buy"));
      container.append(el("div", { className: "potato-orders-row potato-pills" }, sellersPill(data.sellerCount), stabilityPill(data)));
      const age = ordersCacheAgeMinutes(sku);
      if (age) header.append(el("span", { className: "potato-cache-age", title: "backpack.tf data is cached for 30 minutes" }, ` 🔄 ${age} min`));
    } catch (err) {
      console.error("[Potato STN] backpack.tf orders:", err);
      row.remove();
      header.textContent = "Backpack.tf orders failed to load (signed in on backpack.tf?). Try again later.";
    }
  }
  async function initItemPage() {
    const name = pageItemName();
    const target = document.querySelector(".col-sm-8.col-md-7.col-lg-8");
    const stnRow = target?.querySelector(":scope > .row.g-0");
    if (!name || !target || !stnRow) return;
    const item = await resolveItem(name);
    const stn = readStnRow(stnRow);
    const title = target.querySelector(".card-title");
    const extras = [collectionBadge(collectionInfo(item)), isUnusual(item) && item.effectId ? effectSwitcher(item) : null].filter(Boolean);
    if (extras.length) title?.after(el("div", { className: "potato-title-extras" }, ...extras));
    const viewOn = VIEW_ON.map(([key, label]) => {
      const url = SITES[key].url(item);
      return url && viewOnButton(SITES[key], label, url);
    }).filter(Boolean);
    const backpackHeader = el("p", { className: "potato-section-label" }, "Backpack.tf:");
    const backpack = el(
      "div",
      { className: "potato-bptf" },
      backpackHeader,
      el("div", { className: "potato-orders-row" }, el("div", { className: "potato-order is-loading" }), el("div", { className: "potato-order is-loading" }))
    );
    const panel = el(
      "div",
      { className: "potato-stn" },
      el("div", { className: "potato-buttons" }, el("div", { className: "potato-viewon-list" }, ...viewOn), stockButtons(item, stn)),
      el("div", { className: "potato-orders-headers" }, el("p", {}, "Sell orders"), el("p", {}, "Buy orders")),
      el("div", { className: "potato-orders-row" }, stnSellBox(stn.stnSells), stnBuyBox(stn.stnBuys)),
      botsRow(stn.bots),
      backpack
    );
    stnRow.classList.add("potato-hidden-stn-row");
    stnRow.before(panel);
    await fillBackpack(backpack, backpackHeader, item);
  }

  // scripts/stn-classifieds/src/bot-page.js
  var TOOLTIP_TOP_KEY = "tooltip_buttons_on_top";
  var TOOLTIP_TOP_CSS = `
.inventoryItem-Tooltip { display: flex; flex-direction: column; }
.inventoryItem-Tooltip .btn-group { order: -1; }
`;
  async function waitForInventory() {
    for (let i = 0; i < 100; i++) {
      const loader = document.querySelector(".tf2InventoryBox h1");
      if (document.querySelector(".inventoryItem") && !loader?.textContent.includes("Loading")) return;
      await waitFor(0.3);
    }
  }
  function applyTooltipPosition() {
    document.getElementById("potato-stn-tooltip-top")?.remove();
    if (GM_getValue(TOOLTIP_TOP_KEY, false)) addStyle(TOOLTIP_TOP_CSS, "potato-stn-tooltip-top");
  }
  function addLinksToTooltip(element, item) {
    const image = element.querySelector(".itemImg");
    const html = image?.dataset.bsOriginalTitle ?? image?.getAttribute("data-bs-title") ?? image?.getAttribute("title");
    if (!html || html.includes("potato-stn-tip")) return;
    const template = document.createElement("template");
    template.innerHTML = html;
    const group = template.content.querySelector(".btn-group") ?? template.content;
    for (const key of ["bptf", "marketplace"]) {
      const url = SITES[key].url(item);
      if (!url) continue;
      const link = document.createElement("a");
      link.className = "btn btn-sm btn-secondary potato-stn-tip";
      link.href = url;
      link.target = "_blank";
      link.textContent = key === "bptf" ? "Backpack" : "Marketplace";
      group.append(link);
    }
    if (image.dataset.bsOriginalTitle !== void 0) image.dataset.bsOriginalTitle = template.innerHTML;
    else image.setAttribute("data-bs-title", template.innerHTML);
  }
  async function initBotPage() {
    applyTooltipPosition();
    GM_registerMenuCommand("Switch tooltip buttons position", () => {
      GM_setValue(TOOLTIP_TOP_KEY, !GM_getValue(TOOLTIP_TOP_KEY, false));
      applyTooltipPosition();
    });
    GM_registerMenuCommand("Clear cached item lookups", () => {
      clearSkuCache();
      location.reload();
    });
    await waitForInventory();
    const elements = [...document.querySelectorAll(".inventoryItem")];
    const names = elements.map((e) => e.getAttribute("itemname")).filter(Boolean);
    let skus = {};
    try {
      skus = await skusFromNames(names);
    } catch (err) {
      console.warn("[Potato STN] SKU lookup failed, links use names only:", err);
    }
    for (const element of elements) {
      const name = element.getAttribute("itemname");
      if (!name) continue;
      const parsed = parseFullName(name);
      const item = skus[name] ? { ...parseSku(skus[name]), baseName: parsed.baseName, properName: parsed.properName } : parsed;
      addLinksToTooltip(element, item);
    }
  }

  // scripts/stn-classifieds/src/style.css
  var style_default = '/* Item page, in the style of STN+ (yaboieeek, MIT). */\r\n.potato-hidden-stn-row {\r\n    display: none !important;\r\n}\r\n.potato-stn {\r\n    width: 100%;\r\n    max-width: 620px;\r\n    color: #a7a7a7;\r\n}\r\n\r\n/* Title extras: collection & grade, effect switcher */\r\n.potato-title-extras {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 8px;\r\n    margin: 0 0 10px;\r\n}\r\n.potato-title-extras .potato-collection {\r\n    margin: 0;\r\n    font-size: 14px;\r\n}\r\n.potato-title-extras .potato-collection-name {\r\n    color: #ddd;\r\n    font-weight: 600;\r\n}\r\n.potato-title-extras .potato-grade {\r\n    color: #fff !important;\r\n    background: var(--potato-grade-color);\r\n    border: 0;\r\n    padding: 1px 8px;\r\n    text-shadow: 0 1px 1px rgba(0, 0, 0, 0.4);\r\n}\r\n.potato-effect-switch {\r\n    display: inline-flex;\r\n    align-items: stretch;\r\n    margin: 0;\r\n    color: var(--bs-purple, #8650ac);\r\n    font-size: 14px;\r\n}\r\n.potato-effect-switch > span {\r\n    padding: 2px 8px;\r\n    border: 1px solid #3a2b54;\r\n    border-right: 0;\r\n    border-radius: 5px 0 0 5px;\r\n}\r\n.potato-effects {\r\n    padding: 2px 4px;\r\n    border: 1px solid #3a2b54;\r\n    border-radius: 0 5px 5px 0;\r\n    background: #222;\r\n    color: #c79af0;\r\n    font-size: 14px;\r\n}\r\n\r\n/* Buttons: "View on" tiles, then square buttons */\r\n.potato-buttons {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: flex-start;\r\n    gap: 5px;\r\n    margin-bottom: 1em;\r\n}\r\n.potato-viewon-list {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 5px;\r\n    flex: 1 1 300px;\r\n}\r\n.potato-viewon {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 7px;\r\n    height: 50px;\r\n    padding: 6px 10px 6px 8px;\r\n    border: 1px solid #494949;\r\n    border-radius: 4px;\r\n    background: #373737;\r\n    text-decoration: none !important;\r\n}\r\n.potato-viewon:hover {\r\n    background: #555;\r\n}\r\n.potato-viewon img {\r\n    width: 22px;\r\n    height: 22px;\r\n    border-radius: 4px;\r\n    object-fit: contain;\r\n}\r\n.potato-viewon > span {\r\n    display: flex;\r\n    flex-direction: column;\r\n}\r\n.potato-viewon-small {\r\n    color: #93d2ff;\r\n    font-size: 11px;\r\n    line-height: 1.1em;\r\n}\r\n.potato-viewon-name {\r\n    color: #eaeaea;\r\n    font-size: 17px;\r\n    line-height: 1.1em;\r\n}\r\n.potato-stock-buttons {\r\n    display: flex;\r\n    gap: 5px;\r\n    margin-left: auto;\r\n}\r\n.potato-square {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    width: 50px;\r\n    height: 50px;\r\n    border: 0;\r\n    border-radius: 4px;\r\n    color: #fff !important;\r\n    font-size: 22px;\r\n    text-decoration: none !important;\r\n    cursor: pointer;\r\n}\r\n.potato-square:hover { filter: brightness(1.15); }\r\n.potato-square.is-red { background: var(--bs-danger, #dc3545); }\r\n.potato-square.is-grey { background: var(--bs-secondary, #6c757d); }\r\n\r\n/* Orders */\r\n.potato-orders-headers {\r\n    display: flex;\r\n    justify-content: space-between;\r\n    border-bottom: 1px solid #333;\r\n    margin-bottom: 5px;\r\n}\r\n.potato-orders-headers p,\r\n.potato-section-label {\r\n    margin: 0 0 0.4em;\r\n    font-size: 16px;\r\n    line-height: 1em;\r\n}\r\n.potato-section-label {\r\n    margin-top: 0.6em;\r\n}\r\n.potato-orders-row {\r\n    display: flex;\r\n    gap: 5px;\r\n    margin-bottom: 5px;\r\n}\r\n.potato-order {\r\n    position: relative;\r\n    display: flex;\r\n    flex: 1 1 0;\r\n    min-height: 70px;\r\n    border-radius: 5px;\r\n    padding: 3px 12px;\r\n    background: linear-gradient(45deg, #333, #3f3d3d);\r\n    box-shadow: -3px 3px 3px rgba(0, 0, 0, 0.35);\r\n}\r\n.potato-order-text {\r\n    flex: 1;\r\n    min-width: 0;\r\n}\r\n.potato-keys {\r\n    font-size: 1.5em;\r\n    font-weight: 600;\r\n    color: #ffedc1;\r\n}\r\n.potato-keys.is-usd { color: #55cc44; }\r\n.potato-metal {\r\n    color: lightgray;\r\n    font-weight: 600;\r\n}\r\n/* STN stock, buy limit and amount */\r\n.potato-stock-badge {\r\n    display: inline-block;\r\n    margin: 4px 0 2px;\r\n    padding: 2px 10px;\r\n    border-radius: 12px;\r\n    font-size: 14px;\r\n    font-weight: 600;\r\n}\r\n.potato-stock-badge b { font-size: 17px; }\r\n.potato-stock-badge.is-good { color: #8de07a; background: rgba(25, 135, 84, 0.22); }\r\n.potato-stock-badge.is-bad { color: #ff8080; background: rgba(220, 53, 69, 0.18); }\r\n.potato-stock-limit { color: #999; font-weight: 400; }\r\n.potato-qty-row {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    gap: 8px;\r\n    margin: 4px 0 4px;\r\n}\r\n.potato-qty {\r\n    display: inline-flex;\r\n    align-items: stretch;\r\n    height: 28px;\r\n    border: 1px solid #555;\r\n    border-radius: 5px;\r\n    overflow: hidden;\r\n    background: #222;\r\n}\r\n.potato-qty-btn,\r\n.potato-qty-max {\r\n    border: 0;\r\n    background: #444;\r\n    color: #eee;\r\n    font-weight: 700;\r\n    cursor: pointer;\r\n}\r\n.potato-qty-btn { width: 28px; font-size: 18px; line-height: 1; }\r\n.potato-qty-max { padding: 0 8px; font-size: 12px; text-transform: uppercase; border-left: 1px solid #555; }\r\n.potato-qty-btn:hover:not(:disabled),\r\n.potato-qty-max:hover { background: #5a5a5a; }\r\n.potato-qty-btn:disabled { color: #666; cursor: default; }\r\n.potato-qty-input {\r\n    width: 42px;\r\n    border: 0;\r\n    background: #222;\r\n    color: #fff;\r\n    font-weight: 700;\r\n    text-align: center;\r\n    -moz-appearance: textfield;\r\n}\r\n.potato-qty-input::-webkit-inner-spin-button,\r\n.potato-qty-input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }\r\n.potato-qty-total {\r\n    color: #ffedc1;\r\n    font-weight: 600;\r\n    font-size: 14px;\r\n}\r\n\r\n/* Bots with stock */\r\n.potato-bots-list {\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    gap: 5px;\r\n    margin-bottom: 5px;\r\n}\r\n.potato-bot {\r\n    display: inline-flex;\r\n    align-items: center;\r\n    gap: 7px;\r\n    padding: 5px 6px 5px 10px;\r\n    border: 1px solid #1c5fb8;\r\n    border-radius: 5px;\r\n    background: linear-gradient(45deg, #0b5ed7, #1a73e8);\r\n    color: #fff;\r\n    font-weight: 600;\r\n    cursor: pointer;\r\n}\r\n.potato-bot:hover { filter: brightness(1.15); }\r\n.potato-bot i { font-size: 18px; }\r\n.potato-bot-count {\r\n    min-width: 24px;\r\n    padding: 0 6px;\r\n    border-radius: 10px;\r\n    background: rgba(0, 0, 0, 0.35);\r\n    text-align: center;\r\n}\r\n.potato-strip {\r\n    width: 40px;\r\n    margin: -3px -12px -3px 8px;\r\n    border: 0;\r\n    border-left: 2px solid #000;\r\n    border-radius: 0 5px 5px 0;\r\n    writing-mode: vertical-rl;\r\n    font-size: 18px;\r\n    font-weight: 600;\r\n    color: #000;\r\n}\r\n.potato-strip.is-buy { background: var(--bs-warning, #ffc107); }\r\n.potato-strip.is-sell { background: var(--bs-success, #198754); color: #fff; }\r\n.potato-strip:disabled { cursor: not-allowed; }\r\n.potato-order.is-unavailable { filter: grayscale(1) brightness(0.7); }\r\n.potato-order.is-loading {\r\n    background: linear-gradient(90deg, #333 30%, #3f3f3f 50%, #333 70%);\r\n    background-size: 200%;\r\n    animation: potatoLoading 3s ease-in-out infinite;\r\n}\r\n@keyframes potatoLoading {\r\n    from { background-position: 200%; }\r\n    to { background-position: 0%; }\r\n}\r\n.potato-pill {\r\n    flex: 1 1 0;\r\n    padding: 4px;\r\n    border-radius: 5px;\r\n    background: linear-gradient(45deg, #333, #3f3d3d);\r\n    text-align: center;\r\n    font-weight: 600;\r\n    color: #bbb;\r\n}\r\n.potato-pill.is-good { color: #9cff78; }\r\n.potato-pill.is-warn { color: #ffa04d; }\r\n.potato-pill.is-bad { color: #ff8080; }\r\n.potato-pill.is-invalid { filter: grayscale(1) brightness(0.8); }\r\n.potato-cache-age {\r\n    font-size: 13px;\r\n    color: #888;\r\n}\r\n';

  // scripts/stn-classifieds/src/main.js
  addStyle(style_default, "potato-stn");
  var path = location.pathname;
  var run = path.startsWith("/item/tf2/") ? initItemPage : path.startsWith("/buy/") ? initBotPage : null;
  run?.().catch((err) => console.error("[Potato STN]", err));
})();
