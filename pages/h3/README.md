# H3 Pages template

An H3 v1 starter for ESA Pages with a health check, a dynamic user route, and a JSON echo endpoint. It uses `createRouter` and `eventHandler` for routing and `toNodeListener` to run on Node.js.

## Run locally

Use Node.js 22 or later. In this template directory, run:

```sh
npm ci
npm start
```

Open `http://localhost:3000` and select **Try the API** to send live requests.

## Deploy to ESA Pages

Select this template in ESA Pages, or set the root directory to `pages/h3` when importing the template repository. The region function serves `public/index.html`, `public/style.css`, and the API routes.

| Method | Path | Response |
| --- | --- | --- |
| GET | `/` | Interactive demo page |
| GET | `/style.css` | Demo stylesheet |
| GET | `/api/health` | Service and framework status |
| GET | `/api/users/:id` | Example profile for the requested ID |
| POST | `/api/echo` | The submitted JSON body |

The demo page is adapted from `test-for-aone-ci/backend-tests/h3`.
