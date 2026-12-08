
# Use Node.js LTS Alpine image
FROM node:24-alpine

# Set working directory
WORKDIR /usr/src/app

# Set production environment
ENV NODE_ENV=production

# Update Alpine packages
RUN apk upgrade --no-cache

# Copy dependency files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev && npm cache clean --force

# Copy application files with correct ownership
COPY --chown=node:node . .

# Switch to non-root user
USER node

# Application port
EXPOSE 3500

# Start backend
CMD ["node", "index.js"]
