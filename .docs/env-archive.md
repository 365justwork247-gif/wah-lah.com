# Archived Environment Variables

These names were found in templates, legacy modules, disabled integrations, or operational scripts but are not part of the live WAH-LAH runtime configuration. They are recorded here so an old deployment can be audited before removal.

## Removed integrations

- `WHATSAPP_ENABLED`, `WHATSAPP_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_PHONE_ID`: WhatsApp router and queue support removed.
- `SUGAR_SWEEPS_USERNAME`, `SUGAR_SWEEPS_PASSWORD`, `SUGAR_SWEEPS_URL`, `SUGAR_SWEEPS_SESSION`: dedicated Sugar Sweeps bridge removed. The distributor hub registry still contains a legacy `sugar_sweeps` hub label/default for existing records; that is an application data concern, not a credential source.
- `OPENROUTER_API_KEY`, `OPENROUTER_API_URL`, `OPENROUTER_MODEL`: legacy Telegram patch-worker configuration removed.
- `OPENAI_API_KEY`, `OPENAI_MODEL`: not used as the primary provider; OpenAI may be configured only through the `GENIE_FALLBACK_*` variables.
- `VENICE_API_KEY`, `VENICE_MODEL`, `OLLAMA_BASE_URL`, `OLLAMA_MODEL`, `EMERGENT_LLM_KEY`: duplicate or legacy Genie provider configuration removed.
- `STRIPE_API_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`: Stripe code and readiness checks removed; payments are BTCPay/crypto based.

## Replaced aliases

- `MONGO_URL`, `MONGO_URI`: use `MONGODB_URI`.
- `JWT_SECRET_KEY`: use `JWT_SECRET`.
- `BTCPAY_API_URL`, `BTCPAY_API_KEY`: the live payout code reads `BTC_GATEWAY_API_URL` and `BTC_GATEWAY_API_KEY`.
- `BTCPAY_WEBHOOK_SECRET`: the platform configuration points to `BTC_WEBHOOK_SECRET`.
- `GENIE_ADMIN_EMAIL`, `GENIE_ADMIN_PASSWORD`, `GENIE_JWT_SECRET`: these belonged to the retired standalone `genie-sidekick` app; use the core admin/JWT variables for this app.

## Not runtime reads in the deployed image

- `CARD_PAYMENT_TAG`, `CRYPTO_WALLET_ADDRESS`, `LIGHTNING_ADDRESS`, `BTC_GATEWAY_TYPE`: stale template-only payment settings.
- `FIREBASE_PROJECT_ID` and `*_AGENT_USER` / `*_AGENT_PASS`: the Firebase helper and disabled platform configuration are not imported by `backend/server.py`. Keep them only if platform middleware is intentionally re-enabled.
- `BRIDGE_BUILD_CMD`, `BRIDGE_TEST_CMD`, `BRIDGE_POLL_INTERVAL`, `GITHUB_REPO`: worker/developer controls, not application deployment secrets.
- `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_ZONE_ID`, `RENDER_API_KEY`, `RENDER_SERVICE_ID`: not read by the deployed backend; only `CLOUDFLARE_API_TOKEN` is used by Boss Genie DNS tools.
- `FRONTEND_DIR`: stale template-only setting; the root Docker image serves the backend and the frontend is deployed separately.
- `FLAG_CACHE_TTL_SECONDS`: live optional operational setting; it remains in `.env.example` and is listed here only to distinguish it from secrets removed from older templates.
