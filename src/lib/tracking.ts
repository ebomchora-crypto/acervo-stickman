import { tracking } from "../config/offer";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    pixelId?: string;
    utmify?: unknown;
  }
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "fbclid",
  "gclid",
];

/** Lê as UTMs da URL atual e persiste em sessionStorage para não se perderem na navegação. */
export function captureUtms() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) found[key] = value;
  });
  if (Object.keys(found).length > 0) {
    sessionStorage.setItem("acervo_utms", JSON.stringify(found));
  }
}

function getStoredUtms(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem("acervo_utms") || "{}");
  } catch {
    return {};
  }
}

/** Acrescenta as UTMs capturadas a uma URL de checkout, sem sobrescrever parâmetros já presentes. */
export function appendUtmsToUrl(url: string): string {
  const utms = getStoredUtms();
  if (Object.keys(utms).length === 0) return url;
  try {
    const target = new URL(url);
    Object.entries(utms).forEach(([key, value]) => {
      if (!target.searchParams.has(key)) target.searchParams.set(key, value);
    });
    return target.toString();
  } catch {
    return url;
  }
}

let pixelLoaded = false;
const firedEvents = new Set<string>();

function loadMetaPixel() {
  if (pixelLoaded || !tracking.metaPixelId) return;
  pixelLoaded = true;
  /* eslint-disable */
  (function (f: any, b: any, e: any, v: any) {
    if (f.fbq) return;
    const n: any = (f.fbq = function (...args: any[]) {
      n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const t = b.createElement(e);
    t.async = true;
    t.src = v;
    const s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */
  window.fbq?.("init", tracking.metaPixelId);
  window.fbq?.("track", "PageView");
}

function loadUtmify() {
  if (!tracking.utmifyPixelId || document.getElementById("utmify-pixel")) return;
  const script = document.createElement("script");
  script.id = "utmify-pixel";
  script.async = true;
  script.src = `https://cdn.utmify.com.br/scripts/pixel/pixel.js`;
  script.setAttribute("data-utmify-pixel-id", tracking.utmifyPixelId);
  document.head.appendChild(script);
}

/** Inicializa Pixel/UTMify uma única vez, só se os IDs estiverem configurados. */
export function initTracking() {
  captureUtms();
  loadMetaPixel();
  loadUtmify();
}

const lastFiredAt = new Map<string, number>();

/** Dispara um evento evitando disparos duplicados dentro de uma janela curta (ex: clique duplo, StrictMode). */
export function trackOnce(dedupeKey: string, eventName: string, params?: Record<string, unknown>, windowMs = 800) {
  const last = lastFiredAt.get(dedupeKey) ?? 0;
  const now = Date.now();
  if (now - last < windowMs) return;
  lastFiredAt.set(dedupeKey, now);
  firedEvents.add(dedupeKey);
  if (tracking.metaPixelId && window.fbq) {
    window.fbq("track", eventName, params || {});
  }
}

export function trackCheckoutClick(planId: string) {
  trackOnce(`checkout-${planId}`, tracking.purchaseClickEvent, { plan: planId });
}
