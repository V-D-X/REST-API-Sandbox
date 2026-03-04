# Glossary

New to some of these terms? This page is a quick reference. On GitHub, use the ☰ menu in the top right to jump between sections.

## API terms

### API

A way for one piece of software to talk to another.

In this workshop, the app uses an API to ask a server for data.

---

### REST

Short for **Representational State Transfer**.

REST is a common way to design web APIs around resources, URLs, and standard HTTP methods like `GET`, `POST`, `PUT`, and `DELETE`.

For this workshop, a simpler idea matters most: REST gives us a shared way to think about requests, responses, resources, and stateless communication.

---

### Resource

A thing an API makes available, like a product, user, or cart.

In REST-style APIs, resources often show up at endpoints like `/products` or `/users/3`.

---

### Client

The app or frontend making the request.

In this repo, your browser is the client.

---

### Server

The system that receives a request and sends back a response.

---

### URL

A URL (Uniform Resource Locator) is the address of something on the web.

In REST APIs, the URL tells your request where to go. A full API URL usually includes a base URL, a path, and sometimes query parameters.

---

### HTTP request

The message a client sends to a server.

A request usually includes a method, a URL, and sometimes headers or a request body.

---

### HTTP response

The message a server sends back after receiving a request.

A response usually includes a status code, headers, and a response body.

---

### Endpoint

A specific API path or URL that a client sends a request to.

Examples:

- `/products`
- `/products/7`
- `/products/categories`

---

### Base URL

The starting part of an API URL.

A request path gets added to the base URL. For example, if the base URL is `https://fakestoreapi.com` and the path is `/products`, the full URL becomes `https://fakestoreapi.com/products`.

---

### Method

The kind of request being made.

Common methods include:

- `POST` — create new data
- `GET` — read data
- `PUT` or `PATCH` — update data
- `DELETE` — delete data

In this workshop, you will mostly use `GET` to read data.

---

### Parameter

A value used to shape a request.

Parameters, or params, can appear in the path, in the query string, or sometimes in the request body.

---

### Status code

A number that tells you how the request went.

Status codes are grouped by their first digit:

- `1xx` — informational
- `2xx` — success
- `3xx` — redirection
- `4xx` — client error
- `5xx` — server error

A few common examples:

- `200` — success
- `404` — not found
- `500` — server error

You do not need to memorize all of them. For this workshop, the main thing to notice is whether a request worked, failed because of something in the request, or failed because of a server-side problem.

---

### JSON

A common text format for structured data, often used in REST APIs.

JSON organizes data into key-value pairs and can also nest objects inside other objects, which gives it a tree-like structure.

Example:

```json
{
  "id": 7,
  "title": "White Gold Plated Princess"
}
```

---

### Path parameter

A value inside the path itself.

Example:

- `/products/7`

In this case, `7` is a path param.

---

### Query parameter

Extra information added to the end of a URL, usually after a `?`.

Example:

- `/products?limit=5&sort=desc`

In this case, `limit` and `sort` are query params.

---

### Request body

Data sent along with a request.

This is common with methods like `POST`, `PUT`, or `PATCH`.

---

### Response body

The main data sent back in a response.

In many APIs, the response body is JSON.

---

### Header

Extra information sent with a request or response.

Headers can be used for things like content type, authentication, caching, or other request details.

---

### Authentication

A way for an API to verify who is making a request.

Some APIs require tokens or keys before they will return data.

---

### Request Inspector

The part of the app that shows request and response details.

In this repo, the Request Inspector helps you see things like the URL, method, status code, and response time.

---

### Response time

How long a request took from start to finish.

This helps you see how quickly the server responded.

---

### Stateless

A common REST idea.

It means each request should include what the server needs, instead of depending on the server to remember earlier requests.

---

## Repo-related terms

### Request definition

A JavaScript object that describes one API request.

In this repo, a request definition usually includes:

- `label`
- `method`
- `path`
- `defaultParams`
- `defaultBody`
- `inputs`
- `renderer`

---

### Request registry

The file that collects all request definitions and makes them available in the app.

In this repo, that file is `requests/requestRegistry.js`.

---

### Request inputs

The information that tells the app what input fields to show for a request.

For example, a request might define inputs for:

- `limit`
- `sort`
- a product ID
- a request body field

---

### Renderer

Code that takes API data and turns it into something visible in the UI.

Different renderers can display different response shapes in different ways.

---

### UI

Short for **user interface**.

This means the visible parts of the app that someone interacts with.

---

### DOM

Short for **Document Object Model**.

This is the browser's representation of the page, which JavaScript can read and update.

---

## Git and GitHub terms

### Repo

Short for **repository**.

A repo is a project folder tracked with Git.

---

### Fork

Your own copy of someone else's repo on GitHub.

---

### Clone

Downloading a repo from GitHub to your computer.

---

### Branch

A separate line of work inside a repo.

Branches let you make changes without affecting the main branch right away.

---

### Commit

A saved set of changes in Git.

---

### Push

Sending your commits from your computer to GitHub.

---

### Pull request

A GitHub request to review and merge changes into another branch or repo.
