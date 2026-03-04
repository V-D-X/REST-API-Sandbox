/**
 * ui/dom.js
 *
 * Small helper utilities for interacting with the Document Object Model (DOM).
 * Feel free to use raw DOM APIs if you're comfortable with them!
 *
 * These functions:
 *  - Keep UI manipulation simple if you're not used to working with the DOM
 *  - Avoid repeating boilerplate code
 *
 * You probably don't need to modify this file, but it's here if you want to explore how the UI is built.
 * Layout changes should usually happen in ui/renderers.js
 */


// Set plain text content
export function setText(el, text) {
  el.textContent = text ?? "";
}

// Set HTML content
export function setHtml(el, html) {
  el.innerHTML = html ?? "";
}


// Show / hide helpers using Bootstrap's "d-none" class
export function show(el) {
  el.classList.remove("d-none");
}

export function hide(el) {
  el.classList.add("d-none");
}


/**
 * pretty(obj)
 *
 * Formats objects as readable JSON.
 * Used in:
 *  - Raw JSON tab
 *  - Request Inspector
 *
 * Makes API responses easier to read while debugging
 */
export function pretty(obj) {
  if (typeof obj === "string") return obj;
  try {
    return JSON.stringify(obj, null, 2);
  } catch {
    return String(obj);
  }
}


/**
 * escapeHtml(str)
 *
 * Escapes special characters before inserting data into HTML.
 * Useful when rendering API responses into the page to prevent funny business
 */
export function escapeHtml(str) {
  return String(str).replace(
    /[&<>"']/g,
    (ch) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[ch],
  );
}


/**
 * safeUrl(u)
 *
 * Basic guard for image URLs used in renderers.
 * Returns an empty string if the value doesn't look like a normal http/https URL
 */
export function safeUrl(u) {
  const s = String(u ?? "").trim();
  if (s.startsWith("http://") || s.startsWith("https://")) {
    return s;
  }
  return "";
}