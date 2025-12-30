FROM node:18-alpine
WORKDIR /usr/src/app
COPY package.json pnpm-lock.yaml* ./
RUN npm install -g pnpm@latest || true
RUN pnpm install --frozen-lockfile --prod || pnpm install
COPY . .
EXPOSE 8080
CMD ["node", "src/index.js"]


