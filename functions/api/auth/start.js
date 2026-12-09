// POST /api/auth/start  { phone }
// Planned: normalize phone, create a 6-digit code, store its hash in login_codes
// (10-minute expiry), and text it through the SMS provider.
// Always answer the same way whether or not the number has an account.
import { notReady } from "../_shared.js";

export const onRequestPost = () => notReady();
