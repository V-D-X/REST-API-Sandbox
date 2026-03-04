/**
 * Template Request
 *
 * 1) Copy this file
 * 2) Rename it (for example, myNewRequest.js)
 * 3) Update the fields below
 * 4) Register it in requestRegistry.js
 *
 * This object describes a single API request.
 */

export default {
  // Name shown in the dropdown
  label: "My Custom Request",

  // HTTP method (GET, POST, PUT, DELETE, etc)
  method: "GET",

  // Endpoint path (appended to the base URL)
  // Example: "/products/1"
  path: "/products",

  // Default query parameters (used if no input is provided)
  defaultParams: {},

  // Default request body (used for POST/PUT requests)
  defaultBody: null,

  /**
   * Optional form inputs.
   *
   * target:
   *   "params" -> query parameters
   *   "body"   -> request payload
   *
   * key:
   *   The name of the parameter sent to the API.
   */
  inputs: [
    // Example query param:
    // {
    //   target: "params",
    //   key: "limit",
    //   label: "Limit",
    //   type: "number",
    // }

    // Example body field:
    // {
    //   target: "body",
    //   key: "title",
    //   label: "Product Title",
    //   type: "text",
    // }
  ],

  // Determines how the response is displayed;
  // if unsure, leave as "jsonFallback"
  renderer: "jsonFallback",
};

// There's a lot here! I'd recommend starting by copying an existing
// request (like products.js) and modifying that until you're comfortable;
// this file is a template to refer back to when creating new requests from scratch.