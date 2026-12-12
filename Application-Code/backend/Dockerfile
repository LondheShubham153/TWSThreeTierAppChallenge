FROM node:24-alpine

ENV NODE_ENV=production
WORKDIR /usr/src/app

RUN apk upgrade --no-cache

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts \
 && npm cache clean --force \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

COPY --chown=node:node index.js db.js ./
COPY --chown=node:node models ./models
COPY --chown=node:node routes ./routes

USER node

CMD ["node", "index.js"]
