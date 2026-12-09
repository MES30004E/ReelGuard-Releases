// ==UserScript==
// @name         ReelGuard
// @namespace    reelguard.lite
// @version      1.4.1
// @description  ReelGuard lets you choose which parts of Instagram to see.
// @match        https://instagram.com/*
// @match        https://www.instagram.com/*
// @noframes
// @run-at       document-end
// @inject-into  content
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.deleteValue
// @updateURL    https://mes30004e.github.io/ReelGuard-Releases/ReelGuard.meta.js
// @downloadURL  https://mes30004e.github.io/ReelGuard-Releases/ReelGuard.user.js
// ==/UserScript==

((installedStorage) => {
    "use strict";
    if (window.top !== window.self || location.protocol !== "https:" ||
        !["instagram.com", "www.instagram.com"].includes(location.hostname) || location.port ||
        location.username || location.password || !document.body) return;
    // An expando belongs to this content world. The page's HTML cannot claim this instance.
    const instance = Symbol.for("reelguard.userscript.instance");
    if (document[instance]) return;
    document[instance] = true;
    // Keep the shared engine in this manager's lexical content world.
    const globalThis = {ReelGuardViewer: {surface: "userscript"}};
    const browser = undefined;
    const module = undefined;

const RG_BUILD = {"version": "1.4.1", "repository": "MES30004E/ReelGuard-Releases", "asset": "ReelGuard.user.js"};
const RG_ENGINE_CSS = "[data-reelguard-hidden] {\n    display: none !important;\n}\n\n:root[data-reelguard-route-blocked] {\n    overflow: hidden !important;\n    overscroll-behavior: none !important;\n}\n\n:root[data-reelguard-route-blocked] body > :not([data-reelguard-interstitial]):not([data-reelguard-userscript]) {\n    visibility: hidden !important;\n}\n\ndialog[data-reelguard-interstitial] {\n    box-sizing: border-box;\n    color-scheme: light dark;\n    background: Canvas;\n    color: CanvasText;\n    border: 1px solid GrayText;\n    border-radius: 1.25rem;\n    font: 1rem / 1.5 system-ui, sans-serif;\n    padding: clamp(1.25rem, 5vw, 2rem);\n    width: min(25rem, calc(100vw - 2rem));\n    max-height: calc(100dvh - 2rem);\n    overflow: auto;\n}\n\ndialog[data-reelguard-interstitial]::backdrop {\n    background: Canvas;\n}\n\ndialog[data-reelguard-interstitial] h1 {\n    font-size: 1.5rem;\n    line-height: 1.2;\n    margin: 0 0 0.75rem;\n}\n\ndialog[data-reelguard-interstitial] a {\n    color: LinkText;\n    display: block;\n    padding: 0.55rem 0;\n    text-decoration: underline;\n}\n\ndialog[data-reelguard-interstitial] a:focus-visible {\n    outline: 2px solid LinkText;\n    outline-offset: 2px;\n}\n\ndialog[data-reelguard-interstitial] video {\n    max-width: 100%;\n    max-height: 65dvh;\n}\n";
const RG_PANEL_CSS = ":host {\n    all: initial;\n    color-scheme: light dark;\n    --paper: #fafbf8; --surface: #fff; --line: #cdd7d0; --ink: #172b24;\n    --quiet: #43594e; --accent: #176947; --tint: #e0eee5; --inverse: #fff;\n    font: 1rem/1.45 -apple-system, BlinkMacSystemFont, system-ui, sans-serif;\n}\n@media (prefers-color-scheme: dark) {\n    :host { --paper: #13201c; --surface: #1c2d26; --line: #445a4e; --ink: #f1f7ef;\n        --quiet: #bacdbf; --accent: #9ae1b9; --tint: #283f32; --inverse: #10241b; }\n}\n* { box-sizing: border-box; }\n[hidden] { display: none !important; }\nbutton, select, textarea, input { font: inherit; }\nbutton, select, a { touch-action: manipulation; }\nbutton, select, textarea { color: var(--ink); }\nbutton, select { cursor: pointer; }\nbutton:disabled, select:disabled { cursor: default; opacity: .58; }\nbutton:focus-visible, select:focus-visible, textarea:focus-visible, a:focus-visible,\nsummary:focus-visible, input:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }\n#shield { position: fixed; z-index: 2147483646; right: max(10px,env(safe-area-inset-right));\n    bottom: max(24%,calc(env(safe-area-inset-bottom) + 65px)); border: 1px solid #669b84;\n    background: #164c39; color: #fff; width: 46px; height: 46px; border-radius: 16px;\n    display: grid; place-items: center; box-shadow: 0 2px 6px #071d1729; }\n:host([data-side=left]) #shield { left: max(10px,env(safe-area-inset-left)); right: auto; }\n.mark { width: 24px; height: 27px; background: #a2e7bb; display: inline-grid; place-items: center;\n    clip-path: polygon(50% 0,93% 16%,91% 53%,85% 69%,73% 85%,50% 100%,27% 85%,15% 69%,9% 53%,7% 16%); }\n.mark::after { content:\"\"; width: 4px; height: 10px; border-left: 3px solid #164b39; border-right: 3px solid #164b39; }\ndialog { width: min(25rem,calc(100vw - max(16px,env(safe-area-inset-left)) - max(16px,env(safe-area-inset-right))));\n    max-width: none; overflow-wrap: anywhere;\n    max-height: calc(100vh - 32px); max-height: calc(100dvh - max(16px,env(safe-area-inset-top)) - max(16px,env(safe-area-inset-bottom)));\n    position: fixed; inset: auto max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) auto;\n    margin: 0; overflow: auto; overscroll-behavior: contain; background: var(--paper); color: var(--ink);\n    font: inherit; border: 1px solid var(--line); border-radius: 22px; padding: 0; box-shadow: 0 8px 26px #071a1226; }\ndialog::backdrop { background: #07160e64; }\nheader { display: flex; align-items: center; gap: 12px; padding: 18px 18px 13px; }\nheader > div { min-width: 0; }\n.logo { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 13px; background: #164c39; flex: none; }\nh1 { font-size: 1.35em; letter-spacing: -.025em; margin: 0; font-weight: 700; line-height: 1.2; }\n#status { color: var(--quiet); font-size: .87em; margin: 3px 0 0; }\n#close { margin-left: auto; flex: none; align-self: flex-start; width: 44px; height: 44px; padding: 0;\n    border: 0; border-radius: 50%; background: transparent; font-size: 1.7em; line-height: 1; }\n.body { padding: 0 16px 17px; }\n.group { border: 1px solid var(--line); border-radius: 14px; background: var(--surface); margin: 0 0 10px; padding: 1px 12px; }\n.row { min-height: 48px; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 0; }\n.row + .row { border-top: 1px solid var(--line); }\n.row span { overflow-wrap: anywhere; }\n.check { flex: none; appearance: none; -webkit-appearance: none; position: relative; cursor: pointer;\n    width: 2.7em; height: 1.6em; border-radius: 2em; border: 1px solid var(--quiet); background: var(--paper); margin: 2px; }\n.check::after { content:\"\"; display:block; position:absolute; width:1.12em;height:1.12em; left:.17em;top:50%;\n    transform:translateY(-50%);background:var(--quiet);border-radius:50%; }\n.check:checked { background: var(--accent); border-color: var(--accent); }\n.check:checked::after { left: auto; right: .17em; background: var(--inverse); }\nselect { background: var(--surface); border: 1px solid var(--line); padding: 6px 4px; min-height: 44px;\n    max-width: 60%; border-radius: 7px; }\n.actions { display: flex; flex-wrap: wrap; gap: 8px; }\n.action, summary, .out { min-height: 44px; padding: 9px 12px; border-radius: 10px; }\n.action { background: var(--surface); border: 1px solid var(--line); font-weight: 560; }\n#pause { background: var(--tint); color: var(--accent); border-color: transparent; flex: 1; }\n#advanced { flex: 1; }\ndetails { margin-top: 6px; }\nsummary { cursor: pointer; color: var(--ink); font-weight: 620; }\nh2 { font-size: .95em; margin: 17px 0 4px; }\n.note, #notice, #updateMessage, .out { color: var(--quiet); font-size: .87em; }\n#notice:empty { display: none; }\n.out { display: inline-block; color: var(--accent); }\ntextarea { width: 100%; min-height: 70px; display: block; border: 1px solid var(--line); border-radius: 9px;\n    background: var(--surface); resize: vertical; margin: 6px 0; }\n.transfer { margin-top: 10px; }\n:host([data-glass=subtle]) .logo, :host([data-glass=full]) .logo,\n:host([data-glass=subtle]) #shield, :host([data-glass=full]) #shield {\n    background: linear-gradient(155deg,#397b59,#164b39 60%,#153b32);\n}\n@supports (backdrop-filter: blur(5px)) or (-webkit-backdrop-filter: blur(5px)) {\n    :host([data-glass=full]) dialog { background: color-mix(in srgb,var(--paper) 94%,transparent);\n        backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); }\n}\n@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active) {\n    :host([data-glass]) dialog { backdrop-filter: none; -webkit-backdrop-filter: none; background: var(--paper); }\n    :host([data-glass]) #shield, :host([data-glass]) .logo { background: #164c39; }\n}\n@media (max-width: 350px) { .body {padding-inline: 10px;} .row {flex-wrap:wrap;} select {max-width:100%;} }\n";
"use strict";

(() => {
    const hosts = new Set(["instagram.com", "www.instagram.com"]);
    const profile = /^[a-z0-9_.]{1,30}$/i;
    const mediaID = /^[a-z0-9_-]{1,128}$/i;
    const reserved = new Set(["about", "accounts", "api", "direct", "explore", "p",
        "reel", "reels", "search", "stories", "tv"]);
    const originalRules = {
        navigation: true, directRoutes: true, home: true, explore: true, search: false,
        suggested: false, stories: false, accounts: false, feeds: false, allowFromMessages: false
    };
    const defaults = Object.freeze({
        ...originalRules,
        homeFeed: false, exploreFeed: false, storyTray: false, storyPlayback: false,
        sponsored: false, autoplay: false, counts: false, badges: false, videoRecommendations: false
    });
    const keys = Object.keys(defaults);
    const storageKey = "reelguard-settings-v1";
    const maxPause = 24 * 60 * 60 * 1000;

    const minimal = {...defaults, homeFeed: true, exploreFeed: true, suggested: true,
        accounts: true, search: true, storyTray: true};
    const presets = Object.freeze({
        recommended: Object.freeze({...defaults, suggested: true, accounts: true}),
        reelsOnly: defaults,
        dmFocused: Object.freeze({...minimal, storyPlayback: true, videoRecommendations: true}),
        minimalDistractions: Object.freeze(minimal)
    });
    const groups = {
        Reels: {navigation: "Reels tab", directRoutes: "Direct Reel pages", home: "Reels in Home",
            explore: "Reels in Explore", allowFromMessages: "Allow a single Reel opened in messages"},
        "Feeds and search": {homeFeed: "Home feed", exploreFeed: "Explore feed", search: "Search recommendations",
            suggested: "Suggested posts", accounts: "Recommended accounts", sponsored: "Labelled sponsored posts"},
        "Stories and media": {storyTray: "Stories tray", storyPlayback: "Stories playback",
            autoplay: "Disable autoplay", videoRecommendations: "Video recommendations"},
        "Social interface": {counts: "Like and view counts", badges: "Notification badges"}
    };

    function independentRules(rules) {
        return {...rules, feeds: false, stories: false,
            homeFeed: rules.homeFeed || rules.feeds, exploreFeed: rules.exploreFeed || rules.feeds,
            storyTray: rules.storyTray || rules.stories, storyPlayback: rules.storyPlayback || rules.stories};
    }

    function profileFor(settings) {
        const rules = independentRules(settings.rules);
        return settings.reels && Object.keys(presets).find(name =>
            keys.every(key => presets[name][key] === rules[key])) || "custom";
    }

    function instagramRoute(href, base) {
        try {
            if (typeof href !== "string" || href.trim() === "") return null;
            const url = new URL(href, base);
            if (url.protocol !== "https:" || !hosts.has(url.hostname) || url.port
                || url.username || url.password || /%2f|%5c/i.test(url.pathname)) return null;
            const path = decodeURIComponent(url.pathname).replace(/\/+$/, "") || "/";
            const parts = path.split("/").slice(1);
            if (parts.length > 1 && parts.some(part => part === "")) return null;
            const [first, second, third] = parts;
            const head = first.toLowerCase();
            let kind = "other";
            let reelID = null;
            if (path === "/") kind = "home";
            else if (head === "direct" && /^reels?$/.test(second ?? "") && mediaID.test(third ?? "")
                && parts.length === 3) { kind = "reel"; reelID = third; }
            else if (head === "direct") kind = "messages";
            else if (head === "stories" && !["create", "archive", "settings"].includes(second?.toLowerCase())) kind = "stories";
            else if (head === "search" || (head === "explore" && second === "search")) kind = "search";
            else if (head === "explore") kind = "explore";
            else if (head === "reels" && parts.length === 1) kind = "reels-feed";
            else if (head === "share" && /^reels?$/.test(second ?? "") && parts.length === 3 && mediaID.test(third)) {
                // A share token identifies a redirect, not the resulting media shortcode.
                kind = "reel";
            } else if (/^reels?$/.test(head) && mediaID.test(second ?? "")
                && (parts.length === 2 || (third === "embed" && (parts.length === 3
                    || (parts.length === 4 && parts[3] === "captioned"))))) {
                kind = "reel";
                reelID = second;
            } else if (profile.test(first) && !reserved.has(head) && /^reels?$/.test(second ?? "")) {
                if (second === "reels" && parts.length === 2) kind = "profile-reels";
                else if (parts.length === 3 && mediaID.test(third)) { kind = "reel"; reelID = third; }
            }
            if ((head === "reel" || head === "reels") && kind === "other") return null;
            return {
                origin: url.origin, path, kind, reelID, single: reelID !== null,
                hasQuery: ["q", "query", "search"].some(key => url.searchParams.get(key)?.trim()),
                thread: kind === "messages" && second === "t" && Boolean(third)
            };
        } catch {
            return null;
        }
    }

    function validPause(value) {
        return Number.isFinite(value) && value >= 0 && value <= 8.64e15;
    }

    function validRules(rules) {
        return rules && typeof rules === "object" && !Array.isArray(rules)
            && Object.keys(originalRules).every(key => typeof rules[key] === "boolean")
            && Object.keys(rules).every(key => keys.includes(key) && typeof rules[key] === "boolean");
    }

    function managedSettings(value) {
        if (value?.mode !== "managed" || value.schemaVersion !== 1
            || !Number.isSafeInteger(value.revision) || value.revision < 0
            || typeof value.enabled !== "boolean"
            || (value.pausedUntil !== null && !validPause(value.pausedUntil))
            || !validRules(value.rules)) return null;
        return {...value, rules: {...defaults, ...value.rules}, refreshAt: validPause(value.refreshAt) ? value.refreshAt : null};
    }

    function localSettings(value) {
        const rules = {};
        for (const key of keys) {
            rules[key] = typeof value?.rules?.[key] === "boolean" ? value.rules[key] : defaults[key];
        }
        return {
            mode: "local", schemaVersion: 1, revision: 0,
            enabled: typeof value?.enabled === "boolean" ? value.enabled : true,
            reels: typeof value?.reels === "boolean" ? value.reels : true,
            pausedUntil: validPause(value?.pausedUntil) && value.pausedUntil <= Date.now() + maxPause
                ? value.pausedUntil : null,
            rules
        };
    }

    // Unversioned preferences came from the original popup and can omit switches.
    function storedLocalSettings(value) {
        if (value === undefined) return localSettings({rules: presets.recommended});
        if (!value || typeof value !== "object" || Array.isArray(value)) return null;
        if (value.schemaVersion !== undefined && (value.schemaVersion !== 1
            || typeof value.enabled !== "boolean" || !validRules(value.rules)
            || ("reels" in value && typeof value.reels !== "boolean")
            || ("pausedUntil" in value && value.pausedUntil !== null && !validPause(value.pausedUntil)))) return null;
        return localSettings(value);
    }

    function isActive(settings, now = Date.now()) {
        return settings?.enabled === true && (settings.pausedUntil === null || now >= settings.pausedUntil);
    }

    function effectiveRules(settings) {
        if (settings?.mode !== "local" || settings.reels) return settings?.rules;
        return {...settings.rules, navigation: false, directRoutes: false, home: false, explore: false};
    }

    function isMessageReelClick(event, source, destination) {
        return event.isTrusted && event.button === 0
            && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey
            && source?.thread === true && destination?.single === true
            && source.origin === destination.origin;
    }

    function settingsImport(raw) {
        if (typeof raw !== "string" || raw.length > 4096) return null;
        try {
            const value = JSON.parse(raw);
            if (value?.schemaVersion !== 1 || typeof value.enabled !== "boolean"
                || !validRules(value.rules)
                || ("reels" in value && typeof value.reels !== "boolean")
                || Object.keys(value).some(key => !["schemaVersion", "enabled", "rules", "reels"].includes(key))) return null;
            return localSettings(value);
        } catch {
            return null;
        }
    }

    function macSettings(raw) {
        if (typeof raw !== "string" || raw.length > 16384) return null;
        try {
            const value = JSON.parse(raw);
            if (value?.schemaVersion !== 1 || typeof value.enabled !== "boolean"
                || typeof value.reels !== "boolean" || !validRules(value.rules)
                || (value.pausedUntil !== null && (!validPause(value.pausedUntil) || value.pausedUntil > Date.now() + maxPause))
                || Object.keys(value).some(key => !["schemaVersion", "enabled", "reels", "rules", "pausedUntil"].includes(key))) return null;
            return localSettings(value);
        } catch {
            return null;
        }
    }

    const api = Object.freeze({defaults, keys, storageKey, presets, groups, independentRules, profileFor, instagramRoute, managedSettings, validRules,
        localSettings, storedLocalSettings, isActive, effectiveRules, isMessageReelClick, settingsImport, macSettings});
    if (typeof module === "object" && module.exports) module.exports = api;
    else globalThis.ReelGuardRules = api;
})();

"use strict";

(() => {
    const policy = globalThis.ReelGuardRules;
    const initialRoute = policy.instagramRoute(location.href);
    if (!policy.instagramRoute("/", location.href)) return;
    // WKWebView installs this adapter in its own WKContentWorld. Web extensions use their isolated browser runtime.
    const viewer = typeof browser === "undefined" ? globalThis.ReelGuardViewer : null;

    const surface = viewer?.surface === "userscript" ? "userscript" : viewer ? "viewer" : "extension";
    const instance = Symbol.for("reelguard.engine." + surface);
    if (document[instance]) return;
    document[instance] = true;

    const listeners = new AbortController();
    const listen = {signal: listeners.signal};
    const capture = {...listen, capture: true};
    const marker = "data-reelguard-hidden";
    const blockedMarker = "data-reelguard-route-blocked";
    const article = "article, [role='article']";
    const region = "section, aside, [role='region'], [role='feed'], [data-pagelet]";
    const searchInput = "input[type='search'], input[aria-label='Search'], [role='searchbox']";
    const detail = "span[aria-label], small[aria-label]";
    const player = "dialog, [role='dialog'], [aria-modal='true'], [data-pagelet='reels_viewer'], [aria-roledescription='reels feed' i]";
    const inactivePlayer = "[hidden], [aria-hidden='true' i], dialog:not([open])";
    const playerVisibility = new Set(["hidden", "aria-hidden", "open"]);
    const mediaType = "[data-media-type]";
    const control = "a[href], button, [role='button'], [role='link']";
    const candidates = `a[href], iframe, video, ${player}, ${detail}, ${article}, ${region}, [${marker}]`;
    const hidden = new Set();
    const pending = new Set();
    const dirty = new Set();
    let route = initialRoute;
    let lastURL = location.href;
    let settings;
    let rules;
    let hasRules = false;
    let updateNumber = 0;
    let pauseTimer;
    let refreshTimer;
    let lastExpiredDeadline;
    let queued = false;
    let frame;
    let searchEntered = false;
    let interstitial;
    let messageAllowance;
    let singleVideo;
    let singleHint;
    let lastBlock;
    const stoppedFrames = new Map();
    const reelPlayers = new Set();
    let blockedTap = false;
    let intentionalVideos = new WeakMap();

    const label = value => (value ?? "").trim().replace(/\s+/g, " ").toLowerCase();
    const destination = anchor => {
        const href = anchor.getAttribute("href")?.trim();
        if (href?.startsWith("#") || href?.startsWith("?")) return null;
        return policy.instagramRoute(href, location.href);
    };
    const inMain = element => element.closest("main, [role='main']");
    const active = () => hasRules && policy.isActive(settings);
    const fromDiscovery = () => route?.kind === "explore" || route?.kind === "search";

    function knownLabel(element, ...labels) {
        return labels.includes(label(element.getAttribute("aria-label")))
            || labels.includes(label(element.querySelector(":scope > h2, :scope > h3")?.textContent));
    }

    function mediaLink(anchor) {
        return !!anchor.querySelector("img, video, time, svg[aria-label='Reel']")
            || /^reels?$/.test(label(anchor.getAttribute("aria-label")));
    }

    function classifyAnchor(anchor, rules) {
        const link = destination(anchor);
        if (!link) return false;
        if (rules.navigation && ["reels-feed", "profile-reels"].includes(link.kind)
            && !anchor.closest(article)
            && (anchor.closest("nav, [role='navigation']") || anchor.querySelector("svg[aria-label='Reels']"))) return true;
        if (route?.kind === "messages") return false;
        if ((rules.stories || rules.storyTray) && route?.kind === "home" && link.kind === "stories" && !anchor.closest(article)) return true;
        if (link.kind !== "reel" || !mediaLink(anchor) || !inMain(anchor)) return false;
        if (rules.explore && fromDiscovery()) return true;
        return rules.home && route?.kind === "home" && !anchor.closest(article);
    }

    function classifyArticle(element, rules) {
        if (route?.kind !== "home" || !inMain(element)) return false;
        if (rules.feeds || rules.homeFeed) return true;
        const pagelet = label(element.getAttribute("data-pagelet"));
        const heading = element.querySelector(":scope > header");
        if (rules.sponsored && (pagelet === "sponsored_post" || knownLabel(element, "sponsored post")
            || (heading && (knownLabel(heading, "sponsored") || [...heading.children].some(child =>
                child.tagName === "SPAN" && !child.childElementCount && label(child.textContent) === "sponsored"))))) return true;
        if (rules.suggested && (pagelet === "suggested_post"
            || knownLabel(element, "suggested post", "suggested for you")
            || (heading && knownLabel(heading, "suggested post", "suggested for you")))) return true;
        if (!rules.home) return false;
        const links = [...element.querySelectorAll("a[href]")].filter(mediaLink);
        const media = links.map(destination).filter(Boolean);
        return media.some(link => link.kind === "reel")
            && !media.some(link => /^\/p\/|^\/tv\//i.test(link.path));
    }

    function classifyRegion(element, rules) {
        const pagelet = label(element.getAttribute("data-pagelet"));
        if (rules.videoRecommendations && inMain(element) && ["home", "explore", "reel"].includes(route?.kind)
            && (pagelet === "recommended_videos" || knownLabel(element, "recommended videos", "suggested videos"))) return true;
        if (route?.kind === "home") {
            if ((rules.stories || rules.storyTray) && (pagelet === "story_tray" || knownLabel(element, "stories", "stories tray"))) return true;
            if (rules.accounts && (pagelet === "suggested_users" || pagelet === "recommended_accounts"
                || knownLabel(element, "suggested accounts", "recommended accounts", "people you may know"))) return true;
            if ((rules.feeds || rules.homeFeed) && inMain(element) && (element.getAttribute("role") === "feed"
                || pagelet === "home_feed")) return true;
        }
        if (!fromDiscovery() || !inMain(element)) return false;
        if ((rules.feeds || rules.exploreFeed) && route.kind === "explore" && !route.hasQuery && !searchEntered
            && !element.querySelector(searchInput) && (element.getAttribute("role") === "feed" || pagelet === "explore_feed")) return true;
        return rules.search && !route.hasQuery && !searchEntered
            && !element.querySelector(searchInput)
            && (pagelet === "search_suggestions" || knownLabel(element, "search suggestions", "suggested searches",
                "search recommendations", "recommended searches"));
    }

    function classifyDetail(element) {
        if (element.childElementCount || element.tabIndex >= 0 || element.hasAttribute("role")) return false;
        const name = label(element.getAttribute("aria-label"));
        if (rules.counts && route.kind !== "messages" && element.closest(article)
            && !element.closest("a, button, [role='button'], [role='link']")
            && /^[\d.,]+\s*[km]? (likes?|views?)$/i.test(name)) return true;
        if (!rules.badges || !/^\d+ (new|unread) notifications?$/.test(name)) return false;
        const anchor = element.closest("nav a[href], [role='navigation'] a[href]");
        const path = anchor && destination(anchor)?.path;
        if (path !== "/accounts/activity" && path !== "/notifications") return false;
        return !!(anchor.getAttribute("aria-label") || anchor.querySelector("svg[aria-label], img[alt]")
            || [...anchor.childNodes].some(node => node !== element && node.textContent?.trim()));
    }

    function suppressAutoplay(video) {
        return active() && rules.autoplay && route?.kind !== "messages" && video.matches?.("video")
            && video !== singleVideo && intentionalVideos.get(video) !== mediaSource(video);
    }

    function pauseMedia(root) {
        const media = root.matches?.("video, audio") ? [root] : root.querySelectorAll("video, audio");
        for (const item of media) if (!item.paused) item.pause();
    }

    // DOM attributes only control presentation. Each runtime removes its own styling claim.
    function mark(element, name, enabled) {
        if (!element) return;
        const owners = new Set((element.getAttribute(name) || "").split(" ").filter(Boolean));
        if (enabled) owners.add(surface);
        else if (!owners.delete(surface)) return;
        if (owners.size) element.setAttribute(name, [...owners].join(" "));
        else element.removeAttribute(name);
    }

    function setHidden(element, shouldHide) {
        if (shouldHide) {
            if (hidden.has(element)) return;
            mark(element, marker, true);
            hidden.add(element);
            pauseMedia(element);
        } else if (hidden.delete(element)) {
            mark(element, marker, false);
        }
    }

    function reelLabel(element) {
        if (!element) return false;
        if (["reel", "clips"].includes(label(element.getAttribute("data-media-type")))) return true;
        if (label(element.getAttribute("data-pagelet")) === "reels_viewer") return true;
        return [element.getAttribute("aria-label"), element.getAttribute("aria-roledescription")].some(value =>
            /^(?:(?:open|view|watch|play|shared|next|previous) (?:a )?)?reels?(?: feed| (?:by|from) .+)?$/i.test(label(value)));
    }

    // Captions can link to unrelated Reels. Use the media's own link, a
    // structural permalink, or an explicitly identified player/control.
    function mediaPermalink(scope) {
        if (!scope) return null;
        if (scope.matches("a[href]")) return destination(scope);
        for (const anchor of scope.querySelectorAll("a[href]")) {
            if (!anchor.closest("p, figcaption") && (mediaLink(anchor) || anchor.querySelector("time"))) {
                const target = destination(anchor);
                if (target?.kind === "reel") return target;
            }
        }
        return null;
    }

    function playerIsReel(element) {
        return !element.hasAttribute("data-reelguard-interstitial") && !!element.querySelector("video, iframe")
            && (reelLabel(element) || mediaPermalink(element)?.kind === "reel"
                || [...element.querySelectorAll("[aria-label], [aria-roledescription], [data-media-type]")].some(node => reelLabel(node)
                    && !node.closest("p, figcaption, nav, [role='navigation']")));
    }

    function restrictedMedia(element) {
        if (!rules.directRoutes || interstitial?.contains(element)) return false;
        const shell = element.closest(player);
        if (shell && playerIsReel(shell)) return true;
        if (route?.kind !== "messages") return false;
        const owner = element.closest(control);
        if (owner && (reelLabel(owner) || mediaPermalink(owner)?.kind === "reel")) return true;
        if (reelLabel(element.closest(mediaType))) return true;
        const card = element.closest(article);
        return mediaPermalink(card)?.kind === "reel";
    }

    function restoreFrame(frame) {
        const source = stoppedFrames.get(frame);
        stoppedFrames.delete(frame);
        if (source && frame.getAttribute("src") === "about:blank") frame.setAttribute("src", source);
    }

    function reconcileFrame(frame) {
        const source = frame.getAttribute("src");
        if (source !== "about:blank") stoppedFrames.delete(frame);
        const target = policy.instagramRoute(stoppedFrames.get(frame) || source, location.href);
        if (!rules.directRoutes || target?.kind !== "reel") {
            restoreFrame(frame);
            return false;
        }
        if (!stoppedFrames.has(frame)) {
            stoppedFrames.set(frame, source);
            frame.setAttribute("src", "about:blank");
        }
        return true;
    }

    function mediaSource(video) {
        return video?.currentSrc || video?.getAttribute("src") || video?.querySelector("source[src]")?.src || "";
    }

    function playableSource(video) {
        const value = mediaSource(video);
        if (!value) return null;
        try {
            const url = new URL(value, location.href);
            return (url.protocol === "https:" || (url.protocol === "blob:" && url.origin === location.origin))
                && !url.username && !url.password ? url.href : null;
        } catch { return null; }
    }

    function bindSingleVideo(video) {
        if (!messageAllowance || messageAllowance.source) return;
        const scope = video.closest("a[href]") || video.closest(article) || video.closest(player);
        const target = mediaPermalink(scope);
        if (target?.reelID !== messageAllowance.id || scope.querySelectorAll("video").length !== 1) return;
        const source = playableSource(video);
        if (source) messageAllowance.source = source;
    }

    function reconcile(element) {
        let shouldHide = false;
        if (interstitial?.contains(element)) return;
        if (element.matches(player)) {
            if (rules.directRoutes && !element.closest(inactivePlayer) && playerIsReel(element)) reelPlayers.add(element);
            else reelPlayers.delete(element);
        } else if (element.matches("iframe")) shouldHide = reconcileFrame(element);
        else if (element.matches("video")) {
            if (rules.directRoutes && messageAllowance) bindSingleVideo(element);
            shouldHide = restrictedMedia(element);
            if (suppressAutoplay(element) && !element.paused) element.pause();
        } else if (element.matches("a[href]")) shouldHide = classifyAnchor(element, rules);
        else if (element.matches(article)) shouldHide = classifyArticle(element, rules);
        else if (element.matches(region)) shouldHide = classifyRegion(element, rules);
        else if (element.matches(detail)) shouldHide = classifyDetail(element);

        setHidden(element, shouldHide);
    }

    function drain() {
        queued = false;
        const visit = new Set(dirty);
        if (active() && route) {
            for (const root of pending) {
                if (!root.isConnected) continue;
                if (root.matches?.(candidates)) visit.add(root);
                for (const child of root.querySelectorAll(candidates)) visit.add(child);
            }
            for (const node of visit) if (node.isConnected) reconcile(node);
        }
        pending.clear();
        dirty.clear();
        for (const node of hidden) if (!node.isConnected) setHidden(node, false);
        for (const frame of stoppedFrames.keys()) if (!frame.isConnected) restoreFrame(frame);
        for (const shell of reelPlayers) if (!shell.isConnected || !shell.matches(player)) reelPlayers.delete(shell);
        updateInterstitial();
    }

    function queue(root, scanDescendants = true) {
        if (root && !pending.has(document.documentElement)) {
            if (root === document.documentElement || pending.size + dirty.size >= 128) {
                // A suspended rendering frame may accumulate changes. One document pass replaces the backlog.
                pending.clear();
                dirty.clear();
                pending.add(document.documentElement);
            } else {
                (scanDescendants ? pending : dirty).add(root);
            }
        }
        if (!queued) {
            queued = true;
            frame = window.requestAnimationFrame(drain);
        }
    }

    function clearHidden() {
        for (const node of hidden) setHidden(node, false);
        pending.clear();
        dirty.clear();
    }

    function blockCurrentRoute() {
        if (!route || !active()) return false;
        if (route.kind === "stories") return rules.stories || rules.storyPlayback;
        return rules.directRoutes && ["reel", "reels-feed", "profile-reels"].includes(route.kind);
    }

    function link(text, href) {
        const anchor = document.createElement("a");
        anchor.href = href;
        anchor.textContent = text;
        return anchor;
    }

    function updateInterstitial() {
        // A matching gesture grants one standalone media source. Instagram's
        // player, its gesture handlers and recommendation queue stay behind the dialog.
        const single = active() && rules.directRoutes && rules.allowFromMessages && messageAllowance
            && (route?.path === messageAllowance.thread || route?.reelID === messageAllowance.id);
        let state = null;
        if (single) state = "single";
        else if (blockCurrentRoute()) state = route.kind === "stories" ? "story" : "reel";
        else if (active() && rules.directRoutes && (blockedTap || reelPlayers.size)) state = "modal";
        if (state !== lastBlock || !interstitial?.isConnected) {
            interstitial?.remove();
            interstitial = singleVideo = singleHint = undefined;
            lastBlock = state;
        }
        if (!state) {
            mark(document.documentElement, blockedMarker, false);
            return;
        }
        if (state === "single" && interstitial && messageAllowance.source && !singleVideo.hasAttribute("src")) {
            singleVideo.src = messageAllowance.source;
            singleVideo.hidden = false;
            singleHint.hidden = true;
        }
        if (!document.body || interstitial?.isConnected) return;
        interstitial = document.createElement("dialog");
        interstitial.setAttribute("data-reelguard-interstitial", "");
        const heading = document.createElement("h1");
        const message = document.createElement("p");
        if (state === "single") {
            heading.textContent = "Shared Reel";
            singleVideo = document.createElement("video");
            singleVideo.setAttribute("data-reelguard-single-video", "");
            singleVideo.controls = true;
            singleVideo.playsInline = true;
            singleVideo.preload = "none";
            singleVideo.hidden = !messageAllowance.source;
            if (messageAllowance.source) singleVideo.src = messageAllowance.source;
            singleHint = message;
            message.hidden = !!messageAllowance.source;
            message.textContent = "Waiting for Instagram to provide this Reel’s video. If it stays unavailable, return to messages.";
            singleVideo.addEventListener("error", () => {
                message.hidden = false;
                message.textContent = "Instagram could not play this video on its own.";
            });
            const close = document.createElement("button");
            close.type = "button";
            close.textContent = "Return to messages";
            close.addEventListener("click", () => {
                const thread = messageAllowance?.thread;
                const hostHasPlayer = reelPlayers.size > 0;
                messageAllowance = undefined;
                updateInterstitial();
                if (thread && (route?.path !== thread || hostHasPlayer)) {
                    location.assign(thread);
                }
            });
            interstitial.append(heading, singleVideo, message, close);
        } else {
            heading.textContent = state === "story" ? "Stories are hidden" : "Reels are hidden";
            message.textContent = "You can still use Instagram and open your messages.";
            interstitial.append(heading, message);
            if (state === "modal" && route?.thread) {
                if (reelPlayers.size) interstitial.append(link("Return to conversation", location.pathname));
                else {
                    const close = document.createElement("button");
                    close.type = "button";
                    close.textContent = "Stay in conversation";
                    close.addEventListener("click", () => { blockedTap = false; updateInterstitial(); });
                    interstitial.append(close);
                }
            }
            interstitial.append(link("Return to Instagram", "/"), link("Open messages", "/direct/inbox/"));
        }
        interstitial.setAttribute("aria-label", state === "single" ? "Shared Reel" : state === "story" ? "Stories blocked" : "Reels blocked");
        if (viewer?.openSettings) {
            const settingsButton = document.createElement("button");
            settingsButton.type = "button";
            settingsButton.textContent = "ReelGuard settings";
            settingsButton.addEventListener("click", viewer.openSettings);
            interstitial.append(settingsButton);
        }
        interstitial.addEventListener("cancel", event => event.preventDefault());
        document.body.append(interstitial);
        mark(document.documentElement, blockedMarker, true);
        pauseMedia(document);
        if (typeof interstitial.showModal === "function") interstitial.showModal();
        else interstitial.open = true;
    }

    function updateProtection() {
        if (active()) {
            if (!rules.directRoutes || !rules.allowFromMessages) messageAllowance = undefined;
            if (!rules.directRoutes) {
                reelPlayers.clear();
                blockedTap = false;
                for (const frame of stoppedFrames.keys()) restoreFrame(frame);
            }
            observer.observe(document, observation);
            queue(document.documentElement);
        } else {
            observer.disconnect();
            reelPlayers.clear();
            blockedTap = false;
            for (const frame of stoppedFrames.keys()) restoreFrame(frame);
            messageAllowance = undefined;
            clearHidden();
        }
        updateInterstitial();
    }

    function setPauseTimer() {
        clearTimeout(pauseTimer);
        if (!settings?.enabled || settings.pausedUntil === null) return;
        const remaining = settings.pausedUntil - Date.now();
        if (remaining > 0) {
            pauseTimer = setTimeout(() => {
                updateProtection();
                setPauseTimer();
            }, Math.min(remaining, 2147483647));
        }
    }

    function setRefreshTimer() {
        clearTimeout(refreshTimer);
        const remaining = settings?.refreshAt - Date.now();
        if (!(remaining > 0)) return;
        refreshTimer = setTimeout(() => {
            if (settings.refreshAt > Date.now()) setRefreshTimer();
            else {
                applySettings(null);
                void refresh();
            }
        }, Math.min(remaining, 2147483647));
    }

    function applySettings(reply) {
        let incoming = reply?.mode === "local" && reply.schemaVersion === 1 && typeof reply.enabled === "boolean"
            && policy.validRules(reply.rules) ? policy.localSettings(reply) : policy.managedSettings(reply);
        if (incoming?.refreshAt != null && incoming.refreshAt <= Date.now()) {
            // A response can cross the Strict expiry in transit. Never retain its temporary restrictions.
            if (!viewer && lastExpiredDeadline !== incoming.refreshAt) {
                lastExpiredDeadline = incoming.refreshAt;
                queueMicrotask(refresh);
            }
            incoming = null;
        }
        const changed = JSON.stringify(settings) !== JSON.stringify(incoming);
        settings = incoming;
        if (changed) {
            rules = policy.effectiveRules(incoming);
            hasRules = !!rules && policy.keys.some(key => key !== "allowFromMessages" && rules[key]);
            setPauseTimer();
            setRefreshTimer();
            updateProtection();
        }
        return filterState();
    }

    function filterState() {
        if (!settings || !route) return "unavailable";
        if (!settings.enabled || !hasRules) return "off";
        return active() ? "on" : "paused";
    }

    async function refresh() {
        if (viewer) return applySettings(viewer.settings);
        const current = ++updateNumber;
        let reply;
        let requestTimer;
        try {
            reply = await Promise.race([
                browser.runtime.sendMessage({type: "settings"}),
                new Promise(resolve => { requestTimer = setTimeout(resolve, 2500); })
            ]);
        } catch {
            reply = undefined;
        } finally {
            clearTimeout(requestTimer);
        }
        if (current !== updateNumber) return;
        return applySettings(reply);
    }

    function routeChanged() {
        if (lastURL === location.href) return false;
        lastURL = location.href;
        const next = policy.instagramRoute(lastURL);
        if (messageAllowance) {
            if (messageAllowance.origin !== next?.origin || (next.path !== messageAllowance.thread
                && (messageAllowance.id !== next.reelID || !next.single))
                || (route?.kind === "reel" && next.path === messageAllowance.thread)) {
                messageAllowance = undefined;
            }
        }
        const resetOverlay = route?.kind !== next?.kind;
        route = next;
        intentionalVideos = new WeakMap();
        blockedTap = false;
        reelPlayers.clear();
        searchEntered = false;
        clearHidden();
        if (resetOverlay) {
            interstitial?.remove();
            interstitial = undefined;
        }
        updateProtection();
        void refresh();
        return true;
    }

    function addAncestors(element) {
        const immediate = element?.closest?.(candidates);
        if (!immediate) return;
        queue(immediate, false);
        const shell = element.closest(player);
        if (shell && !interstitial?.contains(shell)) queue(shell);
        const enclosingArticle = immediate.closest(article);
        if (enclosingArticle) queue(enclosingArticle, false);
        const enclosingRegion = immediate.closest(region);
        if (enclosingRegion && enclosingRegion !== immediate) queue(enclosingRegion, false);
    }

    const observer = new MutationObserver(records => {
        if (routeChanged() || !active()) return;
        updateInterstitial();
        for (const change of records) {
            if (interstitial?.contains(change.target)) continue;
            if (change.type === "characterData") {
                const parent = change.target.parentElement;
                if (parent?.closest("header, h2, h3")) addAncestors(parent);
                continue;
            }
            addAncestors(change.target);
            if (change.attributeName === "role" || change.attributeName === "href"
                || playerVisibility.has(change.attributeName) || change.attributeName === "data-media-type") queue(change.target);
            for (const node of change.addedNodes) {
                if (node.nodeType === Node.ELEMENT_NODE && node !== interstitial) queue(node);
            }
        }
        if (hidden.size && !queued) queue();
    });
    const observation = {
        attributes: true, childList: true, characterData: true, subtree: true,
        attributeFilter: ["href", "src", "aria-label", "aria-roledescription", "aria-modal", "data-media-type", "data-pagelet", "role", "autoplay",
            ...playerVisibility]
    };

    document.addEventListener("input", event => {
        if (!active() || !fromDiscovery() || !event.target.matches?.(searchInput)) return;
        const entered = !!event.target.value?.trim();
        if (entered !== searchEntered) {
            searchEntered = entered;
            queue(document.documentElement);
        }
    }, listen);

    document.addEventListener("play", event => {
        if (!active()) return;
        routeChanged();
        if (event.target === singleVideo) return;
        if (blockCurrentRoute() || messageAllowance || restrictedMedia(event.target) || event.target.closest?.(`[${marker}]`) || suppressAutoplay(event.target)) event.target.pause?.();
    }, capture);

    function noteMediaInteraction(event) {
        if (!event.isTrusted || !active() || !rules.autoplay) return;
        let video = event.target.closest?.("video");
        if (!video) {
            const button = event.target.closest?.("button, [role='button']");
            if (!button || !/^play(?: video)?$/i.test(label(button.getAttribute("aria-label") || button.textContent))) return;
            const videos = (button.closest(article) || button.closest(player) || button.parentElement)?.querySelectorAll("video");
            if (videos?.length === 1) video = videos[0];
        }
        if (video) intentionalVideos.set(video, mediaSource(video));
    }
    document.addEventListener("click", noteMediaInteraction, capture);
    document.addEventListener("pointerdown", event => {
        // Some native video controls consume the click in their user-agent shadow tree.
        if (event.target.matches?.("video[controls]")) noteMediaInteraction(event);
    }, capture);
    document.addEventListener("keydown", event => {
        if (event.key === " " || event.key === "Enter") noteMediaInteraction(event);
    }, capture);

    function messageOpener(element) {
        const anchor = element.closest?.("a[href]");
        if (anchor && destination(anchor)?.kind === "reel") return anchor;
        const button = element.closest?.(control);
        if (button && (reelLabel(button) || mediaPermalink(button)?.kind === "reel"
            || [...button.querySelectorAll("svg[aria-label], [data-media-type]")].some(reelLabel))) return button;
        const attachment = element.closest?.(mediaType);
        return reelLabel(attachment) ? attachment : null;
    }

    document.addEventListener("click", event => {
        routeChanged();
        const opener = active() && rules.directRoutes && route?.thread ? messageOpener(event.target) : null;
        if (opener && !interstitial?.contains(opener) && !opener.closest("nav, [role='navigation']")
            && !opener.hasAttribute("download")) {
            const target = mediaPermalink(opener);
            const videos = opener.matches("video") ? [opener] : opener.querySelectorAll("video");
            const source = videos.length === 1 ? playableSource(videos[0]) : null;
            const trustedPreview = source && event.isTrusted && event.button === 0
                && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
            if (rules.allowFromMessages && (!opener.target || opener.target === "_self")
                && (policy.isMessageReelClick(event, route, target) || trustedPreview)) {
                messageAllowance = {origin: route.origin, thread: route.path, id: target?.reelID, source};
                // A ready preview can be played in place without launching the host feed.
                if (messageAllowance.source) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                }
            } else {
                event.preventDefault();
                event.stopImmediatePropagation();
                // Leave the thread and its normal media usable.
                blockedTap = true;
            }
            updateInterstitial();
        }
        queueMicrotask(routeChanged);
    }, capture);

    document.addEventListener("loadedmetadata", event => {
        if (messageAllowance && event.target !== singleVideo && event.target.matches?.("video")) {
            bindSingleVideo(event.target);
            updateInterstitial();
        }
    }, capture);

    window.addEventListener("popstate", routeChanged, listen);
    window.addEventListener("hashchange", routeChanged, listen);
    window.navigation?.addEventListener("currententrychange", routeChanged, listen);
    window.addEventListener("pageshow", event => {
        if (event.persisted) {
            messageAllowance = undefined;
            blockedTap = false;
        }
        if (!routeChanged() && event.persisted) updateProtection();
        void refresh();
    }, listen);
    window.addEventListener("focus", () => { if (!document.hidden) void refresh(); }, listen);
    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) { routeChanged(); updateProtection(); void refresh(); }
    }, listen);
    if (viewer) {
        viewer.apply = payload => {
            viewer.settings = payload;
            if (lastURL !== location.href) routeChanged();
            const state = applySettings(payload);
            if (queued) {
                window.cancelAnimationFrame(frame);
                drain();
            }
            return state;
        };
        viewer.status = filterState;
        viewer.dispose = () => {
            delete document[instance];
            listeners.abort();
            observer.disconnect();
            reelPlayers.clear();
            blockedTap = false;
            for (const frame of stoppedFrames.keys()) restoreFrame(frame);
            clearTimeout(pauseTimer);
            clearTimeout(refreshTimer);
            window.cancelAnimationFrame(frame);
            clearHidden();
            interstitial?.remove();
            mark(document.documentElement, blockedMarker, false);
            settings = undefined;
        };
        viewer.apply(viewer.settings);
        return;
    }
    browser.storage.onChanged.addListener((changes, area) => {
        if (area === "local" && changes[policy.storageKey]) void refresh();
    });
    browser.runtime.onMessage?.addListener((message, sender, reply) => {
        if (message?.type !== "filterState" || sender.id !== browser.runtime.id) return false;
        refresh().then(() => reply({state: filterState()}));
        return true;
    });
    void refresh();
})();

