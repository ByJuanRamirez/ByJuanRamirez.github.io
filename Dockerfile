# Portafolio estático + SGP (React con SSR, API, tiempo real) en un solo servicio Node.
# Local: docker compose up --build   ·   Railway: usa este mismo Dockerfile (railway.json)
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm run build:sgp && npm prune --omit=dev

FROM node:22-alpine
RUN apk add --no-cache tzdata
WORKDIR /app
ENV NODE_ENV=production PORT=8080 TZ=America/Bogota
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/dist-sgp ./dist-sgp
COPY --from=build /app/server ./server
COPY --from=build /app/sgp/src/shared ./sgp/src/shared
USER node
EXPOSE 8080
CMD ["node", "server/index.js"]
