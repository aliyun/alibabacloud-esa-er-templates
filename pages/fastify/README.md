# Fastify

A Fastify 5 starter for ESA Pages with JSON Schema validation and a sample product search.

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
| GET | `/api/products?keyword=desk&page=2` | Generate sample products and validate the page number |

Try `page=invalid` on the product search route to see the validation response.

## Deploy to ESA Pages

Create a Pages project from this template. The build installs locked dependencies with `npm ci`, detects `fastify`, and packages its entry for the Region function runtime. The app serves the demo from `public/`.

Adapted from the Aone CI `backend-tests/fastify` example.
