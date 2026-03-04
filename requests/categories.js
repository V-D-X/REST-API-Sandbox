/**
 * Categories
 *
 * Endpoint:
 *   GET /products/categories
 *
 * Demonstrates:
 *   - A simple GET request
 *   - An endpoint that returns an array of strings
 *   - Using a custom renderer (categoriesList)
 */

export default {
  label: "Categories",
  method: "GET",

  // Endpoint path appended to the base URL
  path: "/products/categories",

  defaultParams: {},
  defaultBody: null,

  // No inputs required for this request
  inputs: [],

  // Render the array of category names as badges
  renderer: "categoriesList",
};