/**
 * Products (limit/sort)
 *
 * Endpoint:
 *   GET /products
 *
 * Demonstrates:
 *   - Query parameters (?limit=...&sort=...)
 *   - Auto-generated form inputs
 *   - Reusing a renderer for list responses
 */

export default {
  // Label shown in the dropdown
  label: "Products (limit/sort)",

  method: "GET",

  // Base resource path; query params are appended automatically to this
  path: "/products",

  // Starting values so the request works immediately
  defaultParams: { limit: 8, sort: "desc" },
  defaultBody: null,

  /**
   * Form fields are generated automatically from this array.
   *
   * target:
   *   "params" -> query parameters
   *
   * key:
   *   Name sent to the API
   */
  inputs: [
    {
      target: "params",
      key: "limit",
      label: "Limit",
      type: "number",
      placeholder: "8",
    },
    {
      target: "params",
      key: "sort",
      label: "Sort",
      type: "select",
      options: ["asc", "desc"],
    },
  ],

  // Display results using the productsGrid renderer
  renderer: "productsGrid",
};