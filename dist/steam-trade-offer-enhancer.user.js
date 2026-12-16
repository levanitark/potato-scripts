// ==UserScript==
// @name         = Potato = Steam TF2 Trade Offer Enhancer
// @namespace    https://github.com/levanitark/potato-scripts
// @version      1.0.0
// @description  Enhances Steam trade offers for TF2: keys/metal balance for both sides, quick add/clear items, offer summaries, effect icons and borders, backpack.tf links. Also touches backpack.tf profiles and classifieds.
// @author       Potato
// @homepageURL  https://github.com/levanitark/potato-scripts#steam-trade-offer-enhancer
// @supportURL   https://github.com/levanitark/potato-scripts/issues
// @icon         data:image/png;base64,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
// @updateURL    https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/steam-trade-offer-enhancer.meta.js
// @downloadURL  https://raw.githubusercontent.com/levanitark/potato-scripts/main/dist/steam-trade-offer-enhancer.user.js
// @license      MIT
// @match        https://steamcommunity.com/tradeoffer/*
// @match        https://steamcommunity.com/id/*
// @match        https://steamcommunity.com/profiles/*
// @match        *://backpack.tf/stats/*
// @match        *://backpack.tf/classifieds*
// @match        *://backpack.tf/id/*
// @match        *://backpack.tf/profiles/*
// @match        *://www.backpack.tf/stats/*
// @match        *://www.backpack.tf/classifieds*
// @match        *://www.backpack.tf/id/*
// @match        *://www.backpack.tf/profiles/*
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @run-at       document-end
// @noframes
// ==/UserScript==

// Includes Steam Trade Offer Enhancer, Copyright (c) 2019 Julia Rose (MIT), https://github.com/juliarose/steam-trade-offer-enhancer
// fork of Copyright (c) 2015 Michael Scholtz (MIT), https://github.com/scholtzm/steam-trade-offer-enhancer
// Currency balance panel from One-Click Offer, Copyright (c) 2026 Zubenko Maxim (MIT)
// Full license texts: https://github.com/levanitark/potato-scripts/blob/main/THIRD_PARTY_NOTICES.md

