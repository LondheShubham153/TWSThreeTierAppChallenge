FROM node:24-alpine AS build
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY public ./public
COPY src ./src
ENV REACT_APP_BACKEND_URL=/api/tasks
ENV CI=false
RUN npm run build

FROM node:24-alpine
WORKDIR /usr/src/app
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
COPY server.js ./
COPY --from=build /usr/src/app/build ./build
USER node
EXPOSE 3000
CMD ["node", "server.js"]
