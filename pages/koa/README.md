# Koa

A Koa starter for ESA Pages that demonstrates async middleware, request timing, and routing with `@koa/router`.

## Run locally

Use Node.js 22 or newer.

```bash
npm ci
npm start
```

Open `http://localhost:3000` and select **Try the API** to open the endpoint demos. The server reads `PORT` when set.

## API routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check the service status |
| GET | `/api/users/:id` | Look up a sample user |
| POST | `/api/echo` | Echo a JSON request body |

## Deploy to ESA Pages

Create a Pages project from this template. The build installs locked dependencies with `npm ci`, detects `koa`, and packages its entry for the Region function runtime. The app serves the demo from `public/`.

Adapted from the Aone CI `backend-tests/koa` example.
