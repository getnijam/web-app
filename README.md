# nijam-web

The dashboard for **Nijam**, an open source test-reporting platform for Playwright, pytest and Vitest: run history, flakiness and failure analysis from every CI run.

A TanStack Start (React 19 + Vite) app that talks to the [Nijam API](https://github.com/getnijam/api) through a generated, fully typed client.

**To run Nijam, start from the deploy repo:** <https://github.com/getnijam/nijam> (one compose file, one env file). This repository is for working on the dashboard itself.

## Develop

The API client in `src/client/` is generated from the API's OpenAPI spec. Run the API first, then:

```bash
npm install
cp .env.example .env          # VITE_API_URL + NIJAM_SPEC_URL
npm run gen:api               # regenerate src/client/ from the running API's /openapi.json
npm run dev                   # http://localhost:5173
```

`gen:api` is manual: run it whenever the API contract changes. `NIJAM_SPEC_URL` can be a URL or a path to a saved spec file.

Checks: `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run build`.

## Configuration

| Variable | Read | What it does |
| --- | --- | --- |
| `API_PUBLIC_URL` | when the web server starts | Where the API lives. This is the one setting a deployed instance needs. |
| `VITE_API_URL` | at build time, and by `npm run dev` | Fallback for `API_PUBLIC_URL`. |
| `PORT` | when the web server starts | Port to listen on (default 3000). |
| `VITE_NIJAM_CLOUD` | at build time | `true` only on the nijam.dev build: turns on the marketing site and the "run your own instance" prompts. Leave it unset. |

Limits, single sign-on and whether sign-up is open are settings of the **API**, not of this app. The dashboard reads them from `GET /v1/instance` and only displays them.

## Docker

```bash
docker build -t nijam-web .
docker run -p 3000:3000 -e API_PUBLIC_URL=http://localhost:8787 nijam-web
```

The published image is `ghcr.io/getnijam/web-app`. It is the same on every domain: nothing about an instance is baked into it.

## Conventions

`CLAUDE.md` is the full list. The short version:

- Never hand-write `fetch()`. Use the generated client and its TanStack Query helpers in `src/client/`.
- The API returns `{ error: { code, message, field? } }`. Render `error.message` as is.
- Every query renders four states: loading, error, empty, data (`src/components/states/`).
- Styling is shadcn/ui components and Tailwind tokens. No hand-written CSS, no arbitrary values.

## License

[MIT](LICENSE). The license covers the code, not the Nijam name or logo: see [TRADEMARKS.md](TRADEMARKS.md).