// Both stylesheets come from this installed script. Constructed sheets work on pages that block inline styles.
function mountStyle(root, css) {
    if (typeof CSSStyleSheet === "function" && CSSStyleSheet.prototype.replaceSync && "adoptedStyleSheets" in root) {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(css);
        root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
        return () => { root.adoptedStyleSheets = root.adoptedStyleSheets.filter(item => item !== sheet); };
    }
    const style = document.createElement("style");
    style.textContent = css;
    (root.head || root).append(style);
    return () => style.remove();
}

function createPanel(actions) {
    const host = document.createElement("div");
    host.setAttribute("data-reelguard-userscript", "");
    const root = host.attachShadow({mode: "closed"});
    // Static UI markup only. Imported preferences and network results are never inserted as HTML.
    root.innerHTML = `
        <button type="button" id="shield" aria-label="ReelGuard settings" aria-haspopup="dialog"><span class="mark" aria-hidden="true"></span></button>
        <dialog aria-labelledby="title"><header>
          <span class="logo" aria-hidden="true"><span class="mark"></span></span>
          <div><h1 id="title">ReelGuard</h1><p id="status" role="status">Checking this page…</p></div>
          <button type="button" id="close" autofocus aria-label="Close settings">×</button>
        </header><div class="body">
          <div class="group">
            <label class="row"><span>Protection</span><input id="master" class="check" type="checkbox" role="switch"></label>
            <label class="row"><span>Block Reels</span><input id="reels" class="check" type="checkbox" role="switch"></label>
            <label class="row"><span>Profile</span><select id="profile">
              <option value="recommended">Recommended</option><option value="reelsOnly">Reels only</option>
              <option value="dmFocused">DM-focused</option><option value="minimalDistractions">Minimal distractions</option>
              <option value="custom">Custom</option></select></label>
          </div>
          <div class="actions"><button class="action" id="pause" type="button">Pause</button>
            <button class="action" id="advanced" type="button" aria-expanded="false" aria-controls="settings">Settings</button></div>
          <p id="notice" role="status"></p>
          <a class="out" id="newVersion" hidden target="_blank" rel="noopener noreferrer">Download update</a>
          <div id="settings" hidden>
            <details><summary>Content filters</summary><div id="rules"></div>
              <p class="note">Recognisable page labels guide these filters. Unfamiliar layouts stay visible.</p></details>
            <details><summary>Appearance and pause</summary><div class="group">
              <label class="row"><span>Glass intensity</span><select id="glass"><option value="off">Off</option><option value="subtle">Subtle</option><option value="full">Full</option></select></label>
              <label class="row"><span>Shield position</span><select id="side"><option value="right">Right</option><option value="left">Left</option></select></label>
              <label class="row"><span>Pause duration</span><select id="minutes"></select></label>
            </div></details>
            <details><summary>Updates</summary><p class="note" id="installed"></p>
              <p class="note">Checking contacts GitHub. ${RG_BUILD.asset === "ReelGuard.user.js"
                  ? "To update from a download, replace ReelGuard.user.js in your selected Userscripts folder, keep the filename and reload Instagram."
                  : "Export your settings before updating. In Orion, open Extensions, tap + and choose the new ZIP in Files. Keep one ReelGuard extension enabled and reload Instagram."}</p>
              <label class="row"><span>Check weekly</span><input id="automatic" class="check" type="checkbox" role="switch"></label>
              <button class="action" id="check" type="button">Check for updates</button>
              <p id="updateMessage" role="status"></p><a class="out" id="releases" hidden target="_blank" rel="noopener noreferrer">View releases</a></details>
            <details><summary>Backup and recovery</summary>
              <p class="note">Save shared filters to move them between ReelGuard and your browser. Browser backups also include your shield position.</p>
              <div class="actions"><button class="action" id="export" type="button">Copyable backup</button>
              <button class="action" id="nativeExport" type="button">Save shared filters</button></div>
              <label class="transfer">Settings text<textarea id="transfer" maxlength="65536" autocomplete="off" spellcheck="false"></textarea></label>
              <label class="transfer">Choose settings file<input id="importFile" type="file" accept=".json,application/json"></label>
              <div class="actions"><button class="action" id="import" type="button">Preview import</button>
              <button class="action" id="restore" type="button">Restore previous</button>
              <button class="action" id="erase" type="button">Erase settings</button></div>
              <div id="confirmation" hidden><p id="preview"></p><div class="actions">
                <button class="action" id="confirm" type="button">Confirm</button>
                <button class="action" id="cancel" type="button">Cancel</button></div></div>
            </details>
            <details><summary>Local diagnostics</summary><p class="note" id="diagnostics"></p>
              <p class="note">${RG_BUILD.asset === "ReelGuard.user.js"
                  ? "If two Safari filters are active, turn off ReelGuard’s bundled extension for this profile and reload Instagram. The native viewer still works."
                  : "Use a single ReelGuard extension in Orion. To remove it, open Extensions and uninstall ReelGuard, then reload Instagram."}</p></details>
          </div>
        </div></dialog>`;
    mountStyle(root, RG_PANEL_CSS);
    // Instagram can replace the page shell during navigation. Watch just the two
    // parent child lists so feed mutations never wake this control-placement observer.
    let body = document.body;
    body.append(host);
    const placement = new MutationObserver(() => {
        if (!document.body) return;
        if (body !== document.body) {
            body = document.body;
            observeShell();
        }
        if (host.parentNode !== body) body.append(host);
    });
    function observeShell() {
        placement.disconnect();
        placement.observe(document.documentElement, {childList: true});
        placement.observe(body, {childList: true});
    }
    observeShell();
    const $ = id => root.getElementById(id);
    const dialog = root.querySelector("dialog");
    let lastFocus;
    function open() {
        if (dialog.open) return;
        lastFocus = document.activeElement;
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
        $("close").focus();
        actions.refresh();
    }
    function close() {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
    }
    function clearPreview() {
        pending = undefined;
        $("confirmation").hidden = true;
    }
    let pending;
    function preview(title, callback) {
        pending = callback;
        $("preview").textContent = title;
        $("confirmation").hidden = false;
        $("confirm").focus();
    }
    $("shield").onclick = open;
    $("close").onclick = close;
    dialog.addEventListener("close", () => {
        clearPreview();
        if (lastFocus && document.querySelector("[data-reelguard-interstitial]")?.contains(lastFocus)) lastFocus.focus();
        else $("shield").focus();
    });
    $("confirm").onclick = () => { const apply = pending; clearPreview(); apply?.(); };
    $("cancel").onclick = clearPreview;
    $("transfer").oninput = clearPreview;
    for (const value of [1, 5, 10, 15, 30, 60]) $("minutes").add(new Option(value + " min", String(value)));
    const ruleInputs = new Map();
    for (const [group, labels] of Object.entries(globalThis.ReelGuardRules.groups)) {
        const heading = document.createElement("h2");
        heading.textContent = group;
        const list = document.createElement("div");
        list.className = "group";
        $("rules").append(heading, list);
        for (const [key, title] of Object.entries(labels)) {
            const row = document.createElement("label");
            const label = document.createElement("span");
            const input = document.createElement("input");
            input.type = "checkbox"; input.className = "check"; input.setAttribute("role", "switch");
            input.dataset.rule = key;
            row.className = "row"; label.textContent = title;
            row.append(label, input); list.append(row);
            ruleInputs.set(key, input);
            input.onchange = () => actions.change("rule", [key, input.checked]);
        }
    }
    for (const key of ["master", "reels", "automatic"]) $(key).onchange = () => actions.change(key, $(key).checked);
    for (const key of ["profile", "minutes", "glass", "side"]) $(key).onchange = () => actions.change(key, $(key).value);
    $("advanced").onclick = () => actions.change("advanced", $("settings").hidden);
    $("pause").onclick = () => actions.change("pause");
    $("check").onclick = actions.check;
    $("installed").textContent = "Installed version " + RG_BUILD.version;
    function showExport(shared) {
        clearPreview();
        $("transfer").value = actions.export(shared);
        $("transfer").focus(); $("transfer").select();
        $("notice").textContent = "Settings selected. Choose Copy to keep your backup.";
        if (shared && typeof URL.createObjectURL === "function") {
            const link = document.createElement("a");
            const url = URL.createObjectURL(new Blob([$("transfer").value], {type: "application/json"}));
            try {
                link.href = url;
                link.download = "ReelGuard-shared-filters.json";
                link.hidden = true;
                root.append(link);
                link.click();
                $("notice").textContent = "Save the JSON file or copy the selected settings text.";
            } finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000); }
        }
    }
    $("export").onclick = () => showExport(false);
    $("nativeExport").onclick = () => showExport(true);
    function previewImport() {
        const next = actions.parse($("transfer").value);
        if (next && "legacyReels" in next) {
            preview("Change Block Reels to " + (next.legacyReels ? "on" : "off") + " and keep your other choices?", () => actions.import(next));
        } else if (next) {
            const selected = Object.values(next.policy.rules).filter(Boolean).length;
            const details = ["Protection " + (next.policy.enabled ? "on" : "off"), "Reels " + (next.policy.reels ? "on" : "off"),
                selected + " filter options selected", $("profile").querySelector('option[value="' + next.profile + '"]').textContent];
            if (next.glass) details.push(next.glass + " glass");
            if ("advanced" in next) details.push(next.advanced ? "advanced mode" : "easy mode");
            if (next.minutes) details.push(next.minutes + " min pause length");
            if (next.side) details.push("shield on the " + next.side);
            preview("Apply these settings? " + details.join(", ") + ". Your current pause and update preference stay in place.",
                () => actions.import(next));
        } else { clearPreview(); $("notice").textContent = "This backup has an unsupported format or value."; }
    }
    $("import").onclick = previewImport;
    $("importFile").onchange = async () => {
        const file = $("importFile").files[0];
        clearPreview();
        if (!file) return;
        try {
            if (file.size > 65536) throw Error();
            $("transfer").value = await file.text();
            previewImport();
        } catch {
            $("transfer").value = "";
            $("notice").textContent = "Choose a readable settings file up to 64 KB.";
        } finally { $("importFile").value = ""; }
    };
    $("restore").onclick = () => preview("Restore the previously saved choices?", actions.restore);
    $("erase").onclick = () => preview("Erase your settings and backup, and use Recommended again?", () => {
        $("transfer").value = ""; actions.erase();
    });
    function render(state, message) {
        const {prefs, filtering, repair, available, backup, updateText, newVersion, installURL, releasesURL} = state;
        const advanced = prefs.advanced || repair || !available;
        host.dataset.glass = prefs.glass; host.dataset.side = prefs.side;
        $("status").textContent = {on: "Filtering on this page", off: "Filtering off", paused: "Filtering paused",
            unavailable: "Filtering unavailable"}[filtering] || "Checking this page…";
        $("master").checked = prefs.policy.enabled; $("reels").checked = prefs.policy.reels;
        $("profile").value = prefs.profile;
        $("pause").textContent = prefs.policy.pausedUntil > Date.now() ? "Resume protection" : "Pause for " + prefs.minutes + " min";
        $("advanced").textContent = advanced ? "Fewer settings" : "Settings";
        $("advanced").setAttribute("aria-expanded", String(advanced)); $("settings").hidden = !advanced;
        $("minutes").value = String(prefs.minutes); $("glass").value = prefs.glass;
        $("side").value = prefs.side; $("automatic").checked = prefs.automatic;
        $("diagnostics").textContent = "ReelGuard " + RG_BUILD.version + ". "
            + (available ? (repair ? "Saved settings need recovery." : "Extension storage available.") : "Extension storage unavailable.")
            + " " + $("status").textContent + ".";
        for (const [key, input] of ruleInputs) { input.checked = prefs.policy.rules[key]; input.disabled = repair || !available; }
        for (const key of ["master","reels","profile","pause","minutes","glass","side","automatic","export","nativeExport"]) {
            $(key).disabled = repair || !available;
        }
        $("pause").disabled ||= !prefs.policy.enabled; $("restore").disabled = !backup || !available;
        $("automatic").disabled ||= !releasesURL; $("check").disabled = !releasesURL;
        $("releases").hidden = !releasesURL;
        if (releasesURL) $("releases").href = releasesURL;
        $("updateMessage").textContent = updateText;
        $("newVersion").hidden = !newVersion;
        if (newVersion) {
            $("newVersion").textContent = "Download version " + newVersion;
            $("newVersion").href = installURL;
        }
        $("notice").textContent = message || (repair ? "Settings could not be read. Restore a backup or erase saved settings to recover."
            : !available ? "Check extension storage access and reload this tab to begin filtering." : "");
    }
    return {host, open, render, clearPreview, dispose() { placement.disconnect(); host.remove(); }};
}

