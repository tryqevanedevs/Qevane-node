FROM node:22-bookworm-slim
WORKDIR /app
COPY src ./src
COPY package.json ./
USER node
CMD ["node","src/main.js"]
