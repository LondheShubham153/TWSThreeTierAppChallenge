FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --omit=dev \
    && npm cache clean --force

COPY --chown=node:node index.js ./

# Add only the application directories and files
# that actually exist and are required.

USER node

EXPOSE 3500

CMD ["node", "index.js"]
