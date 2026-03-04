/**
 * Single Product (by ID)
 *
 * Endpoint pattern:
 *   GET /products/:id
 *
 * Demonstrates:
 *   - Using an ID directly in the URL (eg, /products/5)
 *   - How path parameters differ from query parameters (?id=5)
 *   - Replacing a placeholder before sending the request
 *   - Using transform() to adjust a request definition
 */


export default {
  label: "Single Product (by ID)",
  method: "GET",

  // Placeholder in the path. transform() will replace ":id"
  path: "/products/:id",

  // Starting value so the request works immediately
  defaultParams: { id: 1 },
  defaultBody: null,

  /**
   * Form input:
   *   - Updates state.params.id
   *   - Used to replace :id in the path
   */
  inputs: [
    {
      target: "params",
      key: "id",
      label: "Product ID",
      type: "number",
      placeholder: "1",
    },
  ],

  // Showing raw JSON makes it easier to inspect a single object
  renderer: "jsonFallback",

  /**
   * transform()
   *
   * Called just before runRequest() executes.
   *
   * Takes the placeholder path "/products/:id"
   * and replaces ":id" with the value from state.params.id
   *
   * Example:
   *   "/products/:id" + id=5  ->  "/products/5"
   */
  transform(request, state) {
    const id = state.params.id || 1;

    return {
      ...request,
      path: `/products/${id}`,
      params: {}, // avoids adding ?id=5 as a query parameter
    };
  },
};