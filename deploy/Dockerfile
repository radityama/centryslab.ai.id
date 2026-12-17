# syntax=docker/dockerfile:1.7
FROM oven/bun:1.4.4 AS build
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

ARG SITE_URL=https://centryslab.ai.id
ARG CONTACT_EMAIL=hello@centryslab.ai.id
ENV SITE_URL=${SITE_URL}
ENV CONTACT_EMAIL=${CONTACT_EMAIL}
RUN bun run build

FROM caddy:2.10-alpine AS runtime

COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/out /srv

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1

CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
