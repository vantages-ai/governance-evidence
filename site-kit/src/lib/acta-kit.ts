/**
 * site-kit/src/lib/acta-kit.ts
 * Zero-dependency Web Crypto & EmDash Site Kit helpers for vantages-governance-evidence.
 * Uses zero @vos/* private workspace imports so any standalone clone builds cleanly.
 */

export const ACTA_PUBLISHER_DID = "did:plc:vantagesacta2026ssot" as const;

export const ACTA_PUBLIC_STORE_PLUGIN_SLUG = "acta-seals" as const;

export const ACTA_HOSTED_CHAMBER_ADAPTER_SLUGS = [
  "acta-radar",
  "acta-remix",
  "acta-calculators",
  "acta-steward",
] as const;

export const ACTA_REGISTRY_PLUGIN_SLUGS = [
  "acta-seals",
  "acta-radar",
  "acta-remix",
  "acta-calculators",
  "acta-steward",
] as const;

export type ActaRegistryPluginSlug = (typeof ACTA_REGISTRY_PLUGIN_SLUGS)[number];

export interface ActaSigilDisplayRecord {
  readonly appId: string;
  readonly sigilId: string;
  readonly title: string;
  readonly sealStatus: "SEALED_ACTIVE" | "VOIDED_ON_DRIFT" | "PENDING_ART14_APPROVAL" | "DRAFT_UNSEALED";
  readonly gbomSha256: string;
  readonly riskTier: string;
  readonly checksSevenOfSeven: boolean;
  readonly verifyUrl?: string;
}

export const ACTA_EDITION_TIERS = [
  {
    id: "starter-oss",
    name: "Starter Open-Source Site Kit",
    priceEur: 0,
    creditsIncluded: 100,
    summary: "Clone site-kit + @vantages/acta-seals (Acta Gate) + schemas + checks 7/7 CI action with up to 3 demo rows and 100 trial /scan credits.",
  },
  {
    id: "evidence-review-48h",
    name: "48h Evidence Review",
    priceEur: 850,
    creditsIncluded: 8500,
    summary: "Bounded Evidence Chamber dossier and guided EU AI Act Art. 14 review.",
  },
  {
    id: "chamber-pilot-90d",
    name: "Chamber 90d Pilot",
    priceEur: 2485,
    creditsIncluded: 24850,
    summary: "Isolated subsidiary Chamber with continuous VOIDED_ON_DRIFT interlock.",
  },
  {
    id: "enterprise-pro",
    name: "Enterprise Pro Clearinghouse",
    priceEur: 4985,
    creditsIncluded: 49850,
    summary: "Dedicated D1 corpus hydration (emsk_ent_*), multi-chamber federation, and counter-sealing.",
  },
] as const;

const BASE32_RFC4648_LOWER = "abcdefghijklmnopqrstuvwxyz234567";

/**
 * Computes the deterministic EmDash Registry ID (`r_<16base32>`) from a publisher DID and slug.
 * Matches VOS SSoT (`SHA-256("${did}\\n${slug}")`, first 10 bytes encoded as 16 lowercase base32 chars).
 */
