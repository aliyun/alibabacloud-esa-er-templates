# Hono Pages template

A Web Fetch API starter for ESA Pages with Hono middleware, a health check, a user route, and a JSON echo endpoint. The app exports a Fetch handler for region function deployment and uses `@hono/node-server` when started locally.

## Run locally

Use Node.js 22 or later. In this template directory, run:

```sh
npm ci
npm start
```

Open `http://localhost:3000` and select **Try the API** to send live requests.

## Deploy to ESA Pages

Select this template in ESA Pages, or set the root directory to `pages/hono` when importing the template repository. The region function serves `public/index.html`, `public/style.css`, and the API routes.

| Method | Path | Response |
| --- | --- | --- |
| GET | `/` | Interactive demo page |
| GET | `/style.css` | Demo stylesheet |
| GET | `/api/health` | Service and framework status |
| GET | `/api/users/:id` | Example profile for the requested ID |
| POST | `/api/echo` | The submitted JSON body |

The demo page is adapted from `test-for-aone-ci/backend-tests/hono`.
