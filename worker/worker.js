/**
 * VOIDTWEAKS API gateway Worker (api.voidtweaks.ru).
 *
 * The Render backend is blocked for some Russian ISPs, so the site talks to
 * this Worker instead. Only the API routes used by the site are exposed.
 *
 * Every proxied /api/* request is signed with an ECDSA P-256 key stored in
 * the VT_SIGNING_KEY secret. The backend checks that signature and trusts
 * X-VT-Ip instead of client-supplied X-Forwarded-For headers.
 */

const UPSTREAM = 'https://voidtweaks.onrender.com';
const ALLOWED_ORIGINS = new Set([
  'https://voidtweaks.ru'
]);
const API_PATHS = new Set([
  '/api/checkout',
  '/api/order',
  '/api/reviews',
  '/api/reviews/me',
  '/api/account/keys',
  '/api/account/claim',
  '/api/admin/data',
  '/api/admin/license',
  '/api/admin/reviews'
]);
// Пути для десктопного приложения: оно ходит без Origin, поэтому проверка
// Origin к ним не применяется. Ключи аккаунта защищены Bearer-токеном Supabase,
// license/check — ключом и HWID.
const APP_PATHS = new Set([
  '/api/license/check',
  '/api/account/keys'
]);
// Проверка лицензии принимает только POST; список ключей аккаунта — GET.
const APP_POST_ONLY = new Set([
  '/api/license/check'
]);
const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'POST']);
const MAX_BODY_BYTES = 16 * 1024;

let signingKeyCache = null;
let signingKeyPem = '';

function isAllowedOrigin(origin) {
  return ALLOWED_ORIGINS.has(origin);
}

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (isAllowedOrigin(origin)) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

function securityHeaders(headers = {}) {
  return {
    ...headers,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'X-Frame-Options': 'DENY',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    'Strict-Transport-Security': 'max-age=31536000'
  };
}

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status,
    headers: securityHeaders({
      ...cors,
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    })
  });
}

function toHex(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function toBase64Url(bytes) {
  let raw = '';
  for (let i = 0; i < bytes.length; i++) {
    raw += String.fromCharCode(bytes[i]);
  }
  return btoa(raw).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getSigningKey(env) {
  const pem = (env && env.VT_SIGNING_KEY) || '';
  if (!pem) throw new Error('signing_key_missing');
  if (!signingKeyCache || signingKeyPem !== pem) {
    const b64 = pem.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
    const der = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    signingKeyCache = crypto.subtle.importKey(
      'pkcs8',
      der.buffer,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['sign']
    );
    signingKeyPem = pem;
  }
  return signingKeyCache;
}

// Формат подписи должен совпадать с voidtweaks-site/request_signing.py:
// vt1\n<METHOD>\n<PATH>\n<CLIENT_IP>\n<TIMESTAMP>\n<SHA256_HEX(BODY)>
async function signingHeaders(env, method, path, clientIp, bodyBytes) {
  const key = await getSigningKey(env);
  const ts = Math.floor(Date.now() / 1000).toString();
  const bodyHash = toHex(await crypto.subtle.digest('SHA-256', bodyBytes));
  const payload = `vt1\n${method}\n${path}\n${clientIp}\n${ts}\n${bodyHash}`;
  const signature = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    key,
    new TextEncoder().encode(payload)
  );
  return { ts, sig: toBase64Url(new Uint8Array(signature)) };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      if (!isAllowedOrigin(origin)) {
        return new Response(null, { status: 403, headers: securityHeaders() });
      }
      return new Response(null, { status: 204, headers: securityHeaders(cors) });
    }

    // Warm the Render instance. The site calls this on load and before buying.
    if (url.pathname === '/') {
      if (request.method === 'GET' || request.method === 'HEAD') {
        await fetch(UPSTREAM + '/', { method: 'GET' }).catch(() => {});
      }
      return new Response('ok', {
        status: 200,
        headers: securityHeaders({
          ...cors,
          'Content-Type': 'text/plain',
          'Cache-Control': 'no-store'
        })
      });
    }

    const isAppPath = APP_PATHS.has(url.pathname);
    if (!API_PATHS.has(url.pathname) && !isAppPath) {
      return json({ error: 'not_found' }, 404, cors);
    }

    if (isAppPath) {
      if (APP_POST_ONLY.has(url.pathname) && request.method !== 'POST') {
        return json({ error: 'method_not_allowed' }, 405, cors);
      }
      if (!ALLOWED_METHODS.has(request.method)) {
        return json({ error: 'method_not_allowed' }, 405, cors);
      }
    } else {
      // API используется только сайтом: запросы с чужим Origin не пускаем.
      if (!isAllowedOrigin(origin)) {
        return json({ error: 'forbidden_origin' }, 403, cors);
      }

      if (!ALLOWED_METHODS.has(request.method)) {
        return json({ error: 'method_not_allowed' }, 405, cors);
      }
    }

    const clientIp = (request.headers.get('CF-Connecting-IP') || '').trim();
    if (!clientIp) {
      return json({ error: 'missing_client_ip' }, 400, cors);
    }

    const declaredLength = Number(request.headers.get('Content-Length') || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return json({ error: 'payload_too_large' }, 413, cors);
    }

    let bodyBytes = new Uint8Array(0);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      const buffer = await request.arrayBuffer();
      bodyBytes = new Uint8Array(buffer);
      if (bodyBytes.byteLength > MAX_BODY_BYTES) {
        return json({ error: 'payload_too_large' }, 413, cors);
      }
    }

    const headers = new Headers();
    const contentType = request.headers.get('Content-Type');
    if (contentType) headers.set('Content-Type', contentType);
    const authorization = request.headers.get('Authorization');
    if (authorization) headers.set('Authorization', authorization);
    // Передаём реальный IP клиента, иначе backend видит только IP Worker
    // и rate-limit бесполезен.
    headers.set('X-Forwarded-For', clientIp);

    let signed;
    try {
      signed = await signingHeaders(env, request.method, url.pathname, clientIp, bodyBytes);
    } catch {
      return json({ error: 'signing_failed' }, 500, cors);
    }
    headers.set('X-VT-Ts', signed.ts);
    headers.set('X-VT-Ip', clientIp);
    headers.set('X-VT-Sig', signed.sig);

    const init = { method: request.method, headers, redirect: 'manual' };
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      init.body = bodyBytes;
    }

    let res;
    try {
      res = await fetch(UPSTREAM + url.pathname + url.search, init);
    } catch {
      return json({ error: 'upstream_unreachable' }, 502, cors);
    }

    const out = new Headers(res.headers);
    for (const key of [...out.keys()]) {
      const lower = key.toLowerCase();
      if (lower.startsWith('access-control-') || lower === 'server' || lower === 'x-powered-by' || lower.startsWith('x-render-')) {
        out.delete(key);
      }
    }
    for (const [key, value] of Object.entries(cors)) out.set(key, value);
    for (const [key, value] of Object.entries(securityHeaders())) out.set(key, value);
    out.set('Cache-Control', 'no-store');

    return new Response(res.body, { status: res.status, headers: out });
  },

  // Cron Trigger: держим Render тёплым, чтобы кабинет и оплата
  // не ждали холодный старт free-тарифа.
  async scheduled(event, env, ctx) {
    ctx.waitUntil(fetch(UPSTREAM + '/', { method: 'GET' }).catch(() => {}));
  }
};
