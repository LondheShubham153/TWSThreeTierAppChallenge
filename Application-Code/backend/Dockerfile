
# Use a supported Node.js LTS version
FROM node:24-alpine

# Set working directory
WORKDIR /app

# Production environment
ENV NODE_ENV=production

# Update Alpine OS packages
RUN apk upgrade --no-cache

# Copy dependency files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev && npm cache clean --force

# Copy application source code
COPY --chown=node:node . .

# Run as non-root user
USER node

# Backend application port
EXPOSE 3500

# Start application
CMD ["node", "index.js"]

