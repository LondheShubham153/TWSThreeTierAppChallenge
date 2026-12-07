# Stage 1: Dependencies
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

# Copy only required application files
COPY index.js ./
COPY routes/ ./routes/
COPY models/ ./models/
COPY config/ ./config/

# Stage 2: Runtime
FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/package*.json ./
COPY --from=builder --chown=node:node /app/index.js ./
COPY --from=builder --chown=node:node /app/routes/ ./routes/
COPY --from=builder --chown=node:node /app/models/ ./models/
COPY --from=builder --chown=node:node /app/config/ ./config/

USER node

EXPOSE 3500

CMD ["node", "index.js"]
