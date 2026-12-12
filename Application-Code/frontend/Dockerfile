FROM node:24-alpine
WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY public ./public
COPY src ./src

ENV REACT_APP_BACKEND_URL=/api/tasks
ENV DANGEROUSLY_DISABLE_HOST_CHECK=true
ENV CI=true

RUN mkdir -p node_modules/.cache && chown -R node:node node_modules/.cache
USER node

EXPOSE 3000
CMD ["npm", "start"]
