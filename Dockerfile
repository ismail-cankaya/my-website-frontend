# The production image of the site. Built by my-website-backend/deploy/release.sh
# while the API is running: `next build` reads every page's content from it.

FROM node:24-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
# Written into the pages and into next.config.ts at build time.
ARG NEXT_PUBLIC_SITE_URL
ARG API_URL
# New for every release, so Docker never reuses a build with yesterday's content.
ARG RELEASE_TAG
RUN test -n "$NEXT_PUBLIC_SITE_URL" && test -n "$API_URL" && test -n "$RELEASE_TAG"
RUN echo "Building release $RELEASE_TAG" && npm run build && rm -rf .next/cache

FROM node:24-alpine AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=build /app/package.json /app/next.config.ts /app/tsconfig.json ./
# next.config.ts imports from src/.
COPY --from=build /app/src ./src
COPY --from=build /app/public ./public
COPY --from=build /app/scripts/start-live.mjs ./scripts/
# The server writes refreshed pages here, so the folder belongs to its user.
COPY --from=build --chown=node:node /app/.next ./.next
USER node
EXPOSE 3000
CMD ["node", "scripts/start-live.mjs"]