export async function resolveDeterministicRegistryId(
  packageSlug: string,
  publisherDid: string = ACTA_PUBLISHER_DID
): Promise<string> {
  const cleanSlug = String(packageSlug || "")
    .trim()
    .replace(/^@vantages\//, "")
    .toLowerCase();
  const encoder = new TextEncoder();
  const digest = await crypto.subtle.digest(
    "SHA-256",
    encoder.encode(`${publisherDid}\n${cleanSlug}`)
  );
  const bytes = new Uint8Array(digest);
  let bits = 0;
  let value = 0;
  let out = "";
  for (let i = 0; i < 10 && out.length < 16; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5 && out.length < 16) {
      out += BASE32_RFC4648_LOWER[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  return `r_${out}`;
}

export const STATIC_ACTA_REGISTRY_IDS: Readonly<Record<ActaRegistryPluginSlug, string>> = {
  "acta-seals": "r_wrlaqngqttpwu6wv",
  "acta-radar": "r_sp75zncsdaea6rh5",
  "acta-remix": "r_7l2mfthp4fus7pnx",
  "acta-calculators": "r_ent2fncidz5hik4m",
  "acta-steward": "r_ieznhgeueemaotfd",
};

export function resolveHalftoneSeedDots(appId: string, count = 24): Array<{ cx: number; cy: number; r: number; o: number }> {
  let hash = 2166136261;
  for (let i = 0; i < appId.length; i++) {
    hash ^= appId.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  const dots: Array<{ cx: number; cy: number; r: number; o: number }> = [];
  for (let idx = 0; idx < count; idx++) {
    hash = Math.imul(hash ^ (idx + 7), 16777619) >>> 0;
    const col = idx % 6;
    const row = Math.floor(idx / 6);
    const cx = 10 + col * 16;
    const cy = 10 + row * 16;
    const r = 1.4 + ((hash & 7) * 0.45);
    const o = 0.35 + (((hash >>> 3) & 7) * 0.08);
    dots.push({ cx, cy, r: Number(r.toFixed(2)), o: Number(Math.min(1, o).toFixed(2)) });
  }
  return dots;
}

export async function fetchReadOnlyGovernanceCatalog(
  baseUrl = "https://vantages.app",
  collection: "listings" | "sigils" | "atlas" = "sigils"
): Promise<{ ok: boolean; items: unknown[]; source: string }> {
  const cleanBase = sanitizeSafeHref(baseUrl, "https://vantages.app").replace(/\/+$/, "");
  if (!cleanBase.startsWith("http://") && !cleanBase.startsWith("https://")) {
    return { ok: false, items: [], source: "invalid_base_url" };
  }
  try {
    const signal =
      typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
        ? AbortSignal.timeout(8000)
        : undefined;
    const res = await fetch(`${cleanBase}/api/read/${collection}?limit=12`, {
      headers: { Accept: "application/json" },
      signal,
    });
    if (!res.ok) {
      return { ok: false, items: [], source: `http_${res.status}` };
    }
    const body = (await res.json()) as { items?: unknown[]; data?: unknown[] };
    const items = Array.isArray(body.items) ? body.items : Array.isArray(body.data) ? body.data : [];
    return { ok: true, items, source: `${cleanBase}/api/read/${collection}` };
  } catch {
    return { ok: false, items: [], source: "offline_seed_fallback" };
  }
}

export function sanitizeSafeKitSlug(raw: unknown, fallback = "vos-acta-execution-mcp"): string {
  const clean = String(raw ?? "").trim();
  if (/^[a-z0-9][a-z0-9._-]{0,127}$/i.test(clean)) {
    return clean;
  }
  return fallback;
}

export function sanitizeSafeHref(rawUrl: unknown, fallback = "#"): string {
  const trimmed = String(rawUrl ?? "").trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // Block javascript:, data:, vbscript:, and malformed URLs.
  }
  return fallback;
}

export function buildEnterpriseSeedUpgradeHint(hasLicenseKey: boolean): string {
  return hasLicenseKey
    ? "Enterprise Pro corpus key detected (emsk_ent_*). Hydrate 2,776+ AI listings via /_emdash/api/plugins/r_wrlaqngqttpwu6wv/settings."
    : "Starter open-source seed active (<= 3 demo rows). Connect an Enterprise key in /governance or deploy with build.emdashcms.com.";
}

export interface ActaApiResult {
  readonly ok: boolean;
  readonly data?: unknown;
  readonly error?: {
    readonly code?: string;
    readonly message?: string;
  };
}

export const resolvedIdCache = new Map<string, string>();

export async function isRouteMissing(response: Response): Promise<boolean> {
  if (response.status !== 404) return false;
  const body = (await response.clone().json().catch(() => null)) as {
    error?: string | { code?: string; message?: string };
  } | null;
  if (body?.error === "PLUGIN_SUBROUTE_NOT_FOUND") return true;
  const errObj = typeof body?.error === "object" && body?.error ? body.error : null;
  if (errObj?.code === "NOT_FOUND") return true;
  return /route not found/i.test(String(errObj?.message ?? ""));
}

export async function resolvePluginCandidates(pluginSlug: string): Promise<string[]> {
  const cleanSlug = sanitizeSafeKitSlug(String(pluginSlug || "").replace(/^@vantages\//, ""), "");
  if (!cleanSlug) return [];
  if (/^r_[a-z2-7]{16}$/i.test(cleanSlug)) {
    return [cleanSlug.toLowerCase()];
  }
  const deterministicId = globalThis.crypto?.subtle
    ? await resolveDeterministicRegistryId(cleanSlug)
    : STATIC_ACTA_REGISTRY_IDS[cleanSlug as ActaRegistryPluginSlug];
  return deterministicId && deterministicId !== cleanSlug
    ? [deterministicId, cleanSlug]
    : [cleanSlug];
}

function normalizeSafeRoutePath(routePath: string): string {
  const clean = String(routePath || "").trim().replace(/^\/+/, "");
  if (!clean || clean.includes("..") || !/^[a-z0-9/_-]+$/i.test(clean)) {
    throw new Error("INVALID_ACTA_PLUGIN_ROUTE_PATH");
  }
  return clean;
}

/** Browser-side fetch to `/_emdash/api/plugins/<id>/<route>`, resolving r_* ID first. */
export async function actaPluginFetch(
  pluginSlug: string,
  routePath: string,
  init: RequestInit = {}
): Promise<Response> {
  if (typeof window === "undefined") {
    return new Response(null, {
      status: 503,
      statusText: "SSR pages must call callActaPluginRoute(Astro.locals, ...)",
    });
  }
  const safeRoute = normalizeSafeRoutePath(routePath);
  const cacheKey = sanitizeSafeKitSlug(String(pluginSlug || "").replace(/^@vantages\//, ""), "");
  let bufferedBody = init.body;
  if (bufferedBody && typeof ReadableStream !== "undefined" && bufferedBody instanceof ReadableStream) {
    bufferedBody = await new Response(bufferedBody).arrayBuffer();
  }
  const makeInit = (): RequestInit => ({
    ...init,
    body: bufferedBody,
    signal:
      init.signal ??
      (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
        ? AbortSignal.timeout(8000)
        : undefined),
  });

  if (cacheKey) {
    const known = resolvedIdCache.get(cacheKey);
    if (known) {
      try {
        const res = await fetch(`/_emdash/api/plugins/${encodeURIComponent(known)}/${safeRoute}`, makeInit());
        if (!(await isRouteMissing(res))) return res;
        resolvedIdCache.delete(cacheKey);
      } catch {
        resolvedIdCache.delete(cacheKey);
      }
    }
  }
  let lastRes: Response | null = null;
  for (const candidateId of await resolvePluginCandidates(pluginSlug)) {
    try {
      const candidateRes = await fetch(
        `/_emdash/api/plugins/${encodeURIComponent(candidateId)}/${safeRoute}`,
        makeInit()
      );
      if (!(await isRouteMissing(candidateRes))) {
        if (cacheKey) resolvedIdCache.set(cacheKey, candidateId);
        return candidateRes;
      }
      lastRes = candidateRes;
    } catch (err) {
      lastRes = new Response(
        JSON.stringify({
          ok: false,
          error: {
            code: "UPSTREAM_FETCH_ERROR",
            message: err instanceof Error ? err.message : "Network error",
          },
        }),
        { status: 502, headers: { "Content-Type": "application/json; charset=utf-8" } }
      );
    }
  }
  return (
    lastRes ??
    new Response(JSON.stringify({ ok: false, error: { code: "PLUGIN_NOT_INSTALLED", message: `Missing ${pluginSlug}` } }), {
      status: 404,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    })
  );
}

type PluginRouteHandlerFn = (ctx: { method: string; input?: unknown }) => Promise<unknown>;
type LocalsHandlerResolverFn = (
  locals: unknown,
  pluginId: string,
  routePath: string
) => Promise<PluginRouteHandlerFn | null | undefined> | PluginRouteHandlerFn | null | undefined;
type NativeEmDashPublicRouteFn = (
  pluginId: string,
  method: string,
  routePath: string,
  request: Request
) => Promise<Response | ActaApiResult>;

/** SSR in-process route invocation inside Cloudflare Worker subrequest budget. */
export async function callActaPluginRoute(
  locals: unknown,
  pluginSlug: string,
  routePath: string,
  method: "GET" | "POST" = "GET",
  body?: unknown
): Promise<ActaApiResult> {
  const safeRoute = normalizeSafeRoutePath(routePath);
  const rec = (locals && typeof locals === "object" ? locals : {}) as {
    handlePublicPluginApiRoute?: NativeEmDashPublicRouteFn;
    getPublicPluginApiRouteHandler?: LocalsHandlerResolverFn;
    emdash?: {
      handlePublicPluginApiRoute?: NativeEmDashPublicRouteFn;
      getPublicPluginApiRouteHandler?: LocalsHandlerResolverFn;
    };
    runtime?: {
      handlePublicPluginApiRoute?: NativeEmDashPublicRouteFn;
      getPublicPluginApiRouteHandler?: LocalsHandlerResolverFn;
    };
  };

  const nativeDispatch =
    rec.emdash?.handlePublicPluginApiRoute ??
    rec.handlePublicPluginApiRoute ??
    rec.runtime?.handlePublicPluginApiRoute;
  if (typeof nativeDispatch === "function") {
    const serializedBody =
      body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body);
    const owner = rec.emdash ?? (rec.handlePublicPluginApiRoute ? rec : rec.runtime);
    for (const candidateId of await resolvePluginCandidates(pluginSlug)) {
      const req = new Request(
        `https://vantages.app/_emdash/api/plugins/${encodeURIComponent(candidateId)}/${safeRoute}`,
        {
          method,
          headers:
            serializedBody !== undefined
              ? { "Content-Type": "application/json", Accept: "application/json" }
              : { Accept: "application/json" },
          body: method === "GET" || method === "HEAD" ? undefined : serializedBody,
        }
      );
      const res = await nativeDispatch.call(owner, candidateId, method, safeRoute, req);
      if (res instanceof Response) {
        if (await isRouteMissing(res)) continue;
        const parsed = (await res.json().catch(() => null)) as ActaApiResult | null;
        return parsed && typeof parsed === "object" ? parsed : { ok: res.ok };
      }
      if (res && typeof res === "object") {
        return res;
      }
    }
  }

  const resolver: LocalsHandlerResolverFn | undefined =
    rec.getPublicPluginApiRouteHandler ??
    rec.emdash?.getPublicPluginApiRouteHandler ??
    rec.runtime?.getPublicPluginApiRouteHandler;

  if (typeof resolver === "function") {
    for (const candidateId of await resolvePluginCandidates(pluginSlug)) {
      const handler = await resolver(locals, candidateId, safeRoute);
      if (!handler) continue;
      return (await handler({ method, input: body })) as ActaApiResult;
    }
  }
  return { ok: false, error: { code: "PLUGIN_NOT_INSTALLED", message: `Missing ${pluginSlug}` } };
}
