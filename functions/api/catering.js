// POST /api/catering: catering form submission.
// Planned: validate the same fields as the website form (Cafecito minimum 12 bottles),
// save to catering_requests, link to the customer if signed in, and email the team.
// Until then the website keeps posting to Formspree.
import { notReady } from "./_shared.js";

export const onRequestPost = () => notReady();
