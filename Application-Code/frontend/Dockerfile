
# Stage 1: Build React application
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# Stage 2: Serve production build
FROM nginx:alpine AS runtime

# Upgrade Alpine packages
RUN apk update && apk upgrade --no-cache \
    && rm -rf /var/cache/apk/*

# Copy React production build
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
