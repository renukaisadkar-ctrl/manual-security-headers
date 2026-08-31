const http = require('http');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;

const securityHeaders = {
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=(), payment=()',
  'X-XSS-Protection': '0',
  'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin'
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (url.pathname === '/health') {
    res.writeHead(200, {
      ...securityHeaders,
      'Content-Type': 'application/json; charset=utf-8'
    });
    res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
    return;
  }

  res.writeHead(200, {
    ...securityHeaders,
    'Content-Type': 'text/html; charset=utf-8'
  });

  const html = `<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Simple Notes App</title>
      </head>
      <body>
        <main>
          <h1>Simple Notes App</h1>
          <p>Security headers are configured manually at the HTTP layer.</p>
        </main>
      </body>
    </html>`;

  res.end(html);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Simple Notes App listening on http://0.0.0.0:${PORT}`);
});
