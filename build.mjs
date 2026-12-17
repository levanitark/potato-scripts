// Builds every script in scripts/<slug>/ into a Tampermonkey userscript.
//
//   dist/<slug>.user.js          public build, committed. Never contains secrets.
//   dist/<slug>.meta.js          header only, for Tampermonkey's update check.
//   dist/dev/<slug>.user.js      local build: secrets.local.json baked in. Gitignored.
//   dist/dev/<slug>.loader.user.js   install once; it @require's the local build from disk,
//                                so a page reload picks up every rebuild.
//
//   node build.mjs [--watch] [--only <slug>[,<slug>]]

import * as esbuild from "esbuild";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { resolve } from "path";
import { pathToFileURL } from "url";

const REPO = "levanitark/potato-scripts";
const RAW = `https://raw.githubusercontent.com/${REPO}/main/dist`;
const HOMEPAGE = `https://github.com/${REPO}`;

const args = process.argv.slice(2);
const watch = args.includes("--watch");
const onlyIndex = args.indexOf("--only");
const only = onlyIndex >= 0 ? new Set(args[onlyIndex + 1].split(",")) : null;

const secrets = existsSync("secrets.local.json") ? JSON.parse(readFileSync("secrets.local.json", "utf8")) : {};
const icon = "data:image/png;base64," + readFileSync("assets/potato-64.png").toString("base64");

const slugs = readdirSync("scripts", { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(`scripts/${d.name}/meta.js`))
    .map(d => d.name)
    .filter(slug => !only || only.has(slug));

mkdirSync("dist/dev", { recursive: true });

// Your own servers a script may also talk to: meta.devConnect names secrets.local.json keys holding
// their URLs (e.g. ["STN_URL"]). Their hosts go into the local build's header only, so the public
// build never names them.
function devConnects(meta) {
    return (meta.devConnect ?? []).flatMap(key => {
        try {
            return secrets[key] ? [new URL(secrets[key]).hostname] : [];
        } catch {
            console.warn(`secrets.local.json ${key} is not a URL`);
            return [];
        }
    });
}

function header(meta, slug, { dev }) {
    const connect = [...(meta.connect ?? []), ...(dev ? devConnects(meta) : [])];
    const lines = [
        ["name", meta.name],
        ["namespace", HOMEPAGE],
        ["version", meta.version],
        ["description", meta.description],
        ["author", "Potato"],
        ["homepageURL", `${HOMEPAGE}#${meta.anchor ?? slug}`],
        ["supportURL", `${HOMEPAGE}/issues`],
        ["icon", icon],
        ...(dev ? [] : [
            ["updateURL", `${RAW}/${slug}.meta.js`],
            ["downloadURL", `${RAW}/${slug}.user.js`],
        ]),
        ["license", "MIT"],
        ...(meta.match ?? []).map(m => ["match", m]),
        ...(meta.exclude ?? []).map(m => ["exclude-match", m]),
        ...connect.map(c => ["connect", c]),
        ...(meta.grant?.length ? meta.grant : ["none"]).map(g => ["grant", g]),
        ["run-at", meta.runAt ?? "document-end"],
        ...(meta.noframes === false ? [] : [["noframes", ""]]),
    ];
    const width = Math.max(...lines.map(([k]) => k.length)) + 2;
    return [
        "// ==UserScript==",
        ...lines.map(([k, v]) => `// @${k.padEnd(width)}${v}`.trimEnd()),
        "// ==/UserScript==",
        "",
        // MIT notices for code this script includes (see THIRD_PARTY_NOTICES.md).
        ...(meta.credits ?? []).map(line => `// ${line}`),
        ...(meta.credits?.length ? ["// Full license texts: https://github.com/" + REPO + "/blob/main/THIRD_PARTY_NOTICES.md", ""] : []),
    ].join("\n");
}

async function buildScript(slug) {
    const meta = (await import(pathToFileURL(resolve(`scripts/${slug}/meta.js`)).href + `?t=${Date.now()}`)).default;
    const publicHeader = header(meta, slug, { dev: false });
    const devHeader = header(meta, slug, { dev: true });
    const devOut = `dist/dev/${slug}.user.js`;

    writeFileSync(`dist/${slug}.meta.js`, publicHeader);
    // Loader: same header (same @name, so it replaces itself), plus a @require of the local build.
    const requireLine = `// @require      ${pathToFileURL(resolve(devOut)).href}\n`;
    writeFileSync(`dist/dev/${slug}.loader.user.js`, devHeader.replace("// ==/UserScript==", requireLine + "// ==/UserScript=="));

    const base = {
        entryPoints: [`scripts/${slug}/src/main.js`],
        bundle: true,
        format: "iife",
        target: "es2022",
        charset: "utf8",
        minify: false,
        legalComments: "inline",
        loader: { ".css": "text", ".png": "dataurl" },
        logLevel: "warning",
    };
    const builds = [
        { ...base, outfile: `dist/${slug}.user.js`, banner: { js: publicHeader }, define: { __LOCAL_SECRETS__: "{}" } },
        { ...base, outfile: devOut, banner: { js: devHeader }, define: { __LOCAL_SECRETS__: JSON.stringify(secrets) } },
    ];
    if (watch) {
        for (const options of builds) await (await esbuild.context(options)).watch();
    } else {
        await Promise.all(builds.map(options => esbuild.build(options)));
    }
    console.log(`${watch ? "watching" : "built"}  ${meta.name}  ->  dist/${slug}.user.js`);
}

for (const slug of slugs) await buildScript(slug);
if (watch) console.log("Watching for changes...");
