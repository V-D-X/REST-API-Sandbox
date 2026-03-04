# How it works

This repo is built around one simple loop:

**Client → HTTP request → server → HTTP response → UI**

That loop is the heart of the project.

The app lets you choose a request, send it, inspect what came back, and render the response in a readable way. You do **not** need to understand every file before you begin. If you want the bigger picture, this doc gives you a clear map.

## The file map

Here's the current shape of the repo:

- `app.js`
- `engine.js`
- `index.html`
- `README.md`
- `requests/`
  - `categories.js`
  - `electronics.js`
  - `myCall.template.js`
  - `products.js`
  - `requestRegistry.js`
  - `singleProduct.js`
- `ui/`
  - `dom.js`
  - `renderers.js`
  - `schemaForm.js`

## The main idea

Most requests in this app follow the same path:

1. Pick a request from the dropdown
2. Load that request definition
3. Show the inputs for that request
4. Click **Run**
5. Send the HTTP request
6. Get the response back from the API
7. Show request and response details in the inspector
8. Render the response data in the UI

If you understand that flow, you understand the core behavior of the app.

## The main pieces

### `app.js`

This file coordinates the whole app.

It:

- responds when someone picks a request
- keeps track of request state
- calls `runRequest()`
- updates the inspector
- sends response data to the right renderer

If you want to understand how the app works from start to finish, this is a good place to begin.

In most cases, you do **not** need to change this file first.

### `engine.js`

This file sends the actual HTTP request.

It is responsible for:

- building the final request
- sending it to the API
- returning structured response data
- exposing metadata like status code and response time

Start here if you want to understand how the app talks to the API.

Try not to change this file until you understand the request flow a bit better.

### `requests/`

This folder defines the available API calls.

Each request file describes one API request. A request definition usually includes:

- `label`
- `method`
- `path`
- `defaultParams`
- `defaultBody`
- `inputs`
- `renderer`

This is the best place to work if you want to:

- add a new endpoint
- change query params
- add a `POST` request
- try a new request shape

### `requests/requestRegistry.js`

This file collects the request definitions and makes them available to the app.

If you create a new request file and it does not show up in the dropdown, check this file first.

### `requests/myCall.template.js`

This file is a starter template for new request definitions.

A common workflow is:

1. Copy `myCall.template.js`
2. Rename it
3. Update the fields
4. Register it in `requestRegistry.js`

If that feels like a lot at first, copy an existing request file and change it step by step.

## What a request definition does

A request definition tells the app how to build and display one API call.

That includes:

- the label shown in the dropdown
- the HTTP method to use
- the endpoint path to call
- the default params or body to send
- the inputs to show in the form
- the renderer that displays the response

A useful mental model:

- `target: "params"` means query parameters
- `target: "body"` means request payload data

So when you add inputs to a request, the app can build the form for them automatically.

## The UI layer

### `ui/renderers.js`

This file turns JSON into HTML.

Work here if you want to:

- change how products look
- build a cleaner detail view
- improve layout
- add a new way to display a new response shape

### `ui/schemaForm.js`

This file builds the request form from the request definition.

If a request includes query params or body fields, this file helps turn those into UI controls.

You usually do not need to start here, but it becomes useful once you want to understand how request definitions become form fields.

### `ui/dom.js`

This file holds shared DOM helpers.

It supports the UI layer and helps keep rendering code cleaner.

## Where to work

If you want to change...

### What gets requested

Start in `requests/`

### What appears in the dropdown

Check `requests/requestRegistry.js`

### How the response is displayed

Work in `ui/renderers.js`

### How input controls are built

Read `ui/schemaForm.js`

### How the app sends requests

Read `engine.js`

### How everything connects

Read `app.js`

## Add a new request

This is the usual flow:

1. Copy `requests/myCall.template.js`
2. Rename it
3. Fill in the request details
4. Open `requests/requestRegistry.js`
5. Import your new file
6. Add it to the request list
7. Run the app, and test it from the dropdown

If the request does not appear, check `requestRegistry.js` first.

If it appears but behaves strangely, check:

- `method`
- `path`
- `defaultParams`
- `defaultBody`
- `inputs`
- `renderer`

## A note on scope

You don't need to understand the full repo to make a useful change!

A lot of good workshop contributions are small:

- changing a param
- adding one new request
- improving one renderer
- making one response easier to read

All of those are meaningful contributions.

## If you want to go further

Once you're comfortable, try one of these:

- add a `POST` request with a body
- create a renderer for a new response shape
- support another endpoint
- normalize different response shapes
- build a tiny multi-request feature

Keep it small, keep it testable, and build one step at a time.
