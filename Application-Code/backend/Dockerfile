FROM node:20-alpine

ENV NODE_ENV=production
WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

COPY --chown=node:node index.js db.js ./
COPY --chown=node:node models ./models
COPY --chown=node:node routes ./routes

USER node

CMD ["node", "index.js"]
