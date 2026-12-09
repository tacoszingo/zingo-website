// Shared helpers for the portal API (Cloudflare Pages Functions).
export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });

// Every stub returns this until the portal is built and switched on.
export const notReady = () => json({ ok: false, error: "portal_not_available" }, 503);

export const portalOn = (env) => String(env.PORTAL_ENABLED).toLowerCase() === "true";
