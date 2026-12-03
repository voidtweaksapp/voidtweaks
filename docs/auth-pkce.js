/* PKCE for Supabase auth: OAuth, signup confirmation and password recovery.
   Access tokens are never accepted from the URL hash. */
(function () {
  'use strict';
  var STORE = 'vt-pkce';
  var TTL = 30 * 60 * 1000;

  function b64url(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function random(n) {
    var a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return b64url(a);
  }
  function sha256(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return b64url(new Uint8Array(buf));
    });
  }
  function cleanUrl() {
    try {
      var u = new URL(location.href);
      ['code', 'error', 'error_description', 'error_code', 'flow_id'].forEach(function (k) {
        u.searchParams.delete(k);
      });
      history.replaceState(null, '', u.pathname + (u.search || '') + u.hash);
    } catch (e) {}
  }
  function save(kind, verifier) {
    try {
      localStorage.setItem(STORE, JSON.stringify({ v: verifier, t: Date.now(), k: kind }));
    } catch (e) {}
  }
  function take() {
    try {
      var raw = localStorage.getItem(STORE);
      localStorage.removeItem(STORE);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  window.vtPkce = {
    prepare: function (kind) {
      var verifier = random(48);
      save(kind, verifier);
      return sha256(verifier).then(function (challenge) {
        return { challenge: challenge, method: 's256' };
      });
    },
    clear: function () {
      try { localStorage.removeItem(STORE); } catch (e) {}
    },
    start: function (sbUrl, provider, redirectTo) {
      return window.vtPkce.prepare('oauth').then(function (p) {
        return sbUrl + '/auth/v1/authorize?provider=' + encodeURIComponent(provider) +
          '&redirect_to=' + encodeURIComponent(redirectTo) +
          '&code_challenge=' + encodeURIComponent(p.challenge) +
          '&code_challenge_method=' + p.method;
      });
    },
    callback: function (sbUrl, apiKey) {
      var q = null;
      try { q = new URLSearchParams(location.search); } catch (e) {}
      var code = (q && q.get('code')) || '';
      if (!code) {
        var err = (q && (q.get('error_description') || q.get('error'))) || '';
        if (err) {
          cleanUrl();
          return Promise.resolve({ session: null, kind: null, hadCode: true, error: err });
        }
        return Promise.resolve({ session: null, kind: null, hadCode: false, error: null });
      }
      cleanUrl();
      var state = take();
      if (!state || !state.v || Date.now() - (state.t || 0) > TTL) {
        return Promise.resolve({ session: null, kind: state && state.k, hadCode: true, error: 'missing_verifier' });
      }
      return fetch(sbUrl + '/auth/v1/token?grant_type=pkce', {
        method: 'POST',
        headers: { 'apikey': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ auth_code: code, code_verifier: state.v })
      }).then(function (res) {
        return res.json().catch(function () { return null; }).then(function (data) {
          if (!res.ok || !data || !data.access_token) {
            return {
              session: null,
              kind: state.k,
              hadCode: true,
              error: (data && (data.error_description || data.msg || data.error)) || ('HTTP ' + res.status)
            };
          }
          return { session: data, kind: state.k, hadCode: true, error: null };
        });
      }).catch(function (e) {
        return { session: null, kind: state.k, hadCode: true, error: String((e && e.message) || e || 'network') };
      });
    }
  };
})();
