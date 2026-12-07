# Stage 1: Dependencies
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source
COPY index.js ./
COPY routes/ ./routes/
COPY models/ ./models/


# Stage 2: Production runtime
FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

# Copy production dependencies
COPY --from=builder --chown=node:node /app/node_modules ./node_modules

# Copy application files
COPY --from=builder --chown=node:node /app/package*.json ./
COPY --from=builder --chown=node:node /app/index.js ./
COPY --from=builder --chown=node:node /app/routes/ ./routes/
COPY --from=builder --chown=node:node /app/models/ ./models/

# Run as non-root user
USER node

EXPOSE 3500

CMD ["node", "index.js"]
