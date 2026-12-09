# syntax=docker/dockerfile:1

# The Nijam dashboard image, published as ghcr.io/getnijam/web-app.
# To run Nijam, start from https://github.com/getnijam/nijam (compose file + guide).
# To build it yourself: docker build -t nijam-web .
#
# One image works on every domain: the API address is read from API_PUBLIC_URL when
# the container starts (src/lib/api-base.ts), so nothing about an instance is baked in.

# ---- build ---------------------------------------------------------------------
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# No VITE_* variables are set here on purpose: VITE_NIJAM_CLOUD stays off (this is
# not nijam.dev) and no monitoring keys are inlined.
RUN npm run build

# ---- runtime -------------------------------------------------------------------
FROM node:22-bookworm-slim
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000
WORKDIR /app
# Nitro's node-server output carries its own traced dependencies, so the build
# output is the whole runtime.
COPY --from=build /app/.output ./.output
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=5 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/login').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
CMD ["node", ".output/server/index.mjs"]
