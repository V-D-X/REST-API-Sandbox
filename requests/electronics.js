/**
 * Electronics
 *
 * Endpoint:
 *   GET /products/category/electronics
 *
 * Demonstrates:
 *   - Resource-specific routes (not just query parameters)
 *   - Filtering data via path segments
 *   - Reusing the productsGrid renderer for a subset of results
 */

export default {
  label: "Electronics",
  method: "GET",

  // Category is part of the path, not a query parameter
  path: "/products/category/electronics",

  defaultParams: {},
  defaultBody: null,

  // No user input required, this endpoint is fixed
  inputs: [],

  // Same renderer as the full products list
  renderer: "productsGrid",
};