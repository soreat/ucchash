const CACHE_PREFIX = "neon-batches-";
const CACHE_VERSION = CACHE_PREFIX + "v1";
const CORE_CACHE = `${CACHE_VERSION}-core`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const VENDOR = ["./vendor/marked.umd.js", "./vendor/katex/katex.min.js", "./vendor/katex/katex.min.css", "./vendor/katex/auto-render.min.js", "./vendor/katex/fonts/KaTeX_AMS-Regular.woff2", "./vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2", "./vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2", "./vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2", "./vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2", "./vendor/katex/fonts/KaTeX_Main-Bold.woff2", "./vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2", "./vendor/katex/fonts/KaTeX_Main-Italic.woff2", "./vendor/katex/fonts/KaTeX_Main-Regular.woff2", "./vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2", "./vendor/katex/fonts/KaTeX_Math-Italic.woff2", "./vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2", "./vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2", "./vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2", "./vendor/katex/fonts/KaTeX_Script-Regular.woff2", "./vendor/katex/fonts/KaTeX_Size1-Regular.woff2", "./vendor/katex/fonts/KaTeX_Size2-Regular.woff2", "./vendor/katex/fonts/KaTeX_Size3-Regular.woff2", "./vendor/katex/fonts/KaTeX_Size4-Regular.woff2", "./vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2"];
const CORE_ASSETS = [
    "./",
    "./index.html",
    "./curriculum.json",
    "./manifest.json",
    "./icon.svg",
    ...VENDOR,
    "./fonts/Hind%20Siliguri%20Regular.woff2",
    "./fonts/Hind%20Siliguri%20Medium.woff2",
    "./fonts/Hind%20Siliguri%20SemiBold.woff2",
    "./fonts/Hind%20Siliguri%20Bold.woff2",
];

// Install: pre-cache app shell & local fonts resiliently (one missing file won't abort install)
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CORE_CACHE)
            .then((cache) =>
                Promise.allSettled(
                    CORE_ASSETS.map((url) =>
                        cache.add(new Request(url, { cache: "reload" })),
                    ),
                ),
            )
            .then(() => self.skipWaiting()),
    );
});

// Activate: remove outdated caches from older versions
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter(
                            (key) => key.startsWith(CACHE_PREFIX) && key !== CORE_CACHE && key !== RUNTIME_CACHE,
                        )
                        .map((key) => caches.delete(key)),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

// Helper: cache only valid HTTP 200 or opaque CDN responses (never cache 404s)
function isCacheableResponse(response) {
    return (
        response &&
        (response.status === 200 || response.type === "opaque")
    );
}

// Strategy 1: Network-First (HTML, curriculum.json, Markdown chapters)
async function networkFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    try {
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.ok) {
            cache.put(request, networkResponse.clone());
        }
        return networkResponse;
    } catch {
        const cached = await cache.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
            const shell = await caches.match("./index.html");
            if (shell) return shell;
        }
        throw new Error("Offline and resource not cached.");
    }
}

// Strategy 2: Cache-First (Fonts, KaTeX, TikZJax WebAssembly & TeX core files)
async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached) return cached;

    const networkResponse = await fetch(request);
    if (isCacheableResponse(networkResponse)) {
        cache.put(request, networkResponse.clone());
    }
    return networkResponse;
}

// Strategy 3: Stale-While-Revalidate (Images & unpinned CDN scripts)
async function staleWhileRevalidate(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    const networkPromise = fetch(request)
        .then((networkResponse) => {
            if (isCacheableResponse(networkResponse)) {
                cache.put(request, networkResponse.clone());
            }
            return networkResponse;
        })
        .catch(() => null);

    return cached || (await networkPromise);
}

self.addEventListener("fetch", (event) => {
    const { request } = event;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.protocol !== "http:" && url.protocol !== "https:") return;

    const isSameOrigin = url.origin === self.location.origin;
    const pathname = url.pathname.toLowerCase();

    // 1. HTML pages, Markdown notes, and curriculum.json -> Network-First
    if (
        request.mode === "navigate" ||
        (isSameOrigin &&
            (pathname.endsWith(".md") ||
                pathname.endsWith("/curriculum.json") ||
                pathname.endsWith(".html")))
    ) {
        event.respondWith(networkFirst(request, RUNTIME_CACHE));
        return;
    }

    // 2. Local fonts & pinned KaTeX / TikZJax CDN files -> Cache-First
    const isPinnedCdn =
        url.hostname === "cdn.jsdelivr.net" &&
        (url.pathname.includes("katex@") ||
            url.pathname.includes("@rod2ik/tikzjax@"));

    if (
        (isSameOrigin && (pathname.endsWith(".woff2") || pathname.includes("/vendor/"))) ||
        isPinnedCdn ||
        pathname.endsWith(".wasm") ||
        pathname.endsWith(".gz")
    ) {
        event.respondWith(cacheFirst(request, RUNTIME_CACHE));
        return;
    }

    // 3. Chapter images, manifest, Tailwind/Marked CDN -> Stale-While-Revalidate
    if (
        isSameOrigin ||
        url.hostname === "cdn.jsdelivr.net" ||
        url.hostname === "cdn.tailwindcss.com"
    ) {
        event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE));
    }
});