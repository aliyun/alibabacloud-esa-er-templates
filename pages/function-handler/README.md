# Function Handler

A Pages starter for file-based APIs. Open the deployed homepage and use **Send** to try the examples and see the actual HTTP response.

## Handler styles

| Style | Example |
| --- | --- |
| Node `(req, res)` | [`api/foo.js`](./api/foo.js) |
| Web `fetch(request)` | [`api/health.js`](./api/health.js) and [`api/index.mjs`](./api/index.mjs) |
| Named HTTP method exports | [`api/items.js`](./api/items.js) and [`api/methods.cts`](./api/methods.cts) |

The named style supports `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, and `OPTIONS`. Try `HEAD /api/items` to see the fallback to `GET` with an empty response body. Try `PATCH /api/items` to see `405 Method Not Allowed` and its `Allow` header. The methods route shows explicit `HEAD` and `OPTIONS`. These examples return sample responses without storing data.

## File routes

| Source | Try | Behavior |
| --- | --- | --- |
| `api/index.mjs` | `/api` | Root index |
| `api/users/index.cjs` | `/api/users` | Nested index |
| `api/users/profile.js` | `/api/users/profile` | Literal route wins over sibling patterns |
| `api/users/[id].js` | `/api/users/42` | One path segment, preferred over the sibling catch-all |
| `api/users/[...rest].js` | `/api/users/a/b` | Catch-all handles a deeper path |
| `api/posts/[...slug].js` | `/api/posts/a/b/c` | Required catch-all matches one or more segments. `/api/posts` returns 404. |
| `api/docs/[[...slug]].ts` | `/api/docs`, `/api/docs/start/install` | Optional catch-all matches the base path and deeper paths. |
| `api/teams/[team]/members/[member].mts` | `/api/teams/core/members/42` | Multiple named parameters in a nested route |

The dispatcher exposes path captures through the request URL. Use `new URL(request.url).searchParams` in a Web handler. For a relative Node `req.url`, pass a base URL to `new URL`. The examples rely on the URL path to supply the captures. Keep catch-all segments at the end of the file route, and use distinct route patterns.

Both CommonJS and ES module examples are included. Pages compiles TypeScript handlers during packaging, including the `.ts`, `.mts`, and `.cts` examples in this project.

## Deploy on ESA Pages

1. Create a Pages project from the **Function Handler** template. For a direct repository import, set the root directory to `pages/function-handler`.
2. Leave the framework preset unset and use the default console settings. The build command in `esa.jsonc` runs the npm `build` script only if you add one. Pages packages `api/` as Region function handlers and serves `public/` as static Assets. The starter has no application dependencies to install.
3. Open the preview URL to load the HTML and CSS from Assets. Use the request cards to exercise the Region function routes on the same origin.

The demo page is adapted from `test-for-aone-ci/FcHandlers-comprehensive`.
