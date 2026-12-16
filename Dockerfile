FROM node:22.24-alpine3.24 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22.24-alpine3.24
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/build build/
COPY --from=build /app/node_modules node_modules/
COPY package.json .
USER node
EXPOSE 3000
CMD ["node", "build"]
