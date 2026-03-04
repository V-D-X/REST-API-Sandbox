/**
 * app.js
 *
 * This file coordinates the whole application.
 *
 * Flow of the app:
 *
 * 1. User selects a request definition
 * 2. Form inputs update request state (params / body)
 * 3. runRequest() sends the HTTP request
 * 4. Response metadata is displayed (status, timing)
 * 5. A renderer converts JSON data into UI
 *
 * Most new functionality should be added in:
 *   - requests/               (define endpoints)
 *   - ui/renderers.js         (change how data is displayed)
 *
 * Try to avoid modifying engine.js unless you understand the request lifecycle.
 */

import { runRequest } from "./engine.js";
import { hide, show, setText, setHtml, pretty } from "./ui/dom.js";
import { RENDERERS } from "./ui/renderers.js";
import { buildForm } from "./ui/schemaForm.js";
import { REQUESTS } from "./requests/requestRegistry.js";

// ------------------------------
// DOM references (UI layer)
// ------------------------------
const requestSel = document.getElementById("requestSel");
const dynamicForm = document.getElementById("dynamicForm");
const runBtn = document.getElementById("runBtn");
const resetBtn = document.getElementById("resetBtn");
const loadingRow = document.getElementById("loadingRow");
const errorAlert = document.getElementById("errorAlert");

const inspector = document.getElementById("inspector");
const statusPill = document.getElementById("statusPill");
const prettyOut = document.getElementById("prettyOut");
const rawOut = document.getElementById("rawOut");

// ------------------------------
// App State
// ------------------------------
// state.params -> query parameters
// state.body   -> request payload (for POST/PUT/etc)
let currentRequest = REQUESTS[0];
let state = { params: {}, body: {} };

// Reset UI state when a new request is selected
function resetStateFromRequest(req) {
  state = {
    params: { ...(req.defaultParams ?? req.params ?? {}) },
    body: req.defaultBody ?? req.body ?? {},
  };
}

// Update the status badge (Idle, Running, 200, Error, etc)
function setStatus(label, kind = "secondary") {
  statusPill.className = `badge text-bg-${kind}`;
  setText(statusPill, label);
}

// Display an error message in the UI
function showError(msg) {
  setText(errorAlert, msg);
  show(errorAlert);
}

// Clear error UI
function clearError() {
  hide(errorAlert);
  setText(errorAlert, "");
}

// Show request + response metadata in the inspector panel;
// This shows the data that's actually flowing back and forth between us and the REST API.
function renderInspector(meta) {
  setText(inspector, pretty(meta));
}

// Render both raw JSON and "Pretty" formatted output
function renderOutputs(req, result) {
  // Raw JSON (exact response body from API)
  setText(rawOut, pretty(result.data));

  // Pretty view (UI representation of data)
  const key = req.renderer ?? "jsonFallback";
  const renderer = RENDERERS[key] ?? RENDERERS.jsonFallback;
  setHtml(prettyOut, renderer(result.data));
}

// Called when the user selects a new request from the dropdown
function onSelectRequest(label) {
  currentRequest = REQUESTS.find((r) => r.label === label) ?? REQUESTS[0];

  resetStateFromRequest(currentRequest);

  // Dynamically generate input fields based on request definition
  buildForm(dynamicForm, currentRequest, state);

  setStatus("Ready", "secondary");
  renderInspector({ hint: "Click Run to execute the request." });

  setHtml(prettyOut, `<div class="text-secondary">Select a request and click Run.</div>`);
  setText(rawOut, "");
  clearError();
}

// ------------------------------
// Initialize Dropdown
// ------------------------------
for (const r of REQUESTS) {
  const opt = document.createElement("option");
  opt.value = r.label;
  opt.textContent = r.label;
  requestSel.appendChild(opt);
}

// When the user changes the request selection
requestSel.addEventListener("change", () => onSelectRequest(requestSel.value));

// Reset button restores default parameters for the current request
resetBtn.addEventListener("click", () => {
  resetStateFromRequest(currentRequest);
  buildForm(dynamicForm, currentRequest, state);

  setStatus("Ready", "secondary");
  renderInspector({ hint: "Click Run to execute the request." });
  setHtml(prettyOut, `<div class="text-secondary">Select a request and click Run.</div>`);
  setText(rawOut, "");
  clearError();
});

// ------------------------------
// Main Request Execution
// ------------------------------
runBtn.addEventListener("click", async () => {
  clearError();

  // Disable UI while request is in progress
  runBtn.disabled = true;
  show(loadingRow);
  setStatus("Running…", "warning");

  try {
    // Allow requests to modify themselves before sending
    // (eg, replacing /products/:id with /products/5)
    const finalRequest =
      currentRequest.transform
        ? currentRequest.transform(currentRequest, state)
        : currentRequest;

    // Send HTTP request via engine layer
    const result = await runRequest(finalRequest, state);

    // Update status badge with HTTP status code + response time
    setStatus(
      `${result.response.status} • ${result.response.ms}ms`,
      result.response.ok ? "success" : "danger"
    );

    // Show request metadata (what was sent)
    renderInspector({
      method: result.request.init.method,
      url: result.request.url,
      headers: result.request.init.headers,
      body: result.request.init.body ? JSON.parse(result.request.init.body) : null,
      response: result.response,
    });

    // Render output views
    renderOutputs(finalRequest, result);

    // Display HTTP error message if status is not OK
    if (!result.response.ok) {
      showError(`HTTP ${result.response.status} for ${result.request.url}`);
    }
  } catch (e) {
    // Network or unexpected error
    setStatus("Error", "danger");
    showError(e?.message ?? String(e));
    renderInspector({ error: e?.message ?? String(e) });
  } finally {
    // Restore UI state
    runBtn.disabled = false;
    hide(loadingRow);
  }
});

// Initialize default request on page load
onSelectRequest(REQUESTS[0].label);
requestSel.value = REQUESTS[0].label;