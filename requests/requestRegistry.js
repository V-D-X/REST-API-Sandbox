/**
 * requests/requestRegistry.js
 *
 * This file controls which requests appear in the dropdown menu.
 *
 * Creating a new file in /requests isn't enough!
 * To make it selectable in the UI, you must:
 *
 *   1) Create a new request file in requests/
 *   2) Import it below
 *   3) Add it to the REQUESTS array
 *
 * If your request doesn't show up, check here first
 */


// --- Step 1: Add your import here ---
// import myNewRequest from "./myNewRequest.js";

import categories from "./categories.js";
import electronics from "./electronics.js";
import templateRequest from "./myCall.template.js";
import products from "./products.js";
import singleProduct from "./singleProduct.js";


// --- Step 2: Add your request in here ---

export const REQUESTS = [
  products,
  electronics,
  singleProduct,
  categories,
  templateRequest,
  // myNewRequest,

];
