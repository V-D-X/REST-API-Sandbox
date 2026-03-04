/**
 * engine.js
 *
 * Network layer: sends HTTP requests to an API and returns structured results.
 *
 * Responsibilities:
 *  - Build the final request URL (base URL + endpoint path + query params)
 *  - Send the request (fetch)
 *  - Measure response time
 *  - Parse the response (usually JSON)
 *  - Return { request, response, data } for the UI to display
 *
 * For the most part, you should NOT need to edit this file!
 * Most work should  typically happen in:
 *  - requests/ (defining endpoints + params + bodies)
 *  - ui/renderers.js (deciding how JSON becomes UI)
 */

// Default API base URL (Fake Store API);
// Request modules can override this by providing request.baseUrl
const BASE = "https://fakestoreapi.com";

/**
 * qp()
 * Build a query string from an object.
 *
 * REST APIs commonly use query parameters for:
 *  - filtering (e.g., category=electronics)
 *  - sorting   (e.g., sort=desc)
 *  - pagination/limits (e.g., limit=10)
 *
 * Example:
 *   qp({ limit: 5, sort: "desc" }) -> "?limit=5&sort=desc"
 */
function qp(obj = {}) {
  const parts = [];
  for (const [k, v] of Object.entries(obj)) {
    // Skip empty values so we don't send confusing URLs like "?limit="
    if (v === undefined || v === null || v === "") continue;

    // Support repeated query keys: ?tag=a&tag=b
    if (Array.isArray(v)) {
      for (const item of v) parts.push([k, item]);
    } else {
      parts.push([k, v]);
    }
  }
  if (!parts.length) return "";

  return "?" + parts.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
}

/**
 * runRequest(request, overrides)
 *
 * Takes a request definition (from requests/*.js) and optional overrides (from UI inputs),
 * sends the HTTP request, and returns:
 *
 *   request:  { url, init }            // what we sent
 *   response: { ok, status, ... }      // what the server replied with
 *   data:     parsed JSON (usually)    // response body
 *
 * This return shape powers:
 *  - Request Inspector (method, URL, headers, body)
 *  - Status pill (status code + timing)
 *  - Pretty/Raw output views
 */
export async function runRequest(request, overrides = {}) {
  const {
    baseUrl, // optional; find another API if you're feeling bold!
    path = "/products", // endpoint path (e.g., "/products/1")
    params = {}, // query parameters (e.g., { limit: 10 })
    method = "GET", // HTTP method (GET, POST, PUT, DELETE...)
    body, // request payload for write operations (POST/PUT/PATCH)
    headers = {}, // optional headers (e.g., Authorization)
  } = request;

  // UI can override params/body without changing the request file (useful for forms)
  const finalParams = request.params !== undefined
    ? request.params 
    : (overrides.params ?? params ?? {});
  const finalBody = overrides.body ?? body;

  // Build the final URL: base + path + query string
  // Example:
  //   https://fakestoreapi.com + /products + ?limit=5
  const base = baseUrl ?? BASE;
  const url = `${base}${path}${qp(finalParams)}`;

  // fetch() options: method + headers (+ body for write requests)
  const init = { method, headers: { ...headers } };

  // Only attach a JSON body for methods that support a body.
  // GET/HEAD should not send a request body in typical REST usage
  const m = method.toUpperCase();
  if (finalBody !== undefined && finalBody !== null && m !== "GET" && m !== "HEAD") {
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(finalBody);
  }

  // Timing is useful for showing real world performance concerns!
  // If you want to see this in action, try throttling your network in DevTools
  // and watch the status pill turn red when >300ms!
  const t0 = performance.now();
  const res = await fetch(url, init);
  const ms = Math.round(performance.now() - t0);

  // A large majority of REST APIs return JSON; attempt to parse that first
  // If parsing fails, you can fall back to raw text to prevents crashes on unexpected responses
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  // Return structured info so the UI can show both:
  //  - "What we sent" (request inspector)
  //  - "What we got back" (status + data)
  return {
    request: { url, init },
    response: { ok: res.ok, status: res.status, statusText: res.statusText, ms },
    data,
  };
}
