// Small DOM helpers shared by every Potato script.

export function awaitDocumentReady() {
    return new Promise(res => {
        if (document.readyState !== "loading") res();
        else document.addEventListener("DOMContentLoaded", res, { once: true });
    });
}

export function waitFor(seconds) {
    return new Promise(res => setTimeout(res, seconds * 1000));
}

// Resolves with the first element matching `selector`, or null after `timeoutMs`.
export function waitForElement(selector, { root = document, timeoutMs = 15000 } = {}) {
    const found = root.querySelector(selector);
    if (found) return Promise.resolve(found);
    return new Promise(resolve => {
        const observer = new MutationObserver(() => {
            const el = root.querySelector(selector);
            if (el) {
                observer.disconnect();
                clearTimeout(timer);
                resolve(el);
            }
        });
        observer.observe(root === document ? document.documentElement : root, { childList: true, subtree: true });
        const timer = setTimeout(() => {
            observer.disconnect();
            resolve(null);
        }, timeoutMs);
    });
}

// Calls `fn` now and after every DOM change below `root`, at most once per animation frame.
export function onDomChange(fn, root = document.body) {
    let scheduled = false;
    const run = () => {
        scheduled = false;
        fn();
    };
    const observer = new MutationObserver(() => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(run);
    });
    observer.observe(root, { childList: true, subtree: true });
    fn();
    return () => observer.disconnect();
}

export function addStyle(css, id) {
    if (id && document.getElementById(id)) return;
    const style = document.createElement("style");
    if (id) style.id = id;
    style.textContent = css;
    (document.head ?? document.documentElement).append(style);
}

// el("a", { href, className: "x", title }, child, "text", ...)
export function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props ?? {})) {
        if (value == null || value === false) continue;
        if (key === "style" && typeof value === "object") {
            for (const [prop, v] of Object.entries(value)) {
                if (prop.startsWith("--")) node.style.setProperty(prop, v); // CSS variables
                else node.style[prop] = v;
            }
        }
        else if (key === "dataset") Object.assign(node.dataset, value);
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
