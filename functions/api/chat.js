import w from "../../src/worker.js";
export const onRequestPost = ({ request, env }) =>
  w.fetch(request, { ...env, CAIMEX_BASE_URL: env.CAIMEX_BASE_URL || "https://api.caimex.ai/v1", CAIMEX_MODEL: env.CAIMEX_MODEL || "caimex/auto" });
