// Runs before every /api/* request.
// Blocks portal endpoints while PORTAL_ENABLED is not "true". /api/health always answers.
import { notReady, portalOn } from "./_shared.js";

export const onRequest = async ({ request, env, next }) => {
  const path = new URL(request.url).pathname;
  if (path !== "/api/health" && !portalOn(env)) return notReady();
  // TODO (portal build): rate limiting per IP/phone, and same-origin check for POSTs.
  return next();
};
