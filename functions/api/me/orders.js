// GET /api/me/orders: the customer's past online orders.
// Planned source: Toast orders API (read-only), matched by phone number,
// only if Toast approves API access that includes guest contact data.
import { notReady } from "../_shared.js";

export const onRequestGet = () => notReady();
