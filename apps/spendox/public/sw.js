const offline = new Response("<!doctype html><html lang='en'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>SpendoX offline</title><body><main><h1>You’re offline</h1><p>Reconnect to view and edit your SpendoX ledger.</p><a href='/'>Try again</a></main></body></html>", {
  headers: { "Content-Type": "text/html; charset=utf-8" },
});

self.addEventListener("fetch", event => {
  if (event.request.mode === "navigate" && event.request.method === "GET") {
    event.respondWith(fetch(event.request).catch(() => offline.clone()));
  }
});
