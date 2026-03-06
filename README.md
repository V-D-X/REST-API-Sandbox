# REST API Explorer

A small workshop repo for learning how apps talk to REST APIs.

This project was built for a CS club workshop. You do **not** need to know all of web development to use it. The goal is to make the request-response loop visible, hands-on, and easy to change.

## What you'll learn

By the end of the workshop, you should be able to:

- run a real API request from a web app
- explain the URL, method, status code, and response time
- understand path params and query params
- work with JSON data from an API
- see how a response gets turned into UI
- modify an existing request in the app

That's a solid foundation in for REST API work.

If you go further, you can also:

- add a new request from API docs
- reuse or create a renderer for new data
- build something other people in the workshop can use

Want the bigger picture of how the repo fits together? Take a look at [How it works](docs/HOW_IT_WORKS.md).

## Quick start

Get the project running locally:

1. Fork this repo on GitHub
2. Clone your fork in VS Code
3. Open the project folder in VS Code
4. Start it with the **Live Server** extension for VS Code (by Ritwick Dey)
   - or run `python -m http.server` in the project root if you're not using vscode.
6. Open the app in your browser
7. Pick a request from the dropdown, and click **Run**

Need a quick Git or GitHub refresher?

- [Forking a repository on GitHub](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo#forking-a-repository)
- [Cloning a repository in VS Code](https://code.visualstudio.com/docs/sourcecontrol/github#_cloning-a-repository)

Need to look up a term while you work? Check the [glossary](docs/GLOSSARY.md).

## Try this first

Once the app is running, start with these three steps.

### Explore a request

- Run **Products (limit/sort)**
- Look at the **Request Inspector**
- Switch between **Pretty** and **Raw JSON**
- Change `limit` or `sort`, then run it again

### Compare response shapes

- Run **Categories**
- Notice how an array of strings is rendered differently from an array of objects

### Try a path param

- Run **Single Product (by ID)**
- Change the product ID
- Watch how the URL changes from `/products/:id` to `/products/1`, `/products/2`, and so on
- Notice that this response is displayed differently from the products list

If you can explain what you changed in the request, what came back in the response, and how that showed up in the UI, you're in a good spot.

## The core idea

This repo is built around one simple loop:

**Client → HTTP request → server → HTTP response → UI**

That loop is the whole point of the project.

In this workshop, you don't need to memorize every HTTP method or every REST rule. The goal is to understand one real request well enough that you can run it, explain what's happening, and change it with confidence.

## Pick a challenge

Choose the kind of work that fits your comfort level.

### Explore the app

Good first task

- run built-in requests
- change input values
- compare responses
- explain what the inspector shows

You'll practice:

- `GET` requests
- query params
- path params
- JSON structure
- status codes

### Modify an existing request

Beginner-friendly

- change params on an existing request
- adjust a label or default value
- swap an endpoint input
- test how the response changes

This is a good next step if you want to work with API behavior without changing much UI.

### Implement a new request from docs

Intermediate

- pick an endpoint from the API docs
- create a new request file
- register it in the app
- test it in the dropdown
- reuse a renderer, or add a simple new one if needed

A simple way to start:

1. Copy `requests/myCall.template.js`
2. Rename it
3. Update the request fields
4. Register it in `requests/requestRegistry.js`

If the template feels like a lot, copy an existing request first and modify that instead.

You'll practice:

- reading API docs
- choosing the method, path, and params
- mapping docs to code
- debugging response shapes

### Improve how data is displayed

Intermediate

- update `productsGrid`
- build a cleaner detail view
- improve spacing, grouping, or layout
- make the response easier to read at a glance

This is a good fit if you like frontend work, design, or making tools easier to use.

### Try a stretch challenge

Advanced

- add a `POST` request
- add request body fields
- support another endpoint or API
- build a small multi-step flow
- experiment with carts, users, or auth-related endpoints

Pick one small idea, and keep the scope tight.

## Where to look in the code

You do **not** need to understand every file before you start.

If you want a quick map:

- `requests/` — request definitions live here
- `requests/requestRegistry.js` — the dropdown gets its list of requests here
- `ui/renderers.js` — JSON gets turned into HTML here
- `ui/schemaForm.js` — request inputs are built here
- `ui/dom.js` — shared DOM helpers live here
- `engine.js` — HTTP requests are sent here
- `app.js` — the app gets wired together here

A good rule of thumb:

- Want to change **what gets requested**? Start in `requests/`
- Want to change **how the data looks**? Start in `ui/renderers.js`
- Want to understand **how it all connects**? Read `app.js` and `engine.js`

Want a deeper breakdown? Open [How it works](docs/HOW_IT_WORKS.md).

## What this workshop covers

This workshop focuses mostly on **reading data** with `GET` requests.

You'll get hands-on practice with:

- endpoints
- query params
- path params
- JSON responses
- status codes
- rendering API data in a UI

Many real APIs also involve:

- `POST`, `PUT`, `PATCH`, and `DELETE`
- request bodies
- headers
- authentication
- rate limits
- error handling

You do not need to master all of that today.

## Share your work

If you build something useful, you're welcome to share it.

A simple way to share your work:

- make your changes in your fork
- push your work to a branch like `share`
- share the link to your fork and branch

Other people can browse your work, copy ideas, or merge parts into their own fork.

If you build something reusable, you can also open a PR back to the base repo.

First time opening a pull request?

- [Creating a pull request from a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request-from-a-fork)

Not sure about a Git or GitHub term? Check the [Git and GitHub terms](docs/GLOSSARY.md#git-and-github-terms) in the glossary.

## What counts as success

You're doing real beginner API work if you can:

- make a successful `GET` request
- explain the URL, method, and status code
- change query params or path params
- understand the JSON response shape
- explain how the response becomes UI
- modify a request in the app

If you add a new request from docs, that is a strong stretch goal.

## Resume-friendly description

After the core tasks:

- Built a JavaScript client that consumes REST APIs, inspects HTTP request and response data, and renders JSON in a web interface

If you went further:

- Extended a modular API client by adding new endpoints and custom renderers for API responses

## A note of encouragement

This repo has a lot in it! It's meant to be flexible; start wherever you're comfortable.

You absolutely do not need to learn JavaScript, HTML, CSS, Git, and REST all at once. Instead, start with a single request, change one thing, and see how the result changes; build from there as your understanding grows.

If some of this feels intimidating at first, that's completely normal! Web development has a lot of moving parts. The goal of the workshop is to make one core process feel concrete and understandable, and to introduce you to something cool you might want to keep exploring later.
