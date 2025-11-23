FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN ls -la src/

RUN npm run build

RUN ls -la dist/

EXPOSE 3000

CMD ["sh", "-c", "sleep 15 && npm run seed && node dist/main.js"]
