# VOIDTWEAKS API relay

Cloudflare Worker that proxies the site's API requests to Render and signs them
with an ECDSA P-256 key:

```
site -> api.voidtweaks.ru (Worker) -> voidtweaks.onrender.com
```

Only the routes used by the site are proxied (`/api/checkout`, `/api/order`,
`/api/reviews`, `/api/reviews/me`, `/api/account/keys`, `/api/account/claim`,
`/api/admin/data`, `/api/admin/license`, `/api/admin/reviews`). `GET /` wakes
the Render instance and is used by the site as a pre-warm request. Other paths
return 404, so the Worker cannot be used as an open proxy.

Desktop clients have no `Origin` header, so two account routes are exposed
separately: `POST /api/license/check` and `GET /api/account/keys`. The backend
rate-limits license checks per client IP, and the keys route still requires the
user's Supabase access token.

Each proxied request is signed with the P-256 key from the `VT_SIGNING_KEY`
secret (`X-VT-Ts`, `X-VT-Ip`, `X-VT-Sig`); the backend verifies it with the
public key in `voidtweaks-site/request_signing.py` and rejects unsigned
requests with 403.

## Deploy

```powershell
cd worker
npx wrangler secret put VT_SIGNING_KEY   # один раз: приватный ключ PKCS#8 PEM
npx wrangler deploy
```

The Worker is served at `https://api.voidtweaks.ru` (custom domain).

## CORS

Allowed origin: `https://voidtweaks.ru`. Requests from other origins get 403.
