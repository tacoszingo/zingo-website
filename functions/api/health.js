// GET /api/health: quick check that Functions are deployed.
import { json, portalOn } from "./_shared.js";

export const onRequestGet = ({ env }) =>
  json({ ok: true, portal: portalOn(env), db: Boolean(env.DB) });
