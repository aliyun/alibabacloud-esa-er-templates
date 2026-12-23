# SolidStart

Everything you need to build a Solid project, powered by [`solid-start`](https://start.solidjs.com);

## Creating a project

```bash
# create a new project in the current directory
bun create solid

# create a new project in my-app
bun create solid my-app
```

## Developing

Install dependencies with `bun install --frozen-lockfile`, then start a development server.

```bash
bun run dev

# or start the server and open the app in a new browser tab
bun run dev -- --open
```

## Building

Solid apps are built with _presets_, which optimise your project for deployment to different environments.

Run `bun run build` to generate the production build. Preview it with `node .output/server/index.mjs`.

## ESA Pages

Based on [SolidStart · basic](https://github.com/solidjs/solid-start/tree/main/apps/fixtures/basic). Use Node.js 24 and bun.
Run `bun install --frozen-lockfile` and `bun run dev` locally. Deploy the project root with `bun run build`.
