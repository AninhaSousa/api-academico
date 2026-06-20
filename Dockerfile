FROM node:20-alpine

WORKDIR /app

# Copia apenas manifesto primeiro (cache de layers)
COPY package*.json ./
RUN npm ci --omit=dev

# Copia o restante do código
COPY . .

EXPOSE 3000

CMD ["node", "server.js"]