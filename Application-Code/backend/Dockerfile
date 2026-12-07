
# Stage 1: Install production dependencies
FROM node:20-alpine AS deps

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev


# Stage 2: Final production image
FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

# Upgrade Alpine OS packages to patched versions
RUN apk update && apk upgrade --no-cache \
    && rm -rf /var/cache/apk/*

# Copy application dependencies and source code
COPY --from=deps /app/node_modules ./node_modules
COPY --chown=node:node . .

# npm is not required to run the application
RUN rm -rf \
    /usr/local/lib/node_modules/npm \
    /usr/local/lib/node_modules/corepack \
    /usr/local/bin/npm \
    /usr/local/bin/npx \
    /usr/local/bin/corepack

# Run as a non-root user
USER node

CMD ["node", "index.js"]
