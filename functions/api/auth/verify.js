// POST /api/auth/verify  { phone, code }
// Planned: check the code hash and expiry, limit attempts, create the customer if new,
// create a session, and set an HttpOnly, Secure, SameSite=Lax cookie.
import { notReady } from "../_shared.js";

export const onRequestPost = () => notReady();
