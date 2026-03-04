/**
 * ui/renderers.js
 *
 * Renderers convert API data (JSON) into HTML.
 *
 * Important idea:
 *   - APIs return raw data.
 *   - The client uses decides how that data is displayed (using these renderers)
 *
 * You can safely modify renderers to change layout
 * without affecting how requests are sent.
 *
 * If something looks wrong visually,
 * this is usually the file to modify.
 */

import { pretty, escapeHtml, safeUrl } from "./dom.js";

export const RENDERERS = {

  /**
   * productsGrid(data)
   *
   * Expects: an array of product objects with fields like {id, title, price, category, image}
   *
   * Demonstrates:
   *   - Rendering list responses
   *   - Mapping a JSON array to a grid layout
   */
  productsGrid(data) {
    const items = Array.isArray(data) ? data : [];

    if (!items.length)
      return `<div class="text-secondary">No products to show.</div>`;

    return `
      <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
        ${items
          .map(
            (p) => `
          <div class="col">
            <div class="card h-100">
              <img
                src="${safeUrl(p.image)}"
                class="card-img-top"
                style="object-fit:contain; height:160px;"
                alt=""
              >
              <div class="card-body">
                <div class="fw-semibold">
                  ${escapeHtml(p.title ?? "(no title)")}
                </div>
                <div class="text-secondary small">
                  ${escapeHtml(p.category ?? "")}
                </div>
              </div>
              <div class="card-footer d-flex justify-content-between">
                <span class="badge text-bg-dark">$${p.price ?? "?"}</span>
                <span class="text-secondary small">id: ${p.id ?? "?"}</span>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  },

  /**
   * productDetail(data)
   *
   * Expects: a single product object.
   *
   * Demonstrates:
   *   - Rendering object responses
   *   - Displaying nested fields (rating.rate, rating.count)
   */
  productDetail(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return `<div class="text-secondary">No product found.</div>`;
    }

    const rate = data.rating?.rate ?? "?";
    const count = data.rating?.count ?? "?";

    return `
      <div class="card">
        <div class="row g-0">
          <div class="col-md-4 p-3">
            <img
              src="${safeUrl(data.image)}"
              class="img-fluid rounded"
              style="object-fit:contain; max-height:220px;"
              alt=""
            >
          </div>

          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title mb-1">
                ${escapeHtml(data.title ?? "(no title)")}
              </h5>

              <div class="text-secondary mb-2">
                ${escapeHtml(data.category ?? "")}
              </div>

              <p class="mb-3">
                ${escapeHtml(data.description ?? "")}
              </p>

              <div class="d-flex gap-3 align-items-center">
                <span class="badge text-bg-dark">$${data.price ?? "?"}</span>

                ${
                  data.rating
                    ? `<span class="text-secondary small">
                        ⭐ ${escapeHtml(rate)} (${escapeHtml(count)})
                       </span>`
                    : ""
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * categoriesList(data)
   *
   * Expects: an array of strings.
   *
   * Demonstrates:
   *   - Rendering simple array responses
   *   - Handling non-object API data
   */
  categoriesList(data) {
    const items = Array.isArray(data) ? data : [];

    if (!items.length)
      return `<div class="text-secondary">No categories to show.</div>`;

    return `
      <div class="d-flex flex-wrap gap-2">
        ${items
          .map(
            (c) =>
              `<span class="badge text-bg-primary">
                ${escapeHtml(String(c))}
               </span>`
          )
          .join("")}
      </div>
    `;
  },

  /**
   * jsonFallback(data)
   *
   * Used when no specific renderer is defined.
   *
   * Shows raw formatted JSON;
   * Useful for debugging or exploring unfamiliar APIs
   */
  jsonFallback(data) {
    return `
      <pre class="bg-body-tertiary border rounded p-2">
        ${escapeHtml(pretty(data))}
      </pre>
    `;
  },
};