(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // scripts/steam-trade-offer-enhancer/src/stoe/deps.js
  var VERSION = "2.2.9";
  function createDeps() {
    const WINDOW = unsafeWindow;
    const $ = WINDOW.jQuery;
    const Utils = {
      /**
       * Get URL parameters
       * @returns {Object<string, string>} Object containing url parameters e.g. {'item': 'Fruit Shoot'}
       */
      getURLParams() {
        const params = {};
        const pattern = /[?&]+([^=&]+)=([^&]*)/gi;
        window.location.search.replace(pattern, (str, key, value) => {
          params[key] = decodeURIComponent(value);
        });
        return params;
      },
      /**
       * Omits keys with values that are empty from object.
       * @param {Object<string, *>} obj - Object to omit values from.
       * @returns {Object<string, *>} Object with null, undefined, or empty string values omitted.
       */
      omitEmpty(obj) {
        const result = {};
        for (let k in obj) {
          if (obj[k] != null && obj[k] !== "") {
            result[k] = obj[k];
          }
        }
        return result;
      },
      /**
       * Gets a list of IDs from a comma-seperated string.
       * @param {string} str - Comma-seperated string.
       * @returns {(string[]|null)} Array of id's if string is valid, null if not.
       */
      getIDsFromString(str) {
        if (/(\d+)(,\s*\d+)*/.test(str)) {
          return str.split(",");
        }
        return null;
      },
      /**
       * Executes hot key command
       * @param {Event} e - Event.
       * @param {Object} hotKeys - Hot keys mapped to functions.
       */
      execHotKey(e, hotKeys) {
        const isTextField = /textarea|select/i.test(e.target.nodeName) || ["number", "text"].indexOf(e.target.type) !== -1;
        const code = e.keyCode || e.which;
        const method = hotKeys[code];
        if (!isTextField && method) {
          method();
        }
      },
      /**
       * Flattens an array.
       * @param {(*[] | *)[]} arr - Array to flatten.
       * @returns {*[]} Flattened array.
       */
      flatten(arrays) {
        return [].concat(...arrays);
      },
      /**
       * Partitions array based on conditions.
       * @template T
       * @param {T[]} arr - Array.
       * @param {function(T): boolean} method - Function to satisfy.
       * @returns {[T[], T[]]} Partitioned array.
       */
      partition(arr, fn) {
        let result = [[], []];
        for (let i = 0; i < arr.length; i++) {
          result[fn(arr[i]) ? 0 : 1].push(arr[i]);
        }
        return result;
      },
      /**
       * Groups an array by value from key.
       * @template T
       * @param {T[]} arr - Array.
       * @param {(string | function(T): (number | string))} key - Key to take value from.
       * @returns {Object<string, T[]>} Object of groups.
       */
      groupBy(arr, key) {
        return arr.reduce((a, b) => {
          (a[b[key]] = a[b[key]] || []).push(b);
          return a;
        }, {});
      },
      /**
       * Copies a value to clipboard.
       * @param {string} str - String to copy.
       */
      copyToClipboard(str) {
        const el = document.createElement("textarea");
        el.value = str;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      },
      /**
       * Converts a currency string to a currency object.
       * @param {string} string - String to parse.
       * @returns {(Currencies|null)} Object of currencies if string is valid.
       */
      stringToCurrencies(string) {
        if (!string) {
          return null;
        }
        const prices = string.split(",");
        const currencies = {};
        for (let i = 0; i < prices.length; i++) {
          const match = prices[i].trim().match(/^([\d\.]*) (\w*)$/i);
          const value = parseFloat(match[1]);
          const currency = match[2].toLowerCase();
          if (isNaN(value)) {
            return null;
          }
          switch (currency) {
            case "keys":
            case "key":
              currencies.keys = value;
              break;
            case "metal":
            case "ref":
              currencies.metal = value;
              break;
          }
        }
        if (Object.keys(currencies).length === 0) {
          return null;
        }
        return currencies;
      }
    };
    const shared = {
      // offers shared between offers pages
      offers: {
        // helpers for identifying items
        identifiers: {
          // checks if the item is a rare tf2 key
          isRareTF2Key(item) {
            const { appdata } = item;
            const rare440Keys = [
              "5049",
              "5067",
              "5072",
              "5073",
              "5079",
              "5081",
              "5628",
              "5631",
              "5632",
              "5713",
              "5716",
              "5717",
              "5762"
            ];
            const defindex = appdata && appdata.def_index;
            return Boolean(
              typeof defindex === "string" && rare440Keys.indexOf(defindex) !== -1
            );
          },
          // detects certain attributes from an item
          // this is used heavily and should be as optimized as possible
          getItemAttributes(item) {
            const hasDescriptions = typeof item.descriptions === "object";
            const attributes = {
              color: (item.name_color || "").toUpperCase()
            };
            const isUnique = attributes.color === "7D6D00";
            const { getEffectValue } = shared.offers.unusual;
            const isStrangeQuality = (attributes.color || "").toUpperCase() === "CF6A32";
            const hasStrangeItemType = Boolean(
              // the name must begin with strange
              /^Strange /.test(item.market_hash_name) && // the item has a type
              item.type && // the type matches a pattern similar to (Strange Hat - Points Scored: 0)
              /^Strange ([0-9\w\s\\(\)'\-]+) \- ([0-9\w\s\(\)'-]+): (\d+)\n?$/.test(item.type)
            );
            const hasStatClock = (description) => {
              return Boolean(
                // has an orange color
                description.color && description.color.toUpperCase() === "CF6A32" && // and matches this text
                "Strange Stat Clock Attached" === description.value.trim()
              );
            };
            const matchesLowcraft = item.name && item.name.match(/.* #(\d+)$/);
            if (matchesLowcraft) {
              attributes.lowcraft = parseInt(matchesLowcraft[1]);
            }
            if (!isStrangeQuality && hasStrangeItemType) {
              attributes.strange = true;
            }
            if (!hasDescriptions) {
              return attributes;
            }
            for (let i = 0; i < item.descriptions.length; i++) {
              const description = item.descriptions[i];
              const matchesEffect = attributes.effectName === void 0 && // this will exclude cases with "Unusual Effect" descriptions
              !isUnique && description.color === "ffd700" && description.value.match(/^\u2605 Unusual Effect: (.+)$/);
              const isSpelled = Boolean(
                attributes.spelled === void 0 && description.color === "7ea9d1" && description.value.indexOf("(spell only active during event)") !== -1
              );
              const isStrangePartAttached = Boolean(
                attributes.parts === void 0 && description.color === "756b5e" && description.value.match(/^\(?(.+?):\s*\d+\)?$/)
              );
              const isKillstreakAttached = Boolean(
                attributes.killstreak === void 0 && description.color === "7ea9d1" && description.value === "Killstreaks Active"
              );
              const isUncraftable = Boolean(
                !description.color && /^\( Not.* Usable in Crafting/.test(description.value)
              );
              if (matchesEffect) {
                const effectName = matchesEffect[1];
                const value = getEffectValue(effectName);
                if (value) {
                  attributes.effect = value;
                }
              }
              if (isSpelled) {
                attributes.spelled = true;
              }
              if (isStrangePartAttached) {
                attributes.parts = true;
              }
              if (isKillstreakAttached) {
                attributes.killstreak = true;
              }
              if (isUncraftable) {
                attributes.uncraft = true;
              }
              if (!isStrangeQuality && hasStatClock(description)) {
                attributes.strange = true;
              }
            }
            return attributes;
          },
          // adds attributes to item element
          addAttributes(item, itemEl) {
            const {
              getItemAttributes,
              addAttributesToElement
            } = shared.offers.identifiers;
            const attributes = getItemAttributes(item);
            addAttributesToElement(itemEl, attributes);
          },
          // adds attributes to item element
          addAttributesToElement(itemEl, attributes) {
            if (itemEl.hasAttribute("data-checked")) {
              return;
            }
            const {
              getEffectURL
            } = shared.offers.unusual;
            const iconsEl = document.createElement("div");
            let craftNumberEl = null;
            const classes = [];
            if (attributes.effect) {
              const url = getEffectURL(attributes.effect);
              itemEl.setAttribute("data-effect", attributes.effect);
              itemEl.style.backgroundImage = `url('${url}')`;
              classes.push("unusual");
            }
            if (attributes.strange) {
              classes.push("strange");
            }
            if (attributes.uncraft) {
              classes.push("uncraft");
            }
            if (attributes.lowcraft) {
              const craftNumberEl2 = document.createElement("div");
              craftNumberEl2.textContent = `#${attributes.lowcraft}`;
              craftNumberEl2.classList.add("lowcraft");
              craftNumberEl2.style.color = `#${attributes.color}`;
              itemEl.appendChild(craftNumberEl2);
            }
            if (attributes.spelled) {
              const spellEl = document.createElement("img");
              spellEl.setAttribute("src", "https://scrap.tf/img/spell.png");
              spellEl.classList.add("spell");
              iconsEl.appendChild(spellEl);
            }
            if (attributes.parts) {
              const partsEl = document.createElement("img");
              partsEl.setAttribute("src", "https://itempedia.tf/assets/wrench.png");
              partsEl.classList.add("parts");
              iconsEl.appendChild(partsEl);
            }
            if (attributes.killstreak) {
              const ksEl = document.createElement("img");
              ksEl.setAttribute("src", "https://itempedia.tf/assets/icon-ks.png");
              ksEl.classList.add("ks");
              iconsEl.appendChild(ksEl);
            }
            if (iconsEl.children.length > 0) {
              iconsEl.classList.add("icons");
              itemEl.appendChild(iconsEl);
            }
            if (classes.length > 0) {
              itemEl.classList.add(...classes);
            }
            itemEl.setAttribute("data-checked", 1);
          }
        },
        // unusual helper functions
        unusual: {
          effectsMap: {
            "Green Confetti": 6,
            "Purple Confetti": 7,
            "Haunted Ghosts": 8,
            "Green Energy": 9,
            "Purple Energy": 10,
            "Circling TF Logo": 11,
            "Massed Flies": 12,
            "Burning Flames": 13,
            "Scorching Flames": 14,
            "Searing Plasma": 15,
            "Vivid Plasma": 16,
            "Sunbeams": 17,
            "Circling Peace Sign": 18,
            "Circling Heart": 19,
            "Stormy Storm": 29,
            "Blizzardy Storm": 30,
            "Nuts n' Bolts": 31,
            "Orbiting Planets": 32,
            "Orbiting Fire": 33,
            "Bubbling": 34,
            "Smoking": 35,
            "Steaming": 36,
            "Kill-a-Watt": 56,
            "Terror-Watt": 57,
            "Cloud 9": 58,
            "Aces High": 59,
            "Dead Presidents": 60,
            "Miami Nights": 61,
            "Disco Beat Down": 62,
            "Phosphorous": 63,
            "Sulphurous": 64,
            "Memory Leak": 65,
            "Overclocked": 66,
            "Electrostatic": 67,
            "Power Surge": 68,
            "Anti-Freeze": 69,
            "Time Warp": 70,
            "Green Black Hole": 71,
            "Roboactive": 72,
            "Showstopper": 3001,
            "Holy Grail": 3003,
            "'72": 3004,
            "Fountain of Delight": 3005,
            "Screaming Tiger": 3006,
            "Skill Gotten Gains": 3007,
            "Midnight Whirlwind": 3008,
            "Silver Cyclone": 3009,
            "Mega Strike": 3010,
            "Frostbite": 87,
            "Molten Mallard": 88,
            "Morning Glory": 89,
            "Death at Dusk": 90,
            "Hot": 701,
            "Isotope": 702,
            "Cool": 703,
            "Energy Orb": 704,
            "Abduction": 91,
            "Atomic": 92,
            "Subatomic": 93,
            "Electric Hat Protector": 94,
            "Magnetic Hat Protector": 95,
            "Voltaic Hat Protector": 96,
            "Galactic Codex": 97,
            "Ancient Codex": 98,
            "Nebula": 99,
            "Flaming Lantern": 37,
            "Cloudy Moon": 38,
            "Cauldron Bubbles": 39,
            "Eerie Orbiting Fire": 40,
            "Knifestorm": 43,
            "Misty Skull": 44,
            "Harvest Moon": 45,
            "It's a Secret to Everybody": 46,
            "Stormy 13th Hour": 47,
            "Arcana": 73,
            "Spellbound": 74,
            "Chiroptera Venenata": 75,
            "Poisoned Shadows": 76,
            "Something Burning This Way Comes": 77,
            "Hellfire": 78,
            "Darkblaze": 79,
            "Demonflame": 80,
            "Bonzo the All-Gnawing": 81,
            "Amaranthine": 82,
            "Stare from Beyond": 83,
            "The Ooze": 84,
            "Ghastly Ghosts Jr": 85,
            "Haunted Phantasm Jr": 86,
            "Haunted Phantasm": 3011,
            "Ghastly Ghosts": 3012,
            "Death by Disco": 100,
            "It's a Mystery to Everyone": 101,
            "It's a Puzzle to Me": 102,
            "Ether Trail": 103,
            "Nether Trail": 104,
            "Ancient Eldritch": 105,
            "Eldritch Flame": 106,
            "Neutron Star": 107,
            "Tesla Coil": 108,
            "Starstorm Insomnia": 109,
            "Starstorm Slumber": 110,
            "Hellish Inferno": 3013,
            "Spectral Swirl": 3014,
            "Infernal Flames": 3015,
            "Infernal Smoke": 3016,
            "Brain Drain": 111,
            "Open Mind": 112,
            "Head of Steam": 113,
            "Galactic Gateway": 114,
            "The Eldritch Opening": 115,
            "The Dark Doorway": 116,
            "Ring of Fire": 117,
            "Vicious Circle": 118,
            "White Lightning": 119,
            "Omniscient Orb": 120,
            "Clairvoyance": 121,
            "Acidic Bubbles of Envy": 3017,
            "Flammable Bubbles of Attraction": 3018,
            "Poisonous Bubbles of Regret": 3019,
            "Roaring Rockets": 3020,
            "Spooky Night": 3021,
            "Ominous Night": 3022,
            "Fifth Dimension": 122,
            "Vicious Vortex": 123,
            "Menacing Miasma": 124,
            "Abyssal Aura": 125,
            "Wicked Wood": 126,
            "Ghastly Grove": 127,
            "Mystical Medley": 128,
            "Ethereal Essence": 129,
            "Twisted Radiance": 130,
            "Violet Vortex": 131,
            "Verdant Vortex": 132,
            "Valiant Vortex": 133,
            "Bewitched": 3023,
            "Accursed": 3024,
            "Enchanted": 3025,
            "Static Mist": 3026,
            "Eerie Lightning": 3027,
            "Terrifying Thunder": 3028,
            "Jarate Shock": 3029,
            "Nether Void": 3030,
            "Green Giggler": 156,
            "Laugh-O-Lantern": 157,
            "Plum Prankster": 158,
            "Pyroland Nightmare": 159,
            "Gravelly Ghoul": 160,
            "Vexed Volcanics": 161,
            "Gourdian Angel": 162,
            "Pumpkin Party": 163,
            "Spectral Escort": 3037,
            "Astral Presence": 3038,
            "Arcane Assistance": 3039,
            "Emerald Allurement": 3041,
            "Pyrophoric Personality": 3042,
            "Spellbound Aspect": 3043,
            "Static Shock": 3044,
            "Veno Shock": 3045,
            "Toxic Terrors": 3046,
            "Arachnid Assault": 3047,
            "Creepy Crawlies": 3048,
            "Tempered Thorns": 189,
            "Devilish Diablo": 190,
            "Severed Serration": 191,
            "Shrieking Shades": 192,
            "Restless Wraiths": 193,
            "Infernal Wraith": 195,
            "Phantom Crown": 196,
            "Ancient Specter": 197,
            "Viridescent Peeper": 198,
            "Eyes of Molten": 199,
            "Ominous Stare": 200,
            "Pumpkin Moon": 201,
            "Frantic Spooker": 202,
            "Frightened Poltergeist": 203,
            "Energetic Haunter": 204,
            "Spectral Shackles": 3059,
            "Cursed Confinement": 3060,
            "Cavalier de Carte": 3061,
            "Hollow Flourish": 3063,
            "Magic Shuffle": 3064,
            "Vigorous Pulse": 3065,
            "Thundering Spirit": 3066,
            "Galvanic Defiance": 3067,
            "Wispy Halos": 3068,
            "Nether Wisps": 3069,
            "Aurora Borealis": 3070,
            "Aurora Australis": 3071,
            "Aurora Polaris": 3072,
            "Haunted Kraken": 257,
            "Eerie Kraken": 258,
            "Soulful Slice": 259,
            "Horsemann's Hack": 260,
            "Haunted Forever!": 261,
            "Forever and Forever!": 263,
            "Cursed Forever!": 264,
            "Moth Plague": 265,
            "Malevolent Monoculi": 266,
            "Haunted Wick": 267,
            "Wicked Wick": 269,
            "Spectral Wick": 270,
            "Marigold Ritual": 3088,
            "Pungent Poison": 3090,
            "Blazed Brew": 3091,
            "Mysterious Mixture": 3092,
            "Linguistic Deviation": 3093,
            "Aurelian Seal": 3094,
            "Runic Imprisonment": 3095,
            "Prismatic Haze": 3097,
            "Rising Ritual": 3098,
            "Bloody Grip": 3100,
            "Toxic Grip": 3102,
            "Infernal Grip": 3103,
            "Death Grip": 3104,
            "Celestial Summit": 293,
            "Stellar Ascent": 294,
            "Sapped": 295,
            "Hellspawned Horns": 297,
            "Demonic Impaler": 299,
            "Revenant's Rack": 300,
            "Sixth Sense": 301,
            "Amygdala": 303,
            "The Bone Zone": 304,
            "Arachne's Web": 305,
            "Acidic Climate": 306,
            "Otherworldly Weather": 307,
            "Nightmarish Storm": 308,
            "Deep-Sea Devourer": 3124,
            "Eldritch Horror": 3125,
            "Autumn Leaves": 3126,
            "Dead Man's Party": 3127,
            "Potion Explosion": 3128,
            "Haunted Cremation": 3129,
            "Cremation": 3130,
            "Spectral Fire": 350,
            "Galactic Flame": 351,
            "Revived Recharge": 352,
            "Undead Electricity": 353,
            "Frankencharged": 354,
            "Phantom Plague": 355,
            "Haunting Haze": 356,
            "Vicious Vampires": 357,
            "Ravenous Ravens": 358,
            "Delightful Doves": 359,
            "Searing Stove": 360,
            "Über Blaze": 362,
            "Power Pressure": 3174,
            "Magnifying Momentum": 3176,
            "Charging Catalyst": 3177,
            "Amplifying Aura": 3178,
            "Mystic Fusion": 3179,
            "Obnoxious Confetti": 3180,
            "Lovable Confetti": 3181,
            "Confetti Celebration": 3182,
            "Heavy Rain": 3183,
            "Pumpkin Patch": 3184,
            "Ocean Swirl": 382,
            "Toxic Swirl": 384,
            "Candle Flame": 385,
            "Sizzling Aroma": 387,
            "Toxic Aroma": 389,
            "Current Conductor": 390,
            "Sandy": 392,
            "Hazardous Gas": 3203,
            "Phantasmal Fog": 3204,
            "Haunted Mist": 3205,
            "Split Malice": 3206,
            "Void Crawlers": 3208,
            "Fossil Fueled": 3209,
            "Tar Pit": 3210,
            "Morbidly Beast": 3211,
            "Sparkling Lights": 134,
            "Frozen Icefall": 135,
            "Fragmented Gluons": 136,
            "Fragmented Quarks": 137,
            "Fragmented Photons": 138,
            "Defragmenting Reality": 139,
            "Fragmenting Reality": 141,
            "Refragmenting Reality": 142,
            "Snowfallen": 143,
            "Snowblinded": 144,
            "Pyroland Daydream": 145,
            "Good-Hearted Goodies": 3031,
            "Wintery Wisp": 3032,
            "Arctic Aurora": 3033,
            "Winter Spirit": 3034,
            "Festive Spirit": 3035,
            "Magical Spirit": 3036,
            "Frozen Fractals": 164,
            "Lavender Landfall": 165,
            "Special Snowfall": 166,
            "Divine Desire": 167,
            "Distant Dream": 168,
            "Violent Wintertide": 169,
            "Blighted Snowstorm": 170,
            "Pale Nimbus": 171,
            "Genus Plasmos": 172,
            "Serenus Lumen": 173,
            "Ventum Maris": 174,
            "Mirthful Mistletoe": 175,
            "Delightful Star": 3049,
            "Frosted Star": 3050,
            "Apotheosis": 3051,
            "Ascension": 3052,
            "Reindoonicorn Rancher": 3053,
            "Twinkling Lights": 3055,
            "Shimmering Lights": 3056,
            "Smissmas Tree": 205,
            "Hospitable Festivity": 206,
            "Condescending Embrace": 207,
            "Sparkling Spruce": 209,
            "Glittering Juniper": 210,
            "Prismatic Pine": 211,
            "Spiraling Lights": 212,
            "Twisting Lights": 213,
            "Stardust Pathway": 214,
            "Flurry Rush": 215,
            "Spark of Smissmas": 216,
            "Polar Forecast": 218,
            "Shining Stag": 219,
            "Holiday Horns": 220,
            "Ardent Antlers": 221,
            "Festive Lights": 223,
            "Amethyst Winds": 3073,
            "Golden Gusts": 3074,
            "Smissmas Swirls": 3075,
            "Minty Cypress": 3077,
            "Pristine Pine": 3078,
            "Sparkly Spruce": 3079,
            "Festive Fever": 3081,
            "Golden Glimmer": 3083,
            "Frosty Silver": 3084,
            "Glamorous Dazzle": 3085,
            "Sublime Snowstorm": 3087,
            "Musical Maelstrom": 271,
            "Verdant Virtuoso": 272,
            "Silver Serenade": 273,
            "Cosmic Constellations": 274,
            "Dazzling Constellations": 276,
            "Tainted Frost": 277,
            "Starlight Haze": 278,
            "Charged Arcane": 3105,
            "Thunderous Rage": 3106,
            "Convulsive Fiery": 3107,
            "Festivized Formation": 3108,
            "Twirling Spirits": 3110,
            "Squash n' Twist": 3111,
            "Midnight Sparklers": 3112,
            "Boundless Blizzard": 3113,
            "Icestruck": 309,
            "Goldstruck": 311,
            "Radiant Rivalry": 312,
            "Radiant Legacy": 314,
            "Frosty Flavours": 315,
            "Mint Frost": 317,
            "North Star": 318,
            "Prettiest Star": 320,
            "Festive Falling Star": 321,
            "Lunar Lights": 322,
            "Fairy Lights": 324,
            "Natural Lights": 325,
            "Snowfall": 3131,
            "Galactic Connection": 3132,
            "Dark Twilight": 3134,
            "Eldritch Rift": 3135,
            "Selfless Sensation": 3136,
            "Distant Desire": 3137,
            "Glamorous Glance": 3138,
            "Permafrost Essence": 3139,
            "Arctic Delight": 3141,
            "Winning Spirit": 3142,
            "Petal Prance": 3143,
            "Sizzling": 364,
            "Crystal Crown": 365,
            "Halcyon Halo": 367,
            "Ghosts of Smissmas Time": 368,
            "Aurora Skies": 369,
            "Shining Bokeh": 370,
            "Playful Aurora": 371,
            "Frisky Morning": 372,
            "Snowy Day": 3185,
            "Snowy Spirit": 3186,
            "Lavender Sensation": 3188,
            "Verdant Phenomenon": 3189,
            "Award Winning": 3190,
            "Operatic Triumph": 3192,
            "Tangled Lights": 3193,
            "Chromatic Blaze": 393,
            "Frostfire": 394,
            "Spectrum Inferno": 395,
            "Calm Snowfall": 396,
            "Team Recognition": 397,
            "Old Hire": 399,
            "Analog Fortress": 401,
            "Winter Whiteout": 402,
            "Midnight Frostfall": 403,
            "Twilight Snowfall": 404,
            "Cryogenic": 405,
            "Snow Dome": 3213,
            "Scorching Sensation": 3215,
            "Burning Sensation": 3216,
            "Galactic Dust": 3217,
            "Galactic Cloud": 3218,
            "Aurora Aura": 3219,
            "Northern Nights": 3221,
            "Chilling Mist": 3222,
            "Circuit Break": 3223,
            "Verdatica": 147,
            "Aromatica": 148,
            "Chromatica": 149,
            "Prismatica": 150,
            "Bee Swarm": 151,
            "Frisky Fireflies": 152,
            "Smoldering Spirits": 153,
            "Wandering Wisps": 154,
            "Kaleidoscope": 155,
            "Resonation": 177,
            "Aggradation": 178,
            "Lucidation": 179,
            "Stunning": 180,
            "Ardentum Saturnalis": 181,
            "Fragrancium Elementalis": 182,
            "Reverium Irregularis": 183,
            "Perennial Petals": 185,
            "Flavorsome Sunset": 186,
            "Raspberry Bloom": 187,
            "Iridescence": 188,
            "Crustacean Sensation": 224,
            "Frosted Decadence": 226,
            "Sprinkled Delights": 228,
            "Terrestrial Favor": 229,
            "Tropical Thrill": 230,
            "Flourishing Passion": 231,
            "Dazzling Fireworks": 232,
            "Blazing Fireworks": 233,
            "Shimmering Fireworks": 234,
            "Twinkling Fireworks": 235,
            "Sparkling Fireworks": 236,
            "Glowing Fireworks": 237,
            "Glimmering Fireworks": 238,
            "Flying Lights": 239,
            "Limelight": 241,
            "Shining Star": 242,
            "Cold Cosmos": 243,
            "Refracting Fractals": 244,
            "Startrance": 245,
            "Starlush": 247,
            "Starfire": 248,
            "Stardust": 249,
            "Contagious Eruption": 250,
            "Daydream Eruption": 251,
            "Volcanic Eruption": 252,
            "Divine Sunlight": 253,
            "Audiophile": 254,
            "Soundwave": 255,
            "Synesthesia": 256,
            "Hard Carry": 279,
            "Jellyfish Field": 281,
            "Jellyfish Hunter": 283,
            "Jellyfish Jam": 284,
            "Global Clusters": 285,
            "Celestial Starburst": 286,
            "Sylicone Succiduous": 287,
            "Sakura Smoke Bomb": 288,
            "Treasure Trove": 289,
            "Bubble Breeze": 290,
            "Fireflies": 291,
            "Mountain Halo": 292,
            "Solar Scorched": 3114,
            "Deepsea Rave": 3115,
            "Blooming Beacon": 3117,
            "Beaming Beacon": 3118,
            "Blazing Beacon": 3119,
            "Floppin' Frenzy": 3120,
            "Pastel Trance": 3121,
            "Wildflower Meadows": 3123,
            "Loyalist's Coronet": 327,
            "Knight's Prideful Spirit": 329,
            "Baron's Cherished Chaplet": 330,
            "Lure of the Deep": 331,
            "Violent Viridian": 333,
            "Magenta Monstrum": 334,
            "Rainbow Reverie": 335,
            "Cuban Smoke": 336,
            "Melting Mohawk": 337,
            "Scorched Scalp": 339,
            "Ignited Crest": 340,
            "Rare Shine": 341,
            "Distant Drift": 342,
            "Warp Drive": 344,
            "Overdrive": 345,
            "Butterfly Season": 346,
            "Psycho-Delic": 348,
            "Bewitching Bugs": 349,
            "Dragonflies' Embrace": 3145,
            "Dragonflies' Nature": 3147,
            "Dragonflies' Lucent": 3148,
            "Electrocution": 3149,
            "Distress Signal": 3151,
            "Carioca's Call": 3153,
            "Fiesta Royale": 3154,
            "Grand Jubilee": 3156,
            "Elemental": 3157,
            "Godlike": 3159,
            "Teamwork Valorance": 3160,
            "Legacy Logo": 3162,
            "Desert Wind": 3163,
            "Monsoon Season": 3164,
            "Bountiful Riches": 3165,
            "Luxurious Lover": 3167,
            "Amatory": 3168,
            "Electrum": 3170,
            "Sakura Blessings": 3171,
            "Violent Violets": 3173,
            "Drunkard": 373,
            "Blades of Betrayal": 374,
            "Death's Daggers": 376,
            "Fully Charged": 377,
            "Overcharged": 379,
            "Piercing Headache": 380,
            "Decimating Wind": 381,
            "Seamine": 3194,
            "Iconic Outline": 3196,
            "Subtle Silhouette": 3198,
            "Ocean Reef": 3199,
            "Lost Signal": 3200,
            "Summer Wave": 3201,
            "Shark Attack": 3202,
            "Umbral Lights": 407,
            "Polar Prism": 408,
            "Solar Singed": 409,
            "Floral Growth": 410,
            "Stellar Orbit": 412,
            "Blissful Butterflies": 413,
            "Wispful Wings": 415,
            "Wheat Field": 3224,
            "Luminous Drift": 3225,
            "Luminous Shift": 3227,
            "Showtime Spotlights": 3228,
            "Deep Dive": 3229,
            "Community Sparkle": 4
          },
          /**
           * Includes effect image in element.
           * @param {HTMLElement} itemEl - DOM element.
           * @param {Object} value - Value for Unusual effect.
           */
          modifyElement(itemEl, value) {
            const url = shared.offers.unusual.getEffectURL(value);
            itemEl.style.backgroundImage = `url('${url}')`;
            itemEl.classList.add("unusual");
          },
          /**
           * Gets the effect value from an effect name.
           * @param {string} effectName - Effect name.
           * @returns {string|undefined} Effect value, if available.
           */
          getEffectValue(effectName) {
            return shared.offers.unusual.effectsMap[effectName];
          },
          /**
           * Gets URL of image for effect.
           * @param {number} value - Value of effect.
           * @returns {string} URL string
           */
          getEffectURL(value) {
            return `https://itempedia.tf/assets/particles/${value}_94x94.png`;
          }
        }
      }
    };
    function addAttributesToHoverItems(itemsList) {
      if (itemsList.length === 0) {
        return;
      }
      const {
        getItemAttributes,
        addAttributesToElement
      } = shared.offers.identifiers;
      const attributeCache = (function() {
        const CACHE_INDEX = VERSION + ".getTradeOffers.cache";
        let values = {};
        function save() {
          let value = JSON.stringify(values);
          if (value.length >= 5e4) {
            values = {};
            value = "{}";
          }
          setStored(CACHE_INDEX, value);
        }
        function store(key2, attributes) {
          values[key2] = attributes;
        }
        function get() {
          values = JSON.parse(getStored(CACHE_INDEX) || "{}");
        }
        function key(itemEl) {
          const classinfo = itemEl.getAttribute("data-economy-item");
          const [, , classid, instanceid] = classinfo.split("/");
          return [classid, instanceid].join(":");
        }
        function getValue(key2) {
          return values[key2];
        }
        return {
          save,
          get,
          store,
          key,
          getValue
        };
      })();
      let itemsChecked = 0;
      let cacheSaveTimer;
      attributeCache.get();
      Array.from(itemsList).sort((a, b) => {
        const getValue = (itemEl) => {
          const unusualBorderColor = "rgb(134, 80, 172)";
          if (itemEl.style.borderColor === unusualBorderColor) {
            return 1;
          }
          return -1;
        };
        return getValue(b) - getValue(a);
      }).forEach((itemEl) => {
        const classinfo = itemEl.getAttribute("data-economy-item");
        const [, appid, classid, instanceid] = classinfo.split("/");
        if (appid !== "440") {
          return;
        }
        const cacheKey = attributeCache.key(itemEl);
        const cachedValue = attributeCache.getValue(cacheKey);
        if (cachedValue) {
          addAttributesToElement(itemEl, cachedValue);
        } else {
          const itemStr = [appid, classid, instanceid].join("/");
          const uri = `economy/itemclasshover/${itemStr}?content_only=1&l=english`;
          const req = new WINDOW.CDelayedAJAXData(uri, 0);
          const delay = 5e3 * Math.floor(itemsChecked / 50);
          itemsChecked++;
          setTimeout(() => {
            req.RunWhenAJAXReady(() => {
              const html = req.m_$Data[2].innerHTML;
              const match = html.match(/BuildHover\(\s*?\'economy_item_[A-z0-9]+\',\s*?(.*)\s\);/);
              try {
                const item = JSON.parse(match[1]);
                const attributes = getItemAttributes(item);
                addAttributesToElement(itemEl, attributes);
                attributeCache.store(cacheKey, attributes);
                clearTimeout(cacheSaveTimer);
                cacheSaveTimer = setTimeout(attributeCache.save, 1e3);
              } catch (e) {
              }
            });
          }, delay);
        }
      });
    }
    function setStored(name, value) {
      GM_setValue(name, value);
    }
    function getStored(name) {
      return GM_getValue(name);
    }
    return {
      WINDOW,
      $,
      Utils,
      shared,
      addAttributesToHoverItems,
      setStored,
      getStored
    };
  }

  // scripts/steam-trade-offer-enhancer/src/stoe/js/steamcommunity.com.tradeoffer.js
  var steamcommunity_com_tradeoffer_exports = {};
  __export(steamcommunity_com_tradeoffer_exports, {
    includes: () => includes,
    main: () => main
  });
  var includes = [/^https?:\/\/steamcommunity\.com\/tradeoffer.*/];
  function main({ WINDOW, $, Utils, shared, getStored, setStored }) {
    const urlParams = Utils.getURLParams();
    const { UserYou: UserYou2, UserThem: UserThem2 } = WINDOW;
    const STEAMID = UserYou2.strSteamId;
    const PARTNER_STEAMID = UserThem2.strSteamId;
    const INVENTORY = WINDOW.g_rgAppContextData;
    const PARTNER_INVENTORY = WINDOW.g_rgPartnerAppContextData;
    const TRADE_STATUS = WINDOW.g_rgCurrentTradeStatus;
    const page = {
      $document: $(document),
      $body: $("body"),
      $yourSlots: $("#your_slots"),
      $theirSlots: $("#their_slots"),
      $inventories: $("#inventories"),
      $inventoryBox: $("#inventory_box"),
      $inventoryDisplayControls: $("#inventory_displaycontrols"),
      $inventorySelectYour: $("#inventory_select_your_inventory"),
      $inventorySelectTheir: $("#inventory_select_their_inventory"),
      $tradeBoxContents: $("#inventory_box div.trade_box_contents"),
      $appSelectOption: $(".appselect_options .option"),
      // get jquery elements which are constantly changing based on page state
      get: {
        $inventory: () => $(".inventory_ctn:visible").not("#trade_inventory_unavailable"),
        $activeInventoryTab: () => $(".inventory_user_tab.active"),
        $modifyTradeOffer: () => $("div.modify_trade_offer:visible"),
        $appSelectImg: () => $("#appselect_activeapp img"),
        $deadItem: () => $('a[href$="_undefined"]'),
        $changeOfferButton: () => $("#modify_trade_offer_opts div.content")
      }
    };
    const stored = {
      id_visible: "getTradeOfferWindow.id_visible"
    };
    const tradeOfferWindow = /* @__PURE__ */ (function() {
      function dumpSummary(type, itemsList, isYou, User) {
        function evaluateItems(itemsList2, isYou2) {
          const inventory = isYou2 ? INVENTORY : PARTNER_INVENTORY;
          const apps2 = {};
          const items2 = {};
          const total2 = itemsList2.length;
          for (let i = 0; i < total2; i++) {
            const itemEl = itemsList2[i];
            const split = itemEl.getAttribute("id").replace(/^item/, "").split("_");
            const [appid, contextid, assetid] = split;
            const img = itemEl.querySelector("img").getAttribute("src");
            const borderColor = itemEl.style.borderColor;
            const effect = itemEl.getAttribute("data-effect");
            const uncraft = itemEl.classList.contains("uncraft");
            const strange = itemEl.classList.contains("strange");
            const item = inventory[appid] && inventory[appid].rgContexts[contextid].inventory.rgInventory[assetid];
            if (!item) {
              return null;
            }
            const key = attributesToString({
              img,
              borderColor,
              effect,
              uncraft,
              strange
            });
            items2[key] = (items2[key] || 0) + 1;
            if (apps2[appid] === void 0) {
              apps2[appid] = [];
            }
            apps2[appid].push(assetid);
          }
          return {
            total: total2,
            apps: apps2,
            items: items2
          };
        }
        function attributesToString({
          img,
          borderColor,
          effect,
          uncraft,
          strange
        }) {
          return `${img || ""}
${borderColor || ""}
${effect || ""}
${uncraft ? "1" : ""}
${strange ? "1" : ""}`;
        }
        function attributesFromString(str) {
          const parts = str.split("\n");
          return {
            img: parts[0] || void 0,
            borderColor: parts[1] || void 0,
            effect: parts[2] || void 0,
            uncraft: parts[3] === "1",
            strange: parts[4] === "1"
          };
        }
        function getSummary(items2, apps2, steamid2) {
          const { getEffectURL } = shared.offers.unusual;
          const ids = apps2["440"];
          let html2 = "";
          if (ids) {
            const url = `https://backpack.tf/profiles/${steamid2}?select=${ids.join(",")}`;
            html2 += `<a title="Open on backpack.tf" href="${url}" target="_blank">`;
          }
          for (let key in items2) {
            const {
              img,
              borderColor,
              effect,
              uncraft,
              strange
            } = attributesFromString(key);
            const count = items2[key];
            let backgroundImages = `url(${img})`;
            let classes = "summary_item";
            if (effect !== void 0 && effect !== "none") {
              backgroundImages += `, url('${getEffectURL(effect)}')`;
            }
            if (uncraft) {
              classes += " uncraft";
            }
            if (strange) {
              classes += " strange";
            }
            const styles = `background-image: ${backgroundImages}; border-color: ${borderColor};`;
            const badge = count > 1 ? `<span class="summary_badge">${count}</span>` : "&nbsp;";
            html2 += `<span class="${classes}" style="${styles}">${badge}</span>`;
          }
          if (ids) {
            html2 += "</a>";
          }
          return html2;
        }
        function getHeader(type2, total2) {
          const itemsStr = total2 === 1 ? "item" : "items";
          return `<div class="summary_header">${type2} summary (${total2} ${itemsStr}):</div>`;
        }
        const summary = evaluateItems(itemsList, isYou);
        if (summary === null || summary.total === 0) {
          return "";
        }
        const { total, apps, items } = summary;
        const steamid = User.strSteamId;
        const html = getHeader(type, total) + getSummary(items, apps, steamid);
        return html;
      }
      function summarize(isYou) {
        const name = isYou ? "My" : "Their";
        const user = isYou ? UserYou2 : UserThem2;
        const $slots = isYou ? page.$yourSlots : page.$theirSlots;
        const $container = isYou ? page.$yourSummary : page.$theirSummary;
        const itemsList = $slots.get(0).querySelectorAll("div.item");
        const html = dumpSummary(name, itemsList, isYou, user);
        $container.html(html);
      }
      function clearItemsInOffer($addedItems) {
        const items = $addedItems.find("div.item").get();
        RemoveItemsFromTrade(items.reverse());
      }
      function addItemsByElements(itemsList) {
        if (WINDOW.Economy_UseResponsiveLayout() && WINDOW.ResponsiveTrade_SwitchMode) {
          WINDOW.ResponsiveTrade_SwitchMode(0);
        }
        const slotsCache = {};
        for (let i = 0; i < itemsList.length; i++) {
          const elItem = itemsList[i];
          if (WINDOW.BIsInTradeSlot(elItem)) {
            continue;
          }
          const item = elItem.rgItem;
          if (item.is_stackable) {
            continue;
          }
          const xferAmount = 1;
          const is_currency = false;
          const { g_rgCurrentTradeStatus: g_rgCurrentTradeStatus2 } = WINDOW;
          const userslots = item.is_their_item ? g_rgCurrentTradeStatus2.them : g_rgCurrentTradeStatus2.me;
          const slots = is_currency ? userslots.currency : userslots.assets;
          let bChanged = false;
          const slotsCacheKey = item.is_their_item ? "them" : "me";
          const slotsCacheCurrencyKey = is_currency ? "currency" : "asset";
          if (!slotsCache[slotsCacheKey]) {
            slotsCache[slotsCacheKey] = {};
          }
          if (!slotsCache[slotsCacheKey][slotsCacheCurrencyKey]) {
            slotsCache[slotsCacheKey][slotsCacheCurrencyKey] = slots.reduce((accum, slot, i2) => {
              accum[slot.appid + "_" + slot.contextid + "_" + slot.id] = i2;
              return accum;
            }, {});
          }
          const key = item.appid + "_" + item.contextid + "_" + item.id;
          const iExistingElement = slotsCache[slotsCacheKey][slotsCacheCurrencyKey][key];
          if (iExistingElement !== void 0) {
            if (slots[iExistingElement].amount !== xferAmount) {
              slots[iExistingElement].amount = xferAmount;
              bChanged = true;
            }
          } else {
            const oSlot = {
              appid: item.appid,
              contextid: item.contextid,
              amount: xferAmount
            };
            if (is_currency) {
              oSlot.currencyid = item.id;
            } else {
              oSlot.assetid = item.id;
            }
            slots.push(oSlot);
            slotsCache[slotsCacheKey][slotsCacheCurrencyKey][key] = slots.length - 1;
            bChanged = true;
          }
          if (!bChanged) {
            continue;
          }
          WINDOW.GTradeStateManager.m_bChangesMade = true;
        }
        WINDOW.g_rgCurrentTradeStatus.version++;
        WINDOW.RefreshTradeStatus(WINDOW.g_rgCurrentTradeStatus);
      }
      function clear($addedItems) {
        clearItemsInOffer($addedItems);
      }
      function updateDisplay(isYou, appid) {
        const isTF2 = appid == 440;
        const isCSGO = appid == 730;
        const listingIntent = urlParams.listing_intent;
        const showKeys = isTF2 || isCSGO;
        const showMetal = isTF2;
        const isBuying = Boolean(
          isYou && listingIntent == 1
        );
        const isSelling = Boolean(
          !isYou && listingIntent == 0
        );
        const showListingButton = Boolean(
          isTF2 && (isBuying || isSelling)
        );
        updateVisibility(page.btns.$items, true);
        updateVisibility(page.btns.$keys, showKeys);
        updateVisibility(page.btns.$metal, showMetal);
        updateVisibility(page.btns.$listing, showListingButton);
      }
      function userChanged($inventoryTab) {
        function appIdFallback() {
          const src = page.get.$appSelectImg().attr("src") || "";
          const match2 = src.match(/public\/images\/apps\/(\d+)/);
          return match2 && match2[1];
        }
        const $inventory = page.get.$inventory();
        const isYou = $inventoryTab.attr("id") === "inventory_select_your_inventory";
        const match = $inventory.attr("id").match(/(\d+)_(\d+)$/);
        const appid = match && match[1] || appIdFallback();
        updateDisplay(isYou, appid);
      }
      return {
        summarize,
        addItemsByElements,
        clear,
        updateDisplay,
        userChanged
      };
    })();
    const inventoryManager = (function() {
      const inventories = {};
      const users = {};
      users[STEAMID] = [];
      users[PARTNER_STEAMID] = [];
      inventories[STEAMID] = {};
      inventories[PARTNER_STEAMID] = {};
      function call(steamid, appid, contextid) {
        const actions = [
          ...users[steamid],
          ...inventories[steamid][appid] && inventories[steamid][appid][contextid] || []
        ];
        users[steamid] = [];
        inventories[steamid][appid] = [];
        actions.forEach((fn) => fn(steamid, appid, contextid));
      }
      function register(steamid, appid, contextid, fn) {
        if (!fn) {
          fn = appid;
          users[steamid].push(fn);
        } else {
          if (!inventories[steamid][appid]) {
            inventories[steamid][appid] = {};
          }
          if (!inventories[steamid][appid][contextid]) {
            inventories[steamid][appid][contextid] = [];
          }
          inventories[steamid][appid][contextid].push(fn);
        }
      }
      function registerForUser(steamid, fn) {
        users[steamid].push(fn);
      }
      return {
        register,
        registerForUser,
        call
      };
    })();
    const collectItems = /* @__PURE__ */ (function() {
      const identifiers = {
        // item is key
        isKey(item) {
          switch (parseInt(item.appid)) {
            case 440:
              return item.market_hash_name === "Mann Co. Supply Crate Key";
            case 730:
              return identifiers.hasTag(item, "Type", "Key");
          }
          return null;
        },
        // item has tag
        hasTag(item, tagName, tagValue) {
          if (!item.tags) return null;
          const tags = item.tags;
          for (let i = 0, n = tags.length; i < n; i++) {
            const tag = tags[i];
            const hasTag = Boolean(
              tag.category === tagName && tagValue === tag.name
            );
            if (hasTag) {
              return true;
            }
          }
          return null;
        }
      };
      const finders = {
        metal(isYou, amount, index, name) {
          return pickItems(isYou, amount, index, (item) => {
            return Boolean(
              // the item is from tf2
              item.appid == 440 && // the market hash name is the same as the name
              item.market_hash_name === name
            );
          });
        },
        // return items by array of id's
        id(ids) {
          const filter = (item) => {
            return ids.indexOf(item.id) !== -1;
          };
          const items = pickItems(null, ids.length, 0, filter).sort((a, b) => {
            return ids.indexOf(a.id) - ids.indexOf(b.id);
          });
          return items;
        }
      };
      function pickItems(isYou, amount, index, filter) {
        function getItems2(isYou2) {
          const $items = (isYou2 ? page.$yourSlots : page.$theirSlots).find(".item");
          const inventory = getInventory(appid, contextid, isYou2);
          const addedIDs = $items.toArray().reduce((arr, el) => {
            const item = el.rgItem;
            const assetid = item.id;
            if (item.appid == appid) {
              arr.push(assetid);
            }
            return arr;
          }, []);
          const ids = Object.keys(inventory);
          const total = [];
          let items = [];
          let currentIndex = 0;
          if (index < 0) {
            index = (index + 1) * -1;
            ids.reverse();
          }
          for (let i = 0; i < ids.length; i++) {
            const id = ids[i];
            const item = inventory[id];
            if (addedIDs.indexOf(id) !== -1) {
              if (index !== 0 && filter(item)) {
                currentIndex++;
              }
              continue;
            } else if (items.length >= amount) {
              break;
            } else if (filter(item)) {
              if (currentIndex >= index) {
                items.push(item);
              }
              total.push(item);
              currentIndex++;
            }
          }
          if (items < amount) {
            items = total.splice(offsetIndex(index, amount, total.length), amount);
          }
          return items;
        }
        const { appid, contextid } = getInventoryContext();
        if (!appid) {
          return;
        }
        if (isYou === null) {
          return Utils.flatten([
            true,
            false
          ].map(getItems2));
        }
        return getItems2(isYou);
      }
      function offsetIndex(index, amount, length) {
        if (index < 0) {
          return Math.max(0, length - (amount + index + 1));
        }
        if (index + amount >= length) {
          return Math.max(0, length - amount);
        }
        return index;
      }
      function getElementsForItems(items) {
        return items.map((item) => {
          const id = `item${item.appid}_${item.contextid}_${item.id}`;
          return document.getElementById(id);
        }).filter((el) => el !== null);
      }
      function getItemsForMetal(isYou, amount, index) {
        function toScrap(num) {
          return Math.round(num / (1 / 9));
        }
        function valueMet() {
          return total === amount;
        }
        function getMetal(arr, type) {
          if (valueMet()) {
            return arr;
          }
          const curValue = values[type];
          const valueNeeded = amount - total;
          const amountToAdd = Math.floor(valueNeeded / curValue);
          const items2 = finder(isYou, amountToAdd, index, type);
          const amountAdded = Math.min(
            amountToAdd,
            // there isn't quite enough there...
            items2.length
          );
          total = total + amountAdded * curValue;
          return arr.concat(items2);
        }
        amount = toScrap(amount);
        let total = 0;
        const finder = finders.metal;
        const values = {
          "Refined Metal": 9,
          "Reclaimed Metal": 3,
          "Scrap Metal": 1
        };
        const metal = Object.keys(values).reduce(getMetal, []);
        const items = getElementsForItems(metal);
        const satisfied = valueMet();
        return {
          items,
          satisfied
        };
      }
      function getItems(mode, amount, index, isYou) {
        switch (mode) {
          // get keys
          case "KEYS": {
            const found = pickItems(isYou, amount, index, identifiers.isKey);
            const items = getElementsForItems(found);
            const satisfied = amount === items.length;
            return {
              items,
              satisfied
            };
          }
          // get amount of metal (keys, ref, scrap);
          case "METAL": {
            const {
              items,
              satisfied
            } = getItemsForMetal(isYou, amount, index);
            return {
              items,
              satisfied
            };
          }
          // get items by id
          case "ID": {
            const ids = index;
            const found = finders.id(ids);
            const items = getElementsForItems(found);
            const satisfied = ids.length === items.length;
            return {
              items,
              satisfied
            };
          }
          // get items by whether they were recently obtained
          case "RECENT": {
            const getNearNumbers = (nums, near, gap) => {
              if (nums.length === 0) {
                return [];
              }
              const getDistance = (num) => Math.abs(num - near);
              const sorted = nums.map((num) => {
                return {
                  num,
                  distance: getDistance(num)
                };
              }).sort((a, b) => {
                return a.distance - b.distance;
              });
              if (sorted[0].distance > gap) {
                return [];
              }
              const values = [sorted[0].num];
              for (let i = 1; i < sorted.length; i++) {
                const current = sorted[i];
                const prev = sorted[i - 1];
                const difference = Math.abs(prev.distance - current.distance);
                if (difference > gap) {
                  return values;
                }
                values.push(current.num);
              }
              return values;
            };
            const isVisible = (i, el) => {
              return el.parentNode.style.display !== "none";
            };
            let found = page.get.$inventory().find("div.item").filter(isVisible).toArray();
            if (index < 0) {
              index = (index + 1) * -1;
              found = found.reverse();
            }
            const $items = (isYou ? page.$yourSlots : page.$theirSlots).find(".item");
            const getItemIdFromElement = (el) => el.id.split("_")[2];
            const filterIds = (mustInclude, ids2, processor) => {
              const map = ids2.reduce((map2, id) => {
                map2[id] = true;
                return map2;
              }, {});
              return function(value) {
                const id = processor ? processor(value) : value;
                const hasId = Boolean(map[id]);
                return mustInclude === hasId;
              };
            };
            const { appid } = getInventoryContext(isYou);
            const addedIDs = $items.toArray().reduce((arr, el) => {
              const rgItem = el.rgItem;
              const assetid = rgItem.id;
              if (rgItem.appid == appid) {
                arr.push(assetid);
              }
              return arr;
            }, []);
            const ids = found.map((el) => parseInt(getItemIdFromElement(el))).filter(filterIds(false, addedIDs));
            const highestId = Math.max(0, ...ids);
            const nearIds = getNearNumbers(ids, highestId, 100).map((id) => id.toString());
            const items = found.filter(filterIds(true, nearIds, getItemIdFromElement));
            const satisfied = nearIds.length === items.length;
            return {
              items,
              satisfied
            };
          }
          // get items displayed in the inventory
          case "ITEMS": {
            let isVisible = function(_i, el) {
              return el.parentNode.style.display !== "none";
            };
            let found = page.get.$inventory().find("div.item").filter(isVisible).toArray();
            if (index < 0) {
              index = (index + 1) * -1;
              found = found.reverse();
            }
            const offset = offsetIndex(index, amount, found.length);
            const items = found.splice(offset, amount);
            const satisfied = amount === items.length;
            return {
              items,
              satisfied
            };
          }
          default:
            throw new Error(`Unknown mode: ${mode}`);
        }
      }
      return getItems;
    })();
    function RemoveItemsFromTrade(items) {
      function checkItems(items2, isYou) {
        if (items2.length === 0) {
          return false;
        }
        function getGroups(rgItems) {
          const groupBy = Utils.groupBy;
          const grouped = groupBy(rgItems, "appid");
          for (let appid in grouped) {
            grouped[appid] = groupBy(grouped[appid], "contextid");
            for (let contextid in grouped[appid]) {
              grouped[appid][contextid] = groupBy(grouped[appid][contextid], "id");
            }
          }
          return grouped;
        }
        function iterItems(items3) {
          let rgItems = [];
          const revertItem = WINDOW.RevertItem;
          const isInTradeSlot = WINDOW.BIsInTradeSlot;
          const cleanSlot = WINDOW.CleanupSlot;
          const setStackItemInTrade = WINDOW.SetStackableItemInTrade;
          for (let i = items3.length - 1; i >= 0; i--) {
            const elItem = items3[i];
            const item = elItem.rgItem;
            if (isInTradeSlot(elItem)) {
              cleanSlot(elItem.parentNode.parentNode);
            }
            if (item.is_stackable) {
              setStackItemInTrade(item, 0);
              continue;
            }
            revertItem(item);
            item.homeElement.down(".slot_actionmenu_button").show();
            rgItems.push(item);
          }
          return rgItems;
        }
        function iterAssets(rgItems) {
          if (rgItems.length === 0) {
            return false;
          }
          const getItem = ({ appid, contextid, assetid }) => {
            return groups[appid] && groups[appid][contextid] && groups[appid][contextid][assetid];
          };
          const slots = isYou ? TRADE_STATUS.me : TRADE_STATUS.them;
          const groups = getGroups(rgItems);
          let assets = slots.assets;
          let bChanged;
          for (let i = assets.length - 1; i >= 0; i--) {
            const asset = assets[i];
            const item = getItem(asset);
            if (item) {
              bChanged = true;
              assets.splice(i, 1);
            }
          }
          return bChanged;
        }
        return iterAssets(iterItems(items2));
      }
      const manager = WINDOW.GTradeStateManager;
      const [yours, theirs] = Utils.partition(items, (elItem) => {
        return !elItem.rgItem.is_their_item;
      });
      const hasChanged = [
        checkItems(yours, true),
        checkItems(theirs, false)
      ].some(Boolean);
      if (hasChanged) {
        manager.m_bChangesMade = true;
        manager.UpdateTradeStatus();
      }
    }
    function getInventory(appid, contextid, isYou) {
      const user = isYou ? UserYou2 : UserThem2;
      return user.rgAppInfo[appid] && user.rgAppInfo[appid].rgContexts[contextid].inventory && user.rgAppInfo[appid].rgContexts[contextid].inventory.rgInventory || {};
    }
    function getInventoryContext() {
      const $inventory = page.get.$inventory();
      const match = ($inventory.attr("id") || "").match(/(\d+)_(\d+)$/);
      const [, appid, contextid] = match || [];
      return {
        appid,
        contextid
      };
    }
    function updateVisibility($el, show) {
      if (show) {
        $el.show();
      } else {
        $el.hide();
      }
    }
    function configureState() {
      tradeOfferWindow.userChanged(page.get.$activeInventoryTab());
      if (getStored(stored.id_visible) == 1) {
        page.fields.$ids.show();
      }
      if (urlParams.listing_intent !== void 0) {
        const isSelling = urlParams.listing_intent == 0;
        page.btns.$listing.addClass(isSelling ? "selling" : "buying");
      }
    }
    function customizeItems(inventory) {
      const { addAttributes } = shared.offers.identifiers;
      for (let assetid in inventory) {
        const item = inventory[assetid];
        if (item.element) {
          addAttributes(item, item.element);
        }
      }
    }
    {
      const $tradeBox = page.$tradeBoxContents;
      const $clear = $('<div style="clear: both"/>');
      $tradeBox.append(`
            <div id="controls">
                <div class="trade_rule selectableNone"/>
                <div class="selectableNone">Add multiple items:</div>
                <div class="filter_ctn">
                    <input id="amount_control" class="filter_search_box" type="number" min="0" step="any" placeholder="amount"/>
                    <input id="index_control" class="filter_search_box" type="number" min="0" placeholder="index"/>
                </div>
                <div id="add_btns" class="control_fields">
                    <div id="btn_additems" class="btn_black btn_small">
                        <span>Add</span>
                    </div>
                    <div id="btn_addkeys" class="btn_green btn_black btn_small">
                        <span>Add Keys</span>
                    </div>
                    <div id="btn_addmetal" class="btn_silver btn_black btn_small">
                        <span>Add Metal</span>
                    </div>
                    <div id="btn_addrecent" class="btn_silver btn_black btn_small">
                        <span>Add Recent</span>
                    </div>
                    <div id="btn_addlisting" class="btn_blue btn_black btn_small">
                        <span>Add Listing</span>
                    </div>
                </div>
                <div id="clear_btns" class="control_fields">
                    <div id="btn_clearmyitems" type="button" class="btn_black btn_small">
                        <span>Clear my items</span>
                    </div>
                    <div id="btn_cleartheiritems" type="button" class="btn_black btn_small">
                        <span>Clear their items</span>
                    </div>
                </div>
                <div id="id_fields" class="control_fields" style="display: none;">
                    <div class="filter_ctn">
                        <div class="filter_control_ctn">
                            <input id="ids_control" class="filter_search_box filter_full" type="text" placeholder="ids" autocomplete="off"/>
                        </div>
                        <div class="filter_tag_button_ctn filter_right_controls">
                            <div id="btn_addids" type="button" class="btn_black btn_small">
                                <span>Add</span>
                            </div>
                            <div id="btn_getids" type="button" class="btn_black btn_small">
                                <span>Get</span>
                            </div>
                        </div>
                        <div style="clear:both;"></div>
                    </div>
                </div>
            </div>  
            <div id="tradeoffer_items_summary">
                <div class="items_summary" id="your_summary"></div>
                <div class="items_summary" id="their_summary"></div>
            </div>
        `);
      $clear.insertAfter(page.$inventories);
      page.$offerSummary = $("#tradeoffer_items_summary");
      page.$yourSummary = $("#your_summary");
      page.$theirSummary = $("#their_summary");
      page.$controls = $("#controls");
      page.controls = {
        $amount: $("#amount_control"),
        $index: $("#index_control"),
        $ids: $("#ids_control")
      };
      page.fields = {
        $ids: $("#id_fields"),
        $controls: $("#controls")
      };
      page.btns = {
        $clearMy: $("#btn_clearmyitems"),
        $clearTheir: $("#btn_cleartheiritems"),
        $items: $("#btn_additems"),
        $keys: $("#btn_addkeys"),
        $metal: $("#btn_addmetal"),
        $recent: $("#btn_addrecent"),
        $listing: $("#btn_addlisting"),
        $addIDs: $("#btn_addids"),
        $getIDs: $("#btn_getids")
      };
    }
    {
      let appChanged = function(appEl) {
        const id = appEl.getAttribute("id");
        const match = id.match(/appselect_option_(you|them)_(\d+)_(\d+)/);
        if (!match) {
          return;
        }
        const isYou = match[1] === "you";
        const [, , appid, _contextid] = match;
        tradeOfferWindow.updateDisplay(isYou, appid);
      }, addIDs = function(idsStr) {
        const ids = Utils.getIDsFromString(idsStr);
        if (ids === null) {
          return;
        }
        addItems("ID", 0, ids, null);
      }, getDefaultsForAddItems = function() {
        return [
          // amount
          parseFloat(page.controls.$amount.val()) || 1,
          // index
          parseInt(page.controls.$index.val()) || 0,
          // your inventory is selected
          page.$inventorySelectYour.hasClass("active")
        ];
      }, toggleIDFields = function() {
        const $controls = page.fields.$ids.toggle();
        const isVisible = $controls.is(":visible") ? 1 : 0;
        setStored(stored.id_visible, isVisible);
      }, getIDs = function() {
        const $inventoryTab = page.get.$activeInventoryTab();
        const isYou = $inventoryTab.attr("id") === "inventory_select_your_inventory";
        const $slots = isYou ? page.$yourSlots : page.$theirSlots;
        const $items = $slots.find("div.item");
        return $items.toArray().map((el) => {
          const rgItem = el.rgItem;
          const assetid = rgItem.id;
          return assetid;
        });
      }, keyPressed = function(e) {
        Utils.execHotKey(e, {
          // P
          112: toggleIDFields
        });
      }, addItems = function(mode = "ITEMS", amount = 1, index = 0, isYou = true) {
        const canModify = Boolean(
          // an inventory is not selected
          (/(\d+)_(\d+)$/.test(page.get.$inventory().attr("id")) || // the offer cannot be modified
          page.get.$modifyTradeOffer().length === 0) && // the "Change offer" button is not visible
          !page.get.$changeOfferButton().is(":visible")
        );
        if (canModify) {
          const {
            items,
            satisfied
          } = collectItems(
            mode,
            amount,
            index,
            isYou
          );
          tradeOfferWindow.addItemsByElements(items);
          return satisfied;
        }
        return null;
      };
      async function addListingPrice() {
        async function addCurrencies(isYou2, currencies) {
          const names = Object.keys(currencies).filter((currency) => {
            return currencies[currency] > 0;
          });
          const index = parseInt(page.controls.$index.val()) || 0;
          const reasons2 = [];
          for (let i = 0; i < names.length; i++) {
            const currency = names[i];
            const amount = currencies[currency];
            const satisfied = addItems(currency, amount, index, isYou2);
            if (satisfied === false) {
              reasons2.push(`not enough ${currency.toLowerCase()}`);
            }
          }
          return reasons2;
        }
        const listingIntent = urlParams.listing_intent;
        const isYou = listingIntent == 1;
        const reasons = await addCurrencies(isYou, {
          KEYS: parseInt(urlParams.listing_currencies_keys) || 0,
          METAL: parseFloat(urlParams.listing_currencies_metal) || 0
        });
        if (reasons.length > 0) {
          alert(`Listing value could not be met: ${reasons.join(" and ")}`);
        }
      }
      page.$appSelectOption.on("click", (e) => {
        appChanged(e.target);
      });
      page.$inventorySelectYour.on("click", () => {
        tradeOfferWindow.userChanged(page.$inventorySelectYour);
      });
      page.$inventorySelectTheir.on("click", () => {
        tradeOfferWindow.userChanged(page.$inventorySelectTheir);
      });
      page.btns.$clearMy.on("click", () => {
        tradeOfferWindow.clear(page.$yourSlots);
      });
      page.btns.$clearTheir.on("click", () => {
        tradeOfferWindow.clear(page.$theirSlots);
      });
      page.btns.$items.on("click", () => {
        addItems("ITEMS", ...getDefaultsForAddItems());
      });
      page.btns.$keys.on("click", () => {
        addItems("KEYS", ...getDefaultsForAddItems());
      });
      page.btns.$metal.on("click", () => {
        addItems("METAL", ...getDefaultsForAddItems());
      });
      page.btns.$recent.on("click", () => {
        addItems("RECENT", ...getDefaultsForAddItems());
      });
      page.btns.$listing.on("click", () => {
        addListingPrice();
      });
      page.btns.$addIDs.on("click", () => {
        addIDs(page.controls.$ids.val());
      });
      page.btns.$getIDs.on("click", () => {
        page.controls.$ids.val(getIDs().join(","));
      });
      page.$document.on("keypress", (e) => {
        keyPressed(e);
      });
    }
    {
      let forceInventory = function(appid, contextid) {
        TRADE_STATUS.them.assets.push({
          appid,
          contextid,
          assetid: "0",
          amount: 1
        });
        try {
          WINDOW.RefreshTradeStatus(TRADE_STATUS, true);
        } catch (e) {
        }
        TRADE_STATUS.them.assets = [];
        try {
          WINDOW.RefreshTradeStatus(TRADE_STATUS, true);
        } catch (e) {
        }
      }, customizeElements = function(steamid, appid, contextid) {
        const isYou = steamid === STEAMID;
        const inventory = isYou ? INVENTORY : PARTNER_INVENTORY;
        const contextInventory = inventory[appid].rgContexts[contextid].inventory.rgInventory;
        if (!isYou) {
          forceVisibility();
        }
        customizeItems(contextInventory);
        tradeOfferWindow.summarize(isYou);
      }, forceVisibility = function() {
        const $activeTab = page.get.$activeInventoryTab();
        const $theirs = page.$inventorySelectTheir;
        $theirs.trigger("click");
        $activeTab.trigger("click");
      };
      inventoryManager.registerForUser(STEAMID, () => {
      });
      if (urlParams.listing_intent !== void 0) {
        const isSelling = urlParams.listing_intent == 0;
        page.btns.$listing.addClass(isSelling ? "selling" : "buying");
        if (isSelling) {
          forceInventory("440", "2");
        }
      }
      if (urlParams.for_item !== void 0) {
        const [appid, contextid, assetid] = urlParams.for_item.split("_");
        const item = {
          appid,
          contextid,
          assetid,
          amount: 1
        };
        TRADE_STATUS.them.assets.push(item);
        WINDOW.RefreshTradeStatus(TRADE_STATUS, true);
        inventoryManager.register(PARTNER_STEAMID, appid, contextid, () => {
          if (page.get.$deadItem().length === 0) {
            return;
          }
          TRADE_STATUS.them.assets = [];
          WINDOW.RefreshTradeStatus(TRADE_STATUS, true);
          alert(
            `Seems like the item you are looking to buy (ID: ${assetid}) is no longer available. You should check other user's backpack and see if it's still there.`
          );
        });
      }
      [STEAMID, PARTNER_STEAMID].forEach((steamid) => {
        inventoryManager.register(steamid, "440", "2", customizeElements);
      });
    }
    {
      {
        let observeSlots = function(slotsEl, isYou) {
          function summarize() {
            tradeOfferWindow.summarize(isYou);
            lastSummarized = /* @__PURE__ */ new Date();
          }
          const observer = new MutationObserver(() => {
            const canInstantSummarize = Boolean(
              !lastSummarized || // compare with date when last summarized
              /* @__PURE__ */ new Date() - lastSummarized > 200 || // large summaries take longer to build and can hurt performance
              slotsEl.children.length <= 204
            );
            const interval = canInstantSummarize ? 10 : 200;
            clearTimeout(timer);
            timer = setTimeout(summarize, interval);
          });
          let lastSummarized = /* @__PURE__ */ new Date();
          let timer;
          observer.observe(slotsEl, {
            childList: true,
            characterData: false,
            subtree: true
          });
        };
        observeSlots(page.$yourSlots[0], true);
        observeSlots(page.$theirSlots[0], false);
      }
      {
        const observer = new MutationObserver((mutations) => {
          if (!mutations[0].addedNodes) return;
          const mutation = mutations[0];
          const inventory = mutation.addedNodes[0];
          const split = inventory.id.replace("inventory_", "").split("_");
          const [steamid, appid, contextid] = split;
          configureState();
          inventoryManager.call(steamid, appid, contextid);
        });
        observer.observe(page.$inventories[0], {
          childList: true,
          characterData: false,
          subtree: false
        });
      }
    }
    {
      updateVisibility(page.btns.$keys, false);
      updateVisibility(page.btns.$metal, false);
      updateVisibility(page.btns.$listing, false);
    }
    {
      let hideElement = function(el) {
        el.style.display = "none";
      }, showElement = function(el) {
        el.style.display = "";
      };
      WINDOW.UpdateSlots = function(rgSlotItems, rgCurrency, bYourSlots, user, version) {
        const { $: $2 } = WINDOW;
        const slotContainerEl = bYourSlots ? document.getElementById("your_slots") : document.getElementById("their_slots");
        const elCurrencySlotContainer = bYourSlots ? $2("your_slots_currency") : $2("their_slots_currency");
        let cMaxSlotId = 0;
        if (rgSlotItems instanceof Array) {
          cMaxSlotId = rgSlotItems.length;
        } else {
          for (let slotid in rgSlotItems) {
            let iSlot = parseInt(slotid);
            if (iSlot && !isNaN(iSlot)) {
              cMaxSlotId = Math.max(iSlot, cMaxSlotId);
            }
          }
          cMaxSlotId++;
        }
        let cCurrenciesInTrade = 0;
        for (let iCurrency = 0; iCurrency < rgCurrency.length; iCurrency++) {
          const currencyUpdate = rgCurrency[iCurrency];
          const inventory = user.getInventory(currencyUpdate.appid, currencyUpdate.contextid);
          if (!inventory || inventory.BIsPendingInventory()) {
            continue;
          }
          cCurrenciesInTrade++;
          const currency = user.FindCurrency(currencyUpdate.appid, currencyUpdate.contextid, currencyUpdate.currencyid);
          const stack = WINDOW.GetTradeItemStack(user, currency);
          if (parseInt(stack.amount) + parseInt(stack.fee) != currencyUpdate.amount) {
            WINDOW.UpdateTradeItemStackDisplay(currency, stack, currencyUpdate.amount);
            if (!bYourSlots && !WINDOW.g_bTradeOffer) {
              WINDOW.HighlightNewlyAddedItem(stack.element);
            }
          }
          stack.version = version;
        }
        const rgCurrencySlots = elCurrencySlotContainer.children;
        if (cCurrenciesInTrade < rgCurrencySlots.length) {
          for (let iCurrencySlot = 0; iCurrencySlot < rgCurrencySlots.length; iCurrencySlot++) {
            const elSlot = rgCurrencySlots[iCurrencySlot];
            const stack = elSlot.stack;
            if (stack.version < version) {
              elSlot.remove();
              const origCurrency = user.FindCurrency(stack.appid, stack.contextid, stack.id);
              origCurrency.amount = origCurrency.original_amount;
              origCurrency.trade_stack = null;
              if (bYourSlots) {
                WINDOW.UpdateCurrencyDisplay(origCurrency);
              }
            }
          }
        }
        WINDOW.EnsureSufficientTradeSlots(bYourSlots, cMaxSlotId, cCurrenciesInTrade);
        let nNumBadItems = 0;
        let firstBadItem = null;
        let nNumExpiringItems = 0;
        let firstExpiringItem = null;
        let nFullInventoryAppId = false;
        const slotsList = slotContainerEl.children;
        for (let slot = 0; slot < slotsList.length; slot++) {
          const elSlot = slotsList[slot];
          const elCurItem = elSlot.querySelector(".item");
          let elNewItem = null;
          let bRemoveCurItem = elCurItem != null;
          let bItemIsNewToTrade = false;
          let bStackAmountChanged = false;
          if (rgSlotItems[slot]) {
            const {
              appid,
              contextid,
              assetid,
              amount
            } = rgSlotItems[slot];
            if (!bYourSlots) {
              if (!UserYou2.BAllowedToRecieveItems(appid, contextid)) {
                if (!nFullInventoryAppId && UserYou2.BInventoryIsFull(appid, contextid)) {
                  nFullInventoryAppId = appid;
                }
                if (nNumBadItems == 0) {
                  firstBadItem = rgSlotItems[slot];
                }
                nNumBadItems++;
              }
            }
            const elItem = user.findAssetElement(appid, contextid, assetid);
            if (g_dateEscrowEnd != null && elItem.rgItem && typeof elItem.rgItem.item_expiration == "string") {
              const dateExpiration = new Date(elItem.rgItem.item_expiration);
              if (g_dateEscrowEnd >= dateExpiration) {
                if (nNumExpiringItems == 0) {
                  firstExpiringItem = rgSlotItems[slot];
                }
                nNumExpiringItems++;
              }
            }
            if (elCurItem && elCurItem.rgItem && elCurItem.rgItem.appid == appid && elCurItem.rgItem.contextid == contextid && elCurItem.rgItem.id == assetid && !elCurItem.rgItem.unknown) {
              bRemoveCurItem = false;
              if (elCurItem.rgItem.is_stackable) {
                const stack = elCurItem.rgItem;
                bStackAmountChanged = amount != stack.amount;
                WINDOW.UpdateTradeItemStackDisplay(stack.parent_item, stack, amount);
              }
            } else {
              elNewItem = elItem;
              const item = elNewItem.rgItem;
              if (!item.unknown) {
                bItemIsNewToTrade = true;
              }
              if (item.is_stackable) {
                const stack = WINDOW.GetTradeItemStack(user, item);
                bStackAmountChanged = amount != stack.amount;
                WINDOW.UpdateTradeItemStackDisplay(item, stack, amount);
                elNewItem = stack.element;
              }
              if (elNewItem && elNewItem.parentNode) {
                const slotActionMenuButtonEl = elNewItem.parentNode.querySelector(".slot_actionmenu_button");
                if (slotActionMenuButtonEl) {
                  hideElement(slotActionMenuButtonEl);
                }
                if (WINDOW.BIsInTradeSlot(elNewItem)) {
                  WINDOW.CleanupSlot(elNewItem.parentNode.parentNode);
                  bItemIsNewToTrade = false;
                }
                elNewItem.remove();
              }
            }
          }
          if (elCurItem && bRemoveCurItem) {
            if (elCurItem.rgItem && elCurItem.rgItem.is_stackable) {
              const stack = elCurItem.rgItem;
              WINDOW.UpdateTradeItemStackDisplay(stack.parent_item, stack, 0);
              elCurItem.remove();
            } else if (elCurItem.rgItem && elCurItem.rgItem.homeElement) {
              elCurItem.rgItem.homeElement.appendChild(elCurItem.remove());
            } else {
              elCurItem.remove();
            }
            WINDOW.CleanupSlot(elSlot);
          }
          if (elNewItem) {
            WINDOW.PutItemInSlot(elNewItem, elSlot);
            if (bItemIsNewToTrade && !bYourSlots && !WINDOW.g_bTradeOffer) {
              WINDOW.HighlightNewlyAddedItem(elNewItem);
            }
          } else if (bStackAmountChanged && !bYourSlots && !WINDOW.g_bTradeOffer) {
            WINDOW.HighlightNewlyAddedItem(elCurItem);
          }
        }
        if (!bYourSlots && nNumBadItems != g_nItemsFromContextWithNoPermissionToReceive && !UserThem2.BIsLoadingInventoryData()) {
          g_nItemsFromContextWithNoPermissionToReceive = nNumBadItems;
          if (nNumBadItems > 0) {
            let strEvent = "";
            const item = user.findAsset(firstBadItem.appid, firstBadItem.contextid, firstBadItem.assetid);
            if (item) {
              const name = item.name.escapeHTML ? item.name.escapeHTML() : item.name;
              if (nNumBadItems == 1) {
                strEvent = 'You are not allowed to receive the item "%1$s."'.replace("%1$s", name);
              } else {
                strEvent = 'You are not allowed to receive %1$s of the items being offered including "%2$s."'.replace("%1$s", nNumBadItems).replace("%2$s", name);
              }
            } else {
              if (nNumBadItems == 1) {
                strEvent = "You are not allowed to receive one of the items being offered.";
              } else {
                strEvent = "You are not allowed to receive %1$s of the items being offered.".replace("%1$s", nNumBadItems);
              }
            }
            if (nFullInventoryAppId) {
              const name = rgAppData.name.escapeHTML ? rgAppData.name.escapeHTML() : rgAppData.name;
              const rgAppData = g_rgAppContextData[nFullInventoryAppId];
              const strEventAppend = "Your inventory for %1$s is full.".replace("%1$s", name);
              strEvent = strEvent + " " + strEventAppend;
            }
            const elEvent = new WINDOW.Element("div", { "class": "logevent" });
            elEvent.update(strEvent);
            $2("log").appendChild(elEvent);
          }
        }
        if (nNumExpiringItems != WINDOW.g_rgnItemsExpiringBeforeEscrow[bYourSlots ? 0 : 1]) {
          WINDOW.g_rgnItemsExpiringBeforeEscrow[bYourSlots ? 0 : 1] = nNumExpiringItems;
          if (nNumExpiringItems > 0) {
            let strEvent = "";
            const item = user.findAsset(firstExpiringItem.appid, firstExpiringItem.contextid, firstExpiringItem.assetid);
            if (item) {
              const name = item.name.escapeHTML ? item.name.escapeHTML() : item.name;
              if (nNumExpiringItems == 1) {
                strEvent = 'The item "%1$s" cannot be included in this trade because it will expire before the trade hold period is over.'.replace("%1$s", name);
              } else {
                strEvent = 'Some items, including "%1$s," cannot be included in this trade because they will expire before the trade hold period is over.'.replace("%1$s", name);
              }
            } else {
              if (nNumExpiringItems == 1) {
                strEvent = "One item cannot be included in this trade because it will expire before the trade hold period is over.";
              } else {
                strEvent = "Some items cannot be included in this trade because they will expire before the trade hold period is over.";
              }
            }
            const elEvent = new WINDOW.Element("div", { "class": "logevent" });
            elEvent.update(strEvent);
            $2("log").appendChild(elEvent);
          }
        }
      };
      WINDOW.PutItemInSlot = function(elItem, elSlot) {
        const item = elItem.rgItem;
        if (elItem.parentNode && elItem.parentNode.nodeType != Node.DOCUMENT_FRAGMENT_NODE) {
          hideElement(elItem.parentNode.querySelector(".slot_actionmenu_button"));
          elItem.remove();
        }
        elSlot.querySelector(".slot_inner").appendChild(elItem);
        if (item && item.appid && WINDOW.g_rgAppContextData[item.appid]) {
          const rgAppData = WINDOW.g_rgAppContextData[item.appid];
          const slotAppLogo = elSlot.querySelector(".slot_applogo");
          slotAppLogo.querySelector("img").src = rgAppData.icon;
          showElement(slotAppLogo);
          if (typeof WINDOW.g_rgPlayedApps != "undefined" && WINDOW.g_rgPlayedApps !== false && !WINDOW.g_rgPlayedApps[item.appid]) {
            const strWarning = "You've never played the game this item is from.";
            if (!item.fraudwarnings) {
              item.fraudwarnings = [strWarning];
            } else {
              if (item.fraudwarnings.indexOf(strWarning) == -1) {
                item.fraudwarnings.push(strWarning);
              }
            }
          }
          if (item.id && item.fraudwarnings) {
            showElement(elSlot.querySelector(".slot_app_fraudwarning"));
          } else {
            hideElement(elSlot.querySelector(".slot_app_fraudwarning"));
          }
        } else {
          hideElement(elSlot.querySelector(".slot_applogo"));
          hideElement(elSlot.querySelector(".slot_app_fraudwarning"));
        }
        const elActionMenuButton = elSlot.querySelector(".slot_actionmenu_button");
        showElement(elActionMenuButton);
        elActionMenuButton.addEventListener("click", (_e) => {
          HandleTradeActionMenu(elActionMenuButton, item, item.is_their_item ? UserThem2 : UserYou2);
        });
        elSlot.classList.add("has_item");
        elSlot.hasItem = true;
      };
      WINDOW.EnsureSufficientTradeSlots = function(bYourSlots, cSlotsInUse, cCurrencySlotsInUse) {
        function createTradeSlotElement(bIsYourSlot, iSlot) {
          const id = bIsYourSlot ? "your_slot_" + iSlot : "their_slot_" + iSlot;
          const elSlot = WINDOW.CreateSlotElement(id);
          elSlot.iSlot = iSlot;
          return elSlot;
        }
        const getDesiredSlots = () => {
          const useResponsiveLayout = WINDOW.Economy_UseResponsiveLayout();
          const cTotalSlotsInUse = cSlotsInUse + cCurrencySlotsInUse;
          if (useResponsiveLayout) {
            return cTotalSlotsInUse + 1;
          }
          return Math.max(Math.floor((cTotalSlotsInUse + 5) / 4) * 4, 8);
        };
        const $slots = bYourSlots ? page.$yourSlots : page.$theirSlots;
        const elSlotContainer = $slots[0];
        const cDesiredSlots = getDesiredSlots();
        const cDesiredItemSlots = cDesiredSlots - cCurrencySlotsInUse;
        const cCurrentItemSlots = elSlotContainer.childElementCount;
        const cCurrentSlots = cCurrentItemSlots + cCurrencySlotsInUse;
        const bElementsChanged = cDesiredSlots !== cCurrentSlots;
        const rgElementsToRemove = [];
        if (cDesiredSlots > cCurrentSlots) {
          const fragment = document.createDocumentFragment();
          for (let i = cCurrentItemSlots; i < cDesiredItemSlots; i++) {
            fragment.appendChild(createTradeSlotElement(bYourSlots, i));
          }
          elSlotContainer.appendChild(fragment);
        } else if (cDesiredSlots < cCurrentSlots) {
          const prefix = bYourSlots ? "your_slot_" : "their_slot_";
          const $parent = $slots.parent();
          for (let i = cDesiredItemSlots; i < cCurrentItemSlots; i++) {
            const element = $slots.find("#" + prefix + i)[0];
            element.id = "";
            $parent.append(element.remove());
            rgElementsToRemove.push(element);
          }
        }
        if (bElementsChanged && rgElementsToRemove.length > 0) {
          rgElementsToRemove.invoke("remove");
        }
      };
    }
  }

  // scripts/steam-trade-offer-enhancer/src/stoe/js/steamcommunity.com.profiles.tradeoffers.js
  var steamcommunity_com_profiles_tradeoffers_exports = {};
  __export(steamcommunity_com_profiles_tradeoffers_exports, {
    includes: () => includes2,
    main: () => main2
  });
  var includes2 = [/^https?:\/\/steamcommunity\.com\/(?:id|profiles)\/.*\/tradeoffers/];
  function main2({ WINDOW, addAttributesToHoverItems }) {
    const dom = {
      offers: document.getElementsByClassName("tradeoffer")
    };
    Array.from(dom.offers).forEach((offerEl) => {
      const reportButtonEl = offerEl.getElementsByClassName("btn_report")[0];
      if (reportButtonEl != null) {
        const pattern = /ReportTradeScam\( ?\'(\d{17})\', ?"(.*)"\ ?\)/;
        const match = (reportButtonEl.getAttribute("onclick") || "").match(pattern);
        if (match) {
          const [, steamid, personaname] = match;
          const html = (function getButtons() {
            const getButton = (button) => {
              const makeReplacements = (string) => {
                return string.replace("%personaname%", personaname).replace("%steamid%", steamid);
              };
              const href = makeReplacements(button.url);
              const title = makeReplacements(button.title);
              const classes = [
                button.className,
                "btn_grey_grey",
                "btn_small",
                "btn_user_link"
              ];
              return `<a href="${href}" title="${title}" class="${classes.join(" ")}">&nbsp;</a>`;
            };
            const buttons = [
              {
                title: "View %personaname%'s backpack",
                // %steamid% is replaced with user's steamid
                url: "https://backpack.tf/profiles/%steamid%",
                // each button has a class name for which image to use
                className: "backpack_btn"
              },
              {
                title: "View %personaname%'s Rep.tf page",
                url: "https://rep.tf/%steamid%",
                className: "rep_btn"
              }
            ].map(getButton);
            const html2 = buttons.reverse().join("");
            return html2;
          })();
          reportButtonEl.insertAdjacentHTML("beforebegin", html);
        }
        reportButtonEl.remove();
      }
      const itemsList = offerEl.getElementsByClassName("tradeoffer_item_list");
      Array.from(itemsList).forEach((itemsEl) => {
        const itemsArr = Array.from(itemsEl.getElementsByClassName("trade_item"));
        const getClassInfo = (itemEl) => {
          return itemEl.getAttribute("data-economy-item");
        };
        const hasMultipleSameItems = Boolean((function() {
          let infos = [];
          return itemsArr.some((itemEl) => {
            let classinfo = getClassInfo(itemEl);
            if (infos.indexOf(classinfo) !== -1) {
              return true;
            } else {
              infos.push(classinfo);
              return false;
            }
          });
        })());
        const shouldModifyDOM = Boolean(
          itemsArr.length > 0 && hasMultipleSameItems
        );
        if (!shouldModifyDOM) {
          return;
        }
        const fragment = document.createDocumentFragment();
        const clearEl = document.createElement("div");
        const items = (function() {
          const getSort = (key, item) => {
            let index, value;
            if (key === "count") {
              index = -item.count;
            } else {
              value = item.props[key];
              index = sorts[key].indexOf(value);
              if (index === -1) {
                sorts[key].push(value);
                index = sorts[key].indexOf(value);
              }
            }
            return index;
          };
          const sorts = {
            app: [
              // team fortress 2
              "440",
              // csgo
              "730"
            ],
            color: [
              // unusual
              "rgb(134, 80, 172)",
              // collectors
              "rgb(170, 0, 0)",
              // strange
              "rgb(207, 106, 50)",
              // haunted
              "rgb(56, 243, 171)",
              // genuine
              "rgb(77, 116, 85)",
              // vintage
              "rgb(71, 98, 145)",
              // decorated
              "rgb(250, 250, 250)",
              // unique
              "rgb(125, 109, 0)"
            ]
          };
          const items2 = (function() {
            const getItem = (classinfo, itemEl) => {
              return {
                classinfo,
                app: classinfo.replace("classinfo/", "").split("/")[0],
                color: itemEl.style.borderColor
              };
            };
            const items3 = itemsArr.reduce((result, itemEl) => {
              const classinfo = getClassInfo(itemEl);
              if (result[classinfo]) {
                result[classinfo].count += 1;
              } else {
                result[classinfo] = {
                  el: itemEl,
                  count: 1,
                  props: getItem(classinfo, itemEl)
                };
              }
              return result;
            }, {});
            return Object.values(items3);
          })();
          const sorted = items2.sort((a, b) => {
            let index = 0;
            [
              "app",
              "color",
              "count"
            ].find((key) => {
              const [sortA, sortB] = [a, b].map((value) => {
                return getSort(key, value);
              });
              if (sortA > sortB) {
                index = 1;
                return true;
              } else if (sortA < sortB) {
                index = -1;
                return true;
              }
            });
            return index;
          });
          return sorted;
        })();
        items.forEach(({ el, count }) => {
          if (count > 1) {
            const badgeEl = document.createElement("span");
            badgeEl.classList.add("summary_badge");
            badgeEl.textContent = count;
            el.appendChild(badgeEl);
          }
          fragment.appendChild(el);
        });
        clearEl.style.clear = "both";
        fragment.appendChild(clearEl);
        itemsEl.innerHTML = "";
        itemsEl.appendChild(fragment);
      });
    });
    {
      const itemsList = document.getElementsByClassName("trade_item");
      addAttributesToHoverItems(itemsList);
    }
    {
      const { ShowConfirmDialog, ActOnTradeOffer } = WINDOW;
      const getActiveTradeOfferIDs = () => {
        const getTradeOfferIDs = (tradeOffersList2) => {
          const getTradeOfferID = (el) => el.id.replace("tradeofferid_", "");
          return tradeOffersList2.map(getTradeOfferID);
        };
        const isActive = (el) => !el.querySelector(".inactive");
        const tradeOffersList = Array.from(document.getElementsByClassName("tradeoffer"));
        const activeTradeOffersList = tradeOffersList.filter(isActive);
        return getTradeOfferIDs(activeTradeOffersList);
      };
      const declineOffers = (tradeOfferIDs) => {
        const declineOffer = (tradeOfferID) => {
          ActOnTradeOffer(tradeOfferID, "decline", "Trade Declined", "Decline Trade");
        };
        tradeOfferIDs.forEach(declineOffer);
      };
      const newTradeOfferBtnEl = document.querySelector(".new_trade_offer_btn");
      const canAct = Boolean(
        // this should probably always be there...
        // but maybe not always
        newTradeOfferBtnEl && // page must have active trade offers
        getActiveTradeOfferIDs().length > 0
      );
      if (!canAct) {
        return;
      }
      const declineAllButtonEl = (function() {
        const el = document.createElement("div");
        const textEl = document.createElement("span");
        el.appendChild(textEl);
        el.classList.add("btn_darkred_white_innerfade", "btn_medium", "decline_active_button");
        textEl.textContent = "Decline All Active...";
        return el;
      })();
      newTradeOfferBtnEl.parentNode.insertBefore(declineAllButtonEl, newTradeOfferBtnEl.nextSibling);
      declineAllButtonEl.addEventListener("click", () => {
        ShowConfirmDialog(
          "Decline Active",
          "Are you sure you want to decline all active trade offers?",
          "Decline Trade Offers",
          null
        ).done((str) => {
          const responseIsYes = str === "OK";
          if (responseIsYes) {
            const tradeOfferIDs = getActiveTradeOfferIDs();
            declineOffers(tradeOfferIDs);
            declineAllButtonEl.remove();
          }
        });
      });
    }
  }

  // scripts/steam-trade-offer-enhancer/src/stoe/js/steamcommunity.com.profiles.inventory.js
  var steamcommunity_com_profiles_inventory_exports = {};
  __export(steamcommunity_com_profiles_inventory_exports, {
    includes: () => includes3,
    main: () => main3
  });
  var includes3 = [/^https?:\/\/steamcommunity\.com\/(?:id|profiles)\/[^\/]+\/inventory(?:#.*)?(?:\/)?$/];
  function main3({ WINDOW, shared }) {
    const dom = {
      inventory: document.getElementById("inventories"),
      get: {
        tf2Inventory: () => {
          const userSteamId = WINDOW.UserYou.strSteamId;
          const app440InventoryId = `inventory_${userSteamId}_440_2`;
          return document.getElementById(app440InventoryId);
        },
        items: () => {
          const inventory = dom.get.tf2Inventory();
          if (!inventory) {
            return [];
          }
          return Array.from(inventory.querySelectorAll(".item:not(.pendingItem)"));
        }
      }
    };
    function onTF2InventoryChange() {
      function getAsset(assets2, itemEl) {
        const [, , assetid] = itemEl.id.split("_");
        return assets2[assetid];
      }
      const inventory = WINDOW.g_rgAppContextData && WINDOW.g_rgAppContextData[440] && WINDOW.g_rgAppContextData[440].rgContexts && WINDOW.g_rgAppContextData[440].rgContexts[2] && WINDOW.g_rgAppContextData[440].rgContexts[2].inventory;
      if (!inventory) {
        return;
      }
      const {
        addAttributes
      } = shared.offers.identifiers;
      const assets = inventory.m_rgAssets;
      const itemsList = dom.get.items();
      itemsList.forEach((itemEl) => {
        const asset = getAsset(assets, itemEl);
        const item = asset.description;
        addAttributes(item, itemEl);
      });
    }
    function onTF2Inventory(tf2Inventory2) {
      const observer = new MutationObserver(onTF2InventoryChange);
      observer.observe(tf2Inventory2, {
        childList: true
      });
      onTF2InventoryChange();
    }
    {
      const inventoryEl = dom.inventory;
      const observer = new MutationObserver(() => {
        const tf2Inventory2 = dom.get.tf2Inventory();
        const tf2InventoryVisible = Boolean(
          tf2Inventory2 && tf2Inventory2.style.display !== "none"
        );
        const itemsList = dom.get.items();
        if (tf2InventoryVisible && itemsList.length > 0) {
          observer.disconnect();
          onTF2Inventory(tf2Inventory2);
        }
      });
      observer.observe(inventoryEl, {
        childList: true,
        subtree: true
      });
    }
  }

  // scripts/steam-trade-offer-enhancer/src/stoe/js/steamcommunity.com.profiles.js
  var steamcommunity_com_profiles_exports = {};
  __export(steamcommunity_com_profiles_exports, {
    includes: () => includes4,
    main: () => main4
  });
  var includes4 = [/^https?:\/\/steamcommunity\.com\/(?:id|profiles)\/[^\/]+(\/$|\?|$)/];
  function main4({ addAttributesToHoverItems }) {
    const itemsList = document.getElementsByClassName("item_showcase_item");
    addAttributesToHoverItems(itemsList);
  }

  // scripts/steam-trade-offer-enhancer/src/stoe/js/backpack.tf.profiles.inventory.js
  var backpack_tf_profiles_inventory_exports = {};
  __export(backpack_tf_profiles_inventory_exports, {
    includes: () => includes5,
    main: () => main5
  });
  var includes5 = [/^https?:\/\/(.*\.)?backpack\.tf(:\d+)?\/(?:id|profiles)\/.*/];
  function main5({ $, Utils, getStored, setStored }) {
    const urlParams = Utils.getURLParams();
    const stored = {
      key_price: "getInventory.key_price"
    };
    const page = {
      $document: $(document),
      $backpack: $("#backpack"),
      $refined: $(".refined-value"),
      $inventorySortMenu: $("#inventory-sort-menu ul.dropdown-menu"),
      get: {
        $selected: () => page.$backpack.find("li.item:visible:not(.unselected)"),
        $listedItems: () => page.$backpack.find("li.item:visible:not(.unselected)[data-listing_price]"),
        $firstSelectPage: () => page.$backpack.find("span.select-page:first"),
        $backpackPage: () => page.$backpack.find("div.backpack-page"),
        $itemPricedInKeys: () => page.$backpack.find('li.item[data-p_bptf*="keys"]:first'),
        $crateKey: () => page.$backpack.find('.item[data-name="Mann Co. Supply Crate Key"]:first'),
        $inventoryCmpFrom: () => $("#inventory-cmp-from"),
        $inventoryCmpTo: () => $("#inventory-cmp-to")
      }
    };
    let keyValue = getStored(stored.key_price);
    function onBackpackLoad() {
      function getKeyValue() {
        function parseItem(itemEl) {
          function parseString(string) {
            const match = string.match(/^([\d\.]*)[\-\u2013]?([\d\.]*)? (\w*)/);
            const currencyNames = {
              "metal": "metal",
              "ref": "metal",
              "keys": "keys",
              "key": "keys"
            };
            if (match) {
              details.value = parseFloat(match[1]);
              details.average = details.value;
              details.currency = currencyNames[match[3]];
              if (match[2]) {
                details.value_high = parseFloat(match[2]);
                details.average = (details.value + details.value_high) / 2;
              }
            }
          }
          function getRefinedValue(allStr) {
            const match = allStr.replace(/\,/g, "").match(/(\d+\.?\d*) ref/);
            const value = match && parseFloat(match[1]);
            const rawValue = details.raw;
            const canUseRawValue = Boolean(
              value && rawValue && value.toFixed(2) === rawValue.toFixed(2)
            );
            if (canUseRawValue) {
              return rawValue;
            } else {
              return value || rawValue;
            }
          }
          const data = itemEl.dataset;
          const details = {};
          if (data.price) {
            details.raw = parseFloat(data.price);
          }
          if (data.p_bptf) {
            parseString(data.p_bptf);
          }
          details.refined = getRefinedValue(data.p_bptf_all || "");
          return details;
        }
        const item = page.get.$itemPricedInKeys()[0];
        const price = item && parseItem(item);
        const useItemPricedInKeys = Boolean(
          price && price.currency === "keys" && price.average && price.refined
        );
        if (useItemPricedInKeys) {
          return price.refined / price.average;
        } else {
          const key = page.get.$crateKey()[0];
          const price2 = key && parseItem(key);
          return price2 && price2.refined;
        }
      }
      function filterItems($filtered) {
        if ($filtered.length === 0) {
          return;
        }
        const $backpack = page.$backpack;
        const $items = $backpack.find("li.item:not(.spacer)");
        const $unfiltered = $items.not($filtered);
        const $spacers = $backpack.find("li.spacer");
        const $tempPage = $('<div class="temp-page" style="display:none;"/>');
        sortBy("price");
        $backpack.append($tempPage);
        $spacers.appendTo($tempPage);
        $unfiltered.appendTo($tempPage);
        page.get.$backpackPage().each((i, el) => {
          const $page = $(el);
          const $items2 = $page.find(".item-list .item");
          if ($items2.length === 0) {
            $page.hide();
          }
        });
        page.get.$firstSelectPage().trigger("click");
        page.get.$firstSelectPage().trigger("click");
      }
      function selectItemsById(ids) {
        const $backpack = page.$backpack;
        const $items = $backpack.find("li.item:not(.spacer)");
        const selectors = ids.map((id) => `[data-id="${id}"]`);
        const $filtered = $items.filter(selectors.join(","));
        filterItems($filtered);
      }
      function sortBy(key) {
        page.$inventorySortMenu.find(`li[data-value="${key}"]`).trigger("click");
      }
      function compare(up) {
        const $from = page.get.$inventoryCmpFrom();
        const $to = page.get.$inventoryCmpTo();
        const isAvailable = $from.length > 0 && !$from.hasClass("disabled");
        if (!isAvailable) {
          return;
        }
        const from = parseInt($from.val());
        const to = parseInt($to.val());
        const options = $from.find("option").map((i, el) => {
          return parseInt(el.value);
        }).get();
        const filtered = options.filter((option) => {
          if (option === to || option === from) {
            return false;
          } else if (up) {
            return option > to;
          }
          return option < to;
        });
        if (filtered.length === 0) {
          return;
        }
        const value = up ? Math.min(...filtered) : Math.max(...filtered);
        const abs = [from, to].map((a) => Math.abs(a - value));
        const farthest = Math.min(...abs) === Math.abs(from - value) ? from : to;
        if (farthest === from) {
          $to.val(value).trigger("change");
        } else if (farthest === to) {
          $from.val(value).trigger("change");
        }
      }
      function getIDs() {
        return page.get.$selected().map((i, el) => {
          return el.dataset.id;
        }).get();
      }
      function copyIDs() {
        Utils.copyToClipboard(getIDs().join(","));
      }
      function keyPressed(e) {
        Utils.execHotKey(e, {
          // P
          112: copyIDs,
          // 1
          49: () => sortBy("bpslot"),
          // 2
          50: () => sortBy("price"),
          // 3
          51: () => sortBy("market"),
          // W
          119: () => compare(true),
          // S
          115: () => compare(false)
        });
      }
      observer.disconnect();
      const select = Utils.getIDsFromString(urlParams.select);
      const bpKeyValue = getKeyValue();
      if (bpKeyValue) {
        keyValue = bpKeyValue;
        setStored(stored.key_price, keyValue);
      }
      if (select !== null) {
        selectItemsById(select);
      }
      page.$document.on("keypress", (e) => {
        keyPressed(e);
      });
    }
    {
      let refinedToKeys = function(value) {
        return Math.round(value / keyValue * 10) / 10;
      }, refinedValueChanged = function() {
        if (!keyValue) return;
        const text = $refined.text().replace(/,/g, "").trim();
        const refined = parseFloat(text);
        const keysValue = refinedToKeys(refined);
        observer2.disconnect();
        $refined.text(keysValue);
        observeRefChanges();
      }, observeRefChanges = function() {
        observer2.observe(refinedEl, {
          childList: true,
          subtree: true,
          attributes: false,
          characterData: false
        });
      }, updatedListedPrice = function() {
        if (!keyValue) return;
        function getKeysListedValue() {
          const getRefinedValue = (currencies) => {
            const keys = currencies.keys || 0;
            const metal = currencies.metal || 0;
            return keys * keyValue + metal;
          };
          const $listedItems = page.get.$listedItems();
          const prices = $listedItems.map((i, el) => {
            const listingPrice = el.dataset.listing_price;
            const currencies = Utils.stringToCurrencies(listingPrice);
            const refined2 = currencies && getRefinedValue(currencies) || 0;
            return refined2;
          }).get();
          const sum = (a, b) => a + b;
          const refined = prices.reduce(sum, 0);
          return refinedToKeys(refined);
        }
        const listedKeysValue = getKeysListedValue();
        const listedValueStr = `${listedKeysValue} keys listed value`;
        $refined.attr({
          "title": listedValueStr,
          "data-original-title": listedValueStr
        });
        $refined.attr("title", "");
      };
      const observer2 = new MutationObserver(refinedValueChanged);
      const $refined = page.$refined;
      const refinedEl = $refined[0];
      page.$refined.closest("li").find("small").text("keys");
      refinedValueChanged();
      $refined.on("mouseover", updatedListedPrice);
    }
    const observer = new MutationObserver((mutations) => {
      const hasItemList = mutations.some((mutation) => {
        return Boolean(
          mutation.addedNodes && mutation.target.className === "item-list"
        );
      });
      if (hasItemList) {
        onBackpackLoad();
      }
    });
    const backpackEl = document.getElementById("backpack");
    const settings = {
      childList: true,
      subtree: true,
      attributes: false,
      characterData: false
    };
    observer.observe(backpackEl, settings);
  }

  // scripts/steam-trade-offer-enhancer/src/stoe/js/backpack.tf.classifieds.js
  var backpack_tf_classifieds_exports = {};
  __export(backpack_tf_classifieds_exports, {
    includes: () => includes6,
    main: () => main6
  });
  var includes6 = [/^https?:\/\/(.*\.)?backpack\.tf(:\\d+)?\/(stats|classifieds).*/];
  function main6({ Utils }) {
    const dom = {
      listingsElList: document.getElementsByClassName("listing")
    };
    Array.from(dom.listingsElList).forEach((listingEl) => {
      const itemEl = listingEl.getElementsByClassName("item")[0];
      const offerButtonEl = listingEl.getElementsByClassName("listing-buttons")[0].lastElementChild;
      const href = offerButtonEl.getAttribute("href");
      const {
        listing_intent,
        listing_price
      } = itemEl.dataset;
      const currencies = Utils.stringToCurrencies(listing_price);
      if (currencies === null) {
        return;
      }
      const query = (function getQuery() {
        const params = {
          listing_intent: listing_intent === "buy" ? 0 : 1
        };
        for (let k in currencies) {
          params["listing_currencies_" + k] = currencies[k];
        }
        return Object.entries(params).map(([k, v]) => {
          return k + "=" + v;
        });
      })();
      const url = [
        href,
        ...query
      ].join("&");
      offerButtonEl.setAttribute("href", url);
    });
  }

  // scripts/steam-trade-offer-enhancer/src/stoe/css/steamcommunity.com.tradeoffer.css
  var steamcommunity_com_tradeoffer_default = '#tradeoffer_items_summary {\n    font-size: 12px;\n    color: #FFFFFF;\n}\n\n#add_btns .btn_small > span {\n    padding: 0 12px;\n}\n\n.btn_green {\n    background-color: #709D3C;\n}\n\n.btn_silver {\n    background-color: #676767;\n}\n\n.btn_blue {\n    background-color: #2E4766;\n}\n\n.btn_small {\n    user-select: none;\n}\n\n.summary_item {\n    display: inline-block;\n    position: relative;\n    width: 48px;\n    height: 48px;\n    padding: 3px;\n    margin: 0 2px 2px 0;\n    border: 1px solid;\n    background-color: #3C352E;\n    background-position: center;\n    background-size: 48px 48px, 100% 100%;\n    background-repeat: no-repeat;\n}\n\n.summary_badge {\n    padding: 1px 3px;\n    border-radius: 4px;\n    background-color: #209DE6;\n    font-size: 12px;\n}\n\n.items_summary {\n    margin-top: 8px\n}\n\n.summary_header {\n    margin-bottom: 4px;\n}\n\n.filter_full {\n    width: 200px;\n}\n\n.filter_number {\n    width: 110px;\n}\n\n.control_fields {\n    margin-top: 8px\n}\n\n.warning {\n    color: #FF4422;\n}\n\n.trade_area .item.unusual.hover {\n    background-position: center;\n    background-color: #474747 !important;\n}\n\n.unusual {\n    background-position: center !important;\n    background-size: 100% 100%;\n    background-repeat: no-repeat;\n}\n\n.uncraft {\n    border-style: dashed !important;\n}\n\n.strange:before {\n    content: " ";\n    position: absolute;\n    z-index: 1;\n    top: 2px;\n    left: 2px;\n    right: 2px;\n    bottom: 2px;\n    border: 2px solid rgba(207, 106, 50, 0.5);\n    /* box-shadow: inset 0px 0px 12px 0px #CF6A32; */\n}\n\n.icons img.spell {\n    width: 14px;\n    height: 20px;\n}\n\n.icons img.parts {\n    width: 14px;\n    height: 20px;\n}\n            \n.icons img.ks {\n    width: 14px;\n    height: 15px;\n    padding-top: 5px;\n}\n\n.lowcraft {\n    user-select: none;\n    right: 4%;\n    bottom: 4%;\n    text-align: end;\n    width: 50%;\n    font-size: 16px;\n    z-index: 1;\n    line-height: 1;\n    position: absolute;\n    pointer-events: none;\n}\n\n.icons > * {\n    margin-right: 4%;\n}\n\n.icons {\n    position: absolute;\n    pointer-events: none;\n    bottom: 4%;\n    left: 4%;\n    width: 92%;\n    height: 20px;\n}';

  // scripts/steam-trade-offer-enhancer/src/stoe/css/steamcommunity.com.profiles.tradeoffers.css
  var steamcommunity_com_profiles_tradeoffers_default = '.btn_user_link {\n    background-position: 14px 0px;\n    background-repeat: no-repeat !important;\n    width: 0;\n    margin-top: -8px;\n    margin-left: 6px;\n    padding-left: 44px;\n    line-height: 30px;\n    float: right;\n}\n\n.btn_user_link:hover {\n    background-position: 14px -30px !important;\n    background-color: #808285;\n}\n\n.rep_btn {\n    background-image: url(https://i.imgur.com/OD9rRAB.png) !important;\n}\n\n.backpack_btn {\n    background-image: url(https://i.imgur.com/8LvnfuX.png) !important;\n}\n\n.tradeoffer_items_summary {\n    position: relative;\n    background-color: #1D1D1D;\n    border: 1px solid #3D3D3E;\n    border-radius: 5px;\n    padding: 17px;\n    margin-top: 8px;\n    width: 100%;\n    font-size: 12px;\n    color: #FFFFFF;\n    display: flex;\n    box-sizing: border-box;\n}\n\n.items_summary {\n    width: 50%;\n    margin-right: 2.1%;\n    display: inline-block;\n}\n\n.items_summary:last-child {\n    margin-right: 0;\n}\n\n.summary_header {\n    margin-bottom: 12px;\n}\n\n.summary_item {\n    display: inline-block;\n    width: 44px;\n    height: 44px;\n    padding: 3px;\n    margin: 0 2px 2px 0;\n    border: 1px solid;\n    background-color: #3C352E;\n    background-position: center;\n    background-size: 44px 44px;\n    background-repeat: no-repeat;\n}\n\n.summary_badge {\n    position: absolute;\n    top: 4px;\n    left: 4px;\n    padding: 1px 3px;\n    color: #FFFFFF;\n    border-radius: 4px;\n    background-color: #209DE6;\n    font-size: 14px;\n    cursor: default;\n    font-weight: bold;\n}\n\n.unusual {\n    background-position: center !important;\n    background-size: 100% 100%;\n    background-repeat: no-repeat;\n}\n\n.uncraft {\n    border-style: dashed !important;\n}\n\n.strange:before {\n    content: " ";\n    position: absolute;\n    z-index: -1;\n    top: 2px;\n    left: 2px;\n    right: 2px;\n    bottom: 2px;\n    border: 2px solid rgba(207, 106, 50, 0.5);\n    /* box-shadow: inset 0px 0px 12px 0px #CF6A32; */\n}\n\n.icons img.spell {\n    width: 14px;\n    height: 20px;\n}\n\n.icons img.parts {\n    width: 14px;\n    height: 20px;\n}\n            \n.icons img.ks {\n    width: 14px;\n    height: 15px;\n    padding-top: 5px;\n}\n\n.lowcraft {\n    user-select: none;\n    right: 4%;\n    bottom: 4%;\n    text-align: end;\n    width: 50%;\n    font-size: 16px;\n    z-index: 1;\n    line-height: 1;\n    position: absolute;\n    pointer-events: none;\n}\n\n.icons > * {\n    margin-right: 4%;\n}\n\n.icons {\n    position: absolute;\n    pointer-events: none;\n    bottom: 4%;\n    left: 4%;\n    width: 92%;\n    height: 20px;\n}\n\n.decline_active_button {\n    display: block;\n    margin-top: 0.6em;\n    text-align: center;\n}';

  // scripts/steam-trade-offer-enhancer/src/stoe/css/steamcommunity.com.profiles.inventory.css
  var steamcommunity_com_profiles_inventory_default = '.unusual {\n    background-position: center !important;\n    background-size: 100% 100%;\n    background-repeat: no-repeat;\n}\n\n.uncraft {\n    border-style: dashed !important;\n}\n\n.strange:before {\n    content: " ";\n    position: absolute;\n    z-index: 1;\n    top: 2px;\n    left: 2px;\n    right: 2px;\n    bottom: 2px;\n    border: 2px solid rgba(207, 106, 50, 0.5);\n    /* box-shadow: inset 0px 0px 12px 0px #CF6A32; */\n}\n\n.icons img.spell {\n    width: 14px;\n    height: 20px;\n}\n\n.icons img.parts {\n    width: 14px;\n    height: 20px;\n}\n            \n.icons img.ks {\n    width: 14px;\n    height: 15px;\n    padding-top: 5px;\n}\n\n.lowcraft {\n    user-select: none;\n    right: 4%;\n    bottom: 4%;\n    text-align: end;\n    width: 50%;\n    font-size: 16px;\n    z-index: 1;\n    line-height: 1;\n    position: absolute;\n    pointer-events: none;\n}\n\n.icons > * {\n    margin-right: 4%;\n}\n\n.icons {\n    position: absolute;\n    pointer-events: none;\n    bottom: 4%;\n    left: 4%;\n    width: 92%;\n    height: 20px;\n}';

  // scripts/steam-trade-offer-enhancer/src/stoe/css/steamcommunity.com.profiles.css
  var steamcommunity_com_profiles_default = '.unusual {\n    background-position: center !important;\n    background-size: 100% 100%;\n    background-repeat: no-repeat;\n}\n\n.uncraft {\n    border-style: dashed !important;\n}\n\n.strange:before {\n    content: " ";\n    position: absolute;\n    pointer-events: none;\n    z-index: 1;\n    top: 2px;\n    left: 2px;\n    right: 2px;\n    bottom: 2px;\n    border: 2px solid rgba(207, 106, 50, 0.5);\n    /* box-shadow: inset 0px 0px 12px 0px #CF6A32; */\n}\n\n.icons img.spell {\n    width: 14px;\n    height: 20px;\n}\n\n.icons img.parts {\n    width: 14px;\n    height: 20px;\n}\n            \n.icons img.ks {\n    width: 14px;\n    height: 15px;\n    padding-top: 5px;\n}\n\n.lowcraft {\n    user-select: none;\n    right: 4%;\n    bottom: 4%;\n    text-align: end;\n    width: 50%;\n    font-size: 16px;\n    z-index: 1;\n    line-height: 1;\n    position: absolute;\n    pointer-events: none;\n}\n\n.icons > * {\n    margin-right: 4%;\n}\n\n.icons {\n    position: absolute;\n    pointer-events: none;\n    bottom: 4%;\n    left: 4%;\n    width: 92%;\n    height: 20px;\n}\n\n.item_showcase_item {\n    line-height: inherit !important;\n}';

  // shared/dom-utils.js
  function awaitDocumentReady() {
    return new Promise((res) => {
      if (document.readyState !== "loading") res();
      else document.addEventListener("DOMContentLoaded", res, { once: true });
    });
  }
  function waitFor(seconds) {
    return new Promise((res) => setTimeout(res, seconds * 1e3));
  }

  // scripts/steam-trade-offer-enhancer/src/currency-balance.js
  var CURRENCIES = {
    "Mann Co. Supply Crate Key": "keys",
    "Refined Metal": "ref",
    "Reclaimed Metal": "rec",
    "Scrap Metal": "scrap"
  };
  var PANEL_ID = "oco-currency-balance";
  var REFRESH_SECONDS = 1;
  function countCurrency(items) {
    const counts = { keys: 0, ref: 0, rec: 0, scrap: 0 };
    for (const item of items) {
      const kind = CURRENCIES[item?.market_hash_name];
      if (kind) counts[kind]++;
    }
    return counts;
  }
  var COLUMNS = [
    { kind: "keys", icon: "🔑", label: "Keys" },
    { kind: "ref", icon: "🥇", label: "Ref" },
    { kind: "rec", icon: "🥈", label: "Rec" },
    { kind: "scrap", icon: "🥉", label: "Scrap" }
  ];
  function offerItems(tradeStatus, side, rgInventory) {
    const assets = tradeStatus?.[side]?.assets ?? [];
    return assets.filter((asset) => String(asset.appid) === "440" && String(asset.contextid) === "2").map((asset) => rgInventory?.[asset.assetid]).filter(Boolean);
  }
  function pageGlobal(read) {
    try {
      return read();
    } catch {
      return void 0;
    }
  }
  function tf2Inventory(user) {
    return user?.rgContexts?.["440"]?.["2"]?.inventory?.rgInventory;
  }
  function balanceRows(you, them, tradeStatus) {
    const rows = [];
    for (const [label, rgInventory, side] of [["You", you, "me"], ["Them", them, "them"]]) {
      if (!rgInventory) {
        rows.push({ label, loading: true });
        continue;
      }
      rows.push({ label, counts: countCurrency(Object.values(rgInventory)) });
      const inOffer = countCurrency(offerItems(tradeStatus, side, rgInventory));
      if (Object.values(inOffer).some((n) => n > 0)) rows.push({ label: "in offer", counts: inOffer, sub: true });
    }
    return rows;
  }
  function cell(tag, text, style = {}) {
    const el = document.createElement(tag);
    el.textContent = text;
    Object.assign(el.style, { padding: "3px 6px", textAlign: "center" }, style);
    return el;
  }
  function renderTable(rows) {
    const table = document.createElement("table");
    Object.assign(table.style, { width: "100%", borderCollapse: "collapse", tableLayout: "fixed" });
    const head = table.insertRow();
    head.appendChild(cell("th", "", { width: "22%" }));
    for (const { icon, label } of COLUMNS) {
      head.appendChild(cell("th", `${icon} ${label}`, {
        color: "#8f98a0",
        fontWeight: "normal",
        borderBottom: "1px solid rgba(255, 255, 255, 0.15)"
      }));
    }
    for (const row of rows) {
      const tr = table.insertRow();
      const labelStyle = row.sub ? { textAlign: "right", color: "#8f98a0", fontSize: "11px" } : { textAlign: "left", fontWeight: "bold" };
      tr.appendChild(cell("td", row.label, labelStyle));
      if (row.loading) {
        tr.appendChild(cell("td", "loading TF2 inventory…", { color: "#8f98a0" })).colSpan = COLUMNS.length;
        continue;
      }
      for (const { kind } of COLUMNS) {
        tr.appendChild(cell("td", String(row.counts[kind]), row.sub ? { color: "#a4d007", fontSize: "11px" } : { color: "#ffffff", fontSize: "14px", fontWeight: "bold" }));
      }
    }
    return table;
  }
  function createPanel() {
    const panel = document.createElement("div");
    panel.id = PANEL_ID;
    Object.assign(panel.style, {
      color: "#ebebeb",
      background: "rgba(0, 0, 0, 0.35)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "3px",
      padding: "4px 6px",
      margin: "8px 0",
      fontSize: "12px",
      boxSizing: "border-box",
      width: "100%"
    });
    const appSelect = document.getElementById("appselect");
    const filter = document.querySelector("div.filter_ctn");
    if (appSelect) {
      appSelect.before(panel);
    } else if (filter) {
      filter.before(panel);
    } else {
      Object.assign(panel.style, { position: "fixed", left: "10px", bottom: "10px", zIndex: 9999, width: "360px", margin: "0" });
      document.body.appendChild(panel);
    }
    return panel;
  }
  async function showCurrencyBalance({ loadInventories }) {
    await awaitDocumentReady();
    if (loadInventories) {
      let you;
      for (let tries = 0; tries < 30 && !(you = pageGlobal(() => UserYou))?.rgContexts?.["440"]; tries++) {
        await waitFor(0.5);
      }
      if (!you?.rgContexts?.["440"]) return;
      try {
        if (!tf2Inventory(you)) you.getInventory(440, 2);
        const them = pageGlobal(() => UserThem);
        if (them && !tf2Inventory(them)) them.LoadForeignAppContextData(pageGlobal(() => g_ulTradePartnerSteamID), 440, 2);
      } catch (err) {
        console.warn("[currency-balance]: Could not request TF2 inventories:", err);
      }
    }
    const panel = createPanel();
    let lastRows = "";
    while (document.getElementById(PANEL_ID)) {
      const rows = balanceRows(
        tf2Inventory(pageGlobal(() => UserYou)),
        tf2Inventory(pageGlobal(() => UserThem)),
        pageGlobal(() => g_rgCurrentTradeStatus)
      );
      const key = JSON.stringify(rows);
      if (key !== lastRows) {
        lastRows = key;
        panel.replaceChildren(renderTable(rows));
      }
      await waitFor(REFRESH_SECONDS);
    }
  }

  // scripts/steam-trade-offer-enhancer/src/main.js
  var PAGES = [
    { page: backpack_tf_classifieds_exports },
    { page: backpack_tf_profiles_inventory_exports },
    // The upstream market module is left out: it reads the old market DOM (#searchResultsRows,
    // g_rgAssets), which Steam removed. Potato Steam Market Helper covers market pages.
    { page: steamcommunity_com_profiles_inventory_exports, css: steamcommunity_com_profiles_inventory_default },
    { page: steamcommunity_com_profiles_exports, css: steamcommunity_com_profiles_default },
    { page: steamcommunity_com_profiles_tradeoffers_exports, css: steamcommunity_com_profiles_tradeoffers_default },
    { page: steamcommunity_com_tradeoffer_exports, css: steamcommunity_com_tradeoffer_default }
  ];
  function runEnhancer() {
    const match = PAGES.find(({ page }) => page.includes.some((pattern) => pattern.test(location.href)));
    if (!match) return;
    if (match.css) GM_addStyle(match.css);
    match.page.main(createDeps());
  }
  try {
    runEnhancer();
  } catch (err) {
    console.error("[Potato Trade Offer Enhancer]", err);
  }
  if (location.hostname === "steamcommunity.com" && location.pathname.startsWith("/tradeoffer/new")) {
    const isOneClickOffer = new URLSearchParams(location.search).has("tscript_price");
    showCurrencyBalance({ loadInventories: !isOneClickOffer }).catch((err) => console.error("[Potato currency balance]", err));
  }
})();
