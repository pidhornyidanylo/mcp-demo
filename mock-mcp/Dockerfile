FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm install typescript ts-node @types/node --save-dev

EXPOSE 4000

CMD ["npx", "ts-node", "server.ts"]