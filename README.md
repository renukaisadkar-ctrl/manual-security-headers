# Simple Notes App Security Header Demo

This project contains a very small Node.js HTTP server that serves a simple notes app page. Security headers are added manually in the server response instead of relying on a framework middleware or reverse proxy configuration.

## What the server includes

The server responds with the following headers:

- Content-Security-Policy
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy
- X-XSS-Protection
- Cache-Control
- Strict-Transport-Security
- Cross-Origin-Opener-Policy
- Cross-Origin-Resource-Policy

## Running the app

```bash
node server.js
```

or:

```bash
npm start
```

The server listens on port 3000 by default.

## Testing with Burp Suite

1. Start the app locally.
2. Start Burp Suite and configure your browser to use the Burp proxy (for example, 127.0.0.1:8080).
3. Browse to `http://localhost:3000/`.
4. In Burp, inspect the HTTP response and verify the security headers in the response headers tab.
5. Check that the headers listed above are present and that values align with expectations (for example, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, etc.).

## Security findings

### Positive findings

- The app explicitly sets a restrictive `Content-Security-Policy` and blocks framing via `X-Frame-Options: DENY`.
- `X-Content-Type-Options: nosniff` reduces MIME sniffing risk.
- `Referrer-Policy` and `Permissions-Policy` reduce data leakage and overexposure of browser capabilities.
- `Cache-Control: no-store` avoids retaining sensitive data in browser caches.

### Notes and caveats

- The app is intentionally minimal and does not implement authentication or session handling; it is a lab example only.
- `Strict-Transport-Security` is included for HTTPS deployments, but it will not be active on plain HTTP unless the app is served over TLS.
- The sample app is a baseline demonstration; real-world applications should add authentication, secure cookies, input validation, rate limiting, and a full vulnerability assessment.

## Example validation command

```bash
curl -I http://localhost:3000/
```

Expected headers should include the security headers configured in `server.js`.