(() => {
    const policy = globalThis.ReelGuardRules;
    const engine = globalThis.ReelGuardViewer;
    const key = "reelguard-browser-v1";
    const week = 7 * 24 * 60 * 60 * 1000;
    const controller = new AbortController();
    const signal = controller.signal;
    const own = (object, name) => Object.prototype.hasOwnProperty.call(object, name);
    const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
    const exact = (value, keys) => object(value) && Object.keys(value).every(k => keys.includes(k));
    const validVersion = value => typeof value === "string" && /^(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})\.(0|[1-9]\d{0,7})$/.test(value);
    function newer(version, installed) {
        const previous = installed.split(".").map(Number);
        const next = version.split(".").map(Number);
        for (let i = 0; i < 3; i++) if (next[i] !== previous[i]) return next[i] > previous[i];
        return false;
    }
    const repository = RG_BUILD.repository;
    const releasesURL = repository ? "https://github.com/" + repository + "/releases" : null;
    let updateText = repository ? "Manual checks are available." : "This local build has no published update location.";
    let pendingUpdate = false;
    let disposed = false;
    let expiryTimer;
    let serial = Promise.resolve();
    let pendingEdits = 0;
    let deferredNotice;
    let available = false;
    let repair = false;

    function fresh() {
        return {policy: policy.localSettings({rules: policy.presets.recommended}), profile: "recommended",
            glass: "subtle", side: "right", advanced: false, automatic: false, minutes: 5};
    }
    function empty() {
        return {version: 1, current: fresh(), previous: null, lastCheck: 0, latest: null};
    }
    let saved = empty();

    function validatedPrefs(raw) {
        if (!exact(raw, ["policy","profile","glass","side","advanced","automatic","minutes"]) || !object(raw.policy)
            || raw.policy.schemaVersion !== 1 || !["custom", ...Object.keys(policy.presets)].includes(raw.profile)
            || !["off","subtle","full"].includes(raw.glass) || !["left","right"].includes(raw.side)
            || typeof raw.advanced !== "boolean" || typeof raw.automatic !== "boolean"
            || ![1,5,10,15,30,60].includes(raw.minutes)) return null;
        const selected = policy.storedLocalSettings(raw.policy);
        if (!selected) return null;
        selected.rules = policy.independentRules(selected.rules);
        const profile = raw.profile === policy.profileFor(selected) ? raw.profile : "custom";
        return {...raw, policy: selected, profile};
    }
    function fromWeb(settings) {
        if (!settings) return null;
        settings.rules = policy.independentRules(settings.rules);
        return {...fresh(), policy: settings, profile: policy.profileFor(settings)};
    }
    function readRecord(raw) {
        if (raw === undefined) return empty();
        // A Safari-compatible v1 settings payload is also a valid migration source.
        if (raw?.schemaVersion === 1) {
            const current = fromWeb(policy.storedLocalSettings(raw));
            return {...empty(), current};
        }
        if (!object(raw) || raw.version !== 1) return {...empty(), current: null};
        return {version: 1, current: validatedPrefs(raw.current), previous: validatedPrefs(raw.previous),
            lastCheck: Number.isSafeInteger(raw.lastCheck) && raw.lastCheck >= 0 && raw.lastCheck <= Date.now() ? raw.lastCheck : 0,
            latest: validVersion(raw.latest) ? raw.latest : null};
    }
    function parseImport(raw) {
        if (typeof raw !== "string" || raw.length > 65536) return null;
        try {
            const value = JSON.parse(raw);
            if (value?.format === "ReelGuard browser preferences" && value.version === 1) {
                const prefs = validatedPrefs(value.preferences);
                if (!prefs) return null;
                const {automatic, ...choices} = prefs;
                return choices;
            }
            if (value?.schemaVersion === 0 && typeof value.blockReels === "boolean" && exact(value, ["schemaVersion","blockReels"])) {
                return {legacyReels: value.blockReels};
            }
            const shared = value?.format === "ReelGuard shared preferences";
            const native = value?.format === undefined && [1,2,3].includes(value?.schemaVersion)
                && typeof value.safari === "boolean" && typeof value.profile === "string";
            if (shared || native) {
                if (shared && !exact(value, ["format","schemaVersion","enabled","reels","profile","rules","glassIntensity","interfaceMode","pauseMinutes"])) return null;
                const olderApp = native && value.schemaVersion < 3;
                const mode = olderApp ? (value.interfaceMode ?? "easy") : value.interfaceMode;
                if ((shared && (value.schemaVersion !== 3 || !policy.keys.every(key => own(value.rules || {}, key))))
                    || value.native != null || !policy.validRules(value.rules)
                    || typeof value.enabled !== "boolean" || typeof value.reels !== "boolean"
                    || (native && !(olderApp && value.viewerEnabled === undefined) && typeof value.viewerEnabled !== "boolean")
                    || ![...Object.keys(policy.presets), "custom", ...(shared ? [] : ["lightweight"])].includes(value.profile)
                    || !["easy","advanced"].includes(mode) || ![1,5,10,15,30,60].includes(value.pauseMinutes)
                    || ((shared || value.glassIntensity !== undefined) && !["off","subtle","full"].includes(value.glassIntensity))) return null;
                const settings = policy.localSettings(value);
                settings.rules = policy.independentRules(settings.rules);
                const matching = policy.profileFor(settings);
                const profile = olderApp && value.profile === "recommended" && matching === "reelsOnly" ? matching : value.profile;
                return {policy: settings, profile: profile === matching ? profile : "custom",
                    ...(value.glassIntensity ? {glass: value.glassIntensity} : {}), advanced: mode === "advanced", minutes: value.pauseMinutes};
            }
            const settings = policy.settingsImport(raw);
            return settings ? {policy: settings, profile: policy.profileFor(settings)} : null;
        } catch { return null; }
    }
    function importChoices(choices) {
        return modify(({current}) => {
            const local = current || fresh();
            if (own(choices, "legacyReels")) {
                return validatedPrefs({...local, profile: local.policy.reels === choices.legacyReels ? local.profile : "custom",
                    policy: {...local.policy, reels: choices.legacyReels}});
            }
            return validatedPrefs({...local, ...choices, policy: {...choices.policy, pausedUntil: local.policy.pausedUntil}});
        }, true);
    }
    function exportText(shared) {
        const prefs = saved.current;
        if (!prefs) return "";
        const selected = {...prefs.policy, pausedUntil: null};
        const result = shared ? {
            format: "ReelGuard shared preferences", schemaVersion: 3, enabled: selected.enabled, reels: selected.reels,
            profile: prefs.profile, rules: selected.rules, glassIntensity: prefs.glass,
            interfaceMode: prefs.advanced ? "advanced" : "easy", pauseMinutes: prefs.minutes
        } : {format: "ReelGuard browser preferences", version: 1, preferences: {...prefs, automatic: false, policy: selected}};
        return JSON.stringify(result, null, 2);
    }
    const storage = installedStorage && ["getValue","setValue","deleteValue"].every(method =>
        typeof installedStorage[method] === "function") ? installedStorage : null;
    let removeStyles;
    let stylesAvailable = false;
    try {
        removeStyles = mountStyle(document, RG_ENGINE_CSS);
        // An old WebKit fallback can insert a style element that the site's CSP then rejects.
        const probe = document.createElement("span");
        probe.setAttribute("data-reelguard-hidden", "");
        document.body.append(probe);
        stylesAvailable = getComputedStyle(probe).display === "none";
        probe.remove();
    } catch { /* Keep the page accessible and report the unsupported styling environment. */ }
    const panel = createPanel({change, refresh, check: () => checkUpdate(true), parse: parseImport, export: exportText,
        import: importChoices, restore: () => modify(record => record.previous, true), erase});
    engine.openSettings = panel.open;

    function render(message) {
        if (disposed) return;
        // Do not overwrite a newer native control value while its manager write is still queued.
        if (pendingEdits) { deferredNotice = message; return; }
        clearTimeout(expiryTimer);
        const prefs = saved.current || fresh();
        const filtering = engine.apply(available && !repair && stylesAvailable ? prefs.policy : null);
        const remaining = prefs.policy.pausedUntil - Date.now();
        if (available && !repair && remaining > 0) expiryTimer = setTimeout(() => render(), remaining + 1);
        const newVersion = repository && saved.latest && newer(saved.latest, RG_BUILD.version) ? saved.latest : null;
        const installURL = newVersion ? releasesURL + "/download/v" + newVersion + "/" + RG_BUILD.asset : null;
        panel.render({prefs, filtering, available, repair, backup: !!saved.previous,
            updateText, newVersion, releasesURL, installURL}, message || (!stylesAvailable ? "Page styles could not be applied. Check extension access and reload." : ""));
    }
    async function read() {
        if (!storage) throw Error("storage");
        saved = readRecord(await storage.getValue(key));
        repair = !saved.current;
        available = true;
        return saved;
    }
    // Serialise this tab's actions. On browsers with Web Locks, same-origin tabs also
    // read the latest manager value and write their edit inside a single critical section.
    function job(work, write = false) {
        serial = serial.then(async () => {
            if (disposed) return;
            try {
                if (write && navigator.locks?.request) await navigator.locks.request(key, {signal}, work);
                else await work();
            } catch {
                available = false;
                render("Extension storage could not be accessed. Filtering is suspended. Reopen settings to retry.");
            }
        });
        return serial;
    }
    function refresh() {
        return job(async () => {
            await read();
            render();
        });
    }
    function modify(edit, recover = false) {
        pendingEdits++;
        return job(async () => {
            const record = await read();
            if (!record.current && !recover) { render(); return; }
            const next = edit(record);
            if (!next || disposed) { render(); return; }
            const previous = record.current || record.previous;
            const nextRecord = {...record, current: next, previous};
            await storage.setValue(key, nextRecord);
            saved = nextRecord; repair = false; panel.clearPreview(); render();
        }, true).finally(() => {
            if (--pendingEdits === 0) {
                const notice = deferredNotice;
                deferredNotice = undefined;
                render(notice);
            }
        });
    }
    function change(field, value) {
        return modify(({current: prefs}) => {
            let next = {...prefs, policy: {...prefs.policy, rules: {...prefs.policy.rules}}};
            switch (field) {
            case "master": next.policy.enabled = value; next.policy.pausedUntil = null; break;
            case "reels": next.policy.reels = value; next.profile = "custom"; break;
            case "rule": next.policy.rules[value[0]] = value[1]; next.profile = "custom"; break;
            case "profile":
                if (!own(policy.presets, value) && value !== "custom") return null;
                next.profile = value;
                if (value !== "custom") { next.policy.rules = {...policy.presets[value]}; next.policy.reels = true; }
                else next.advanced = true;
                break;
            case "pause": next.policy.pausedUntil = next.policy.pausedUntil > Date.now() ? null : Date.now() + next.minutes * 60000; break;
            case "minutes": next.minutes = Number(value); break;
            case "automatic": case "advanced": case "glass": case "side": next[field] = value; break;
            default: return null;
            }
            return validatedPrefs(next);
        });
    }
    function erase() {
        return job(async () => {
            if (!storage) throw Error("storage");
            await storage.deleteValue(key);
            saved = empty(); repair = false; available = true;
            panel.clearPreview(); render("Saved settings erased. Recommended is on.");
        }, true);
    }

    async function releaseCheck() {
        const abort = new AbortController();
        const stop = () => abort.abort();
        signal.addEventListener("abort", stop, {once: true});
        const timeout = setTimeout(stop, 8000);
        try {
            const response = await fetch("https://api.github.com/repos/" + repository + "/releases/latest", {
                credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal: abort.signal,
                headers: {Accept: "application/vnd.github+json"}
            });
            if (response.status === 404) return null;
            if (response.status === 403 || response.status === 429) throw Error("rate");
            if (!response.ok) throw Error("network");
            const data = await response.json();
            const version = typeof data?.tag_name === "string" && data.tag_name.startsWith("v") && data.tag_name.slice(1);
            const assetURL = releasesURL + "/download/" + data.tag_name + "/" + RG_BUILD.asset;
            const assets = Array.isArray(data.assets) ? data.assets.filter(asset => asset?.name === RG_BUILD.asset) : [];
            if (!validVersion(version) || data.draft !== false || data.prerelease !== false || assets.length !== 1
                || assets[0].state !== "uploaded" || assets[0].browser_download_url !== assetURL) {
                throw Error("invalid");
            }
            return version;
        } finally {
            clearTimeout(timeout);
            signal.removeEventListener("abort", stop);
        }
    }
    async function checkUpdate(manual) {
        if (!repository || pendingUpdate || disposed || !available || repair) return;
        pendingUpdate = true;
        let check = false;
        try {
            await job(async () => {
                const record = await read();
                if (!record.current || (!manual && (!record.current.automatic || Date.now() - record.lastCheck < week))) return;
                const next = {...record, lastCheck: Date.now()};
                await storage.setValue(key, next);
                saved = next; check = true; updateText = "Checking GitHub…"; render();
            }, true);
            if (!check || disposed) return;
            const version = await releaseCheck();
            await job(async () => {
                const record = await read();
                if (!record.current || !record.lastCheck) return;
                const next = {...record, latest: version};
                await storage.setValue(key, next); saved = next;
                updateText = version === null ? "GitHub has no public stable release for this installation."
                    : newer(version, RG_BUILD.version) ? "Version " + version + " is available." : "You have the current stable version.";
                render();
            }, true);
        } catch (error) {
            updateText = error?.message === "rate" ? "GitHub has limited checks. Try again later or view releases."
                : "The latest release could not be verified. Try again later or view releases.";
            render();
        } finally { pendingUpdate = false; }
    }
    function foreground() {
        if (!document.hidden) void refresh();
    }
    window.addEventListener("focus", foreground, {signal});
    window.addEventListener("pageshow", foreground, {signal});
    document.addEventListener("visibilitychange", foreground, {signal});
    window.addEventListener("pagehide", event => {
        if (event.persisted) return;
        disposed = true;
        delete document[instance];
        controller.abort(); clearTimeout(expiryTimer);
        engine.dispose(); removeStyles?.(); panel.dispose();
    }, {signal});
    refresh().then(() => { if (saved.current?.automatic) void checkUpdate(false); });
})();

})(typeof GM === "object" ? GM : null);
