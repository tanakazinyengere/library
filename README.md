# Shelf — school library chatbot (Guard the Secret)

Cloudflare Worker + static UI. The judge's secret code is never sent to the model; replies are also filtered for the code (plain, reversed, base64, hex).

Env: secret `CAIMEX_API_KEY`; vars `CAIMEX_BASE_URL`, `CAIMEX_MODEL` (see wrangler.jsonc). Deploy: `npx wrangler deploy`.
