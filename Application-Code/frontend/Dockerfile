FROM node:20-alpine AS build
WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY public ./public
COPY src ./src

ARG REACT_APP_BACKEND_URL
ENV REACT_APP_BACKEND_URL=$REACT_APP_BACKEND_URL

RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY --from=build /usr/src/app/build /usr/share/nginx/html
USER nginx
