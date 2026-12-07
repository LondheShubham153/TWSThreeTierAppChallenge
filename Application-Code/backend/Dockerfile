FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

USER node

EXPOSE 3500

CMD ["node", "index.js"]
