# Use supported Node.js LTS Alpine image
FROM node:24-alpine

# Set working directory
WORKDIR /usr/src/app

# Set production environment
ENV NODE_ENV=production

# Update Alpine packages
RUN apk upgrade --no-cache

# Copy package dependency files
COPY --chown=node:node package.json package-lock.json ./

# Install production dependencies
RUN npm ci --omit=dev \
    && npm cache clean --force

# Copy only required application entry point
COPY --chown=node:node index.js ./

# Run as non-root user
USER node

# Backend application port
EXPOSE 3500

# Start backend application
CMD ["node", "index.js"]
