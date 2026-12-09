# 公司內網版：從 web/ 原始碼建置，nginx 同時提供頁面與 /ai/ 反向代理（nginx.conf、ai-guard.js）。
# 在 repo 根目錄建置，指定本檔：docker build -f company/Dockerfile .
FROM node:20-alpine AS build
WORKDIR /src/web
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY web/ ./
# vue-cli 4（webpack 4）在 Node 17 以上要開舊版 OpenSSL 才能建置
ENV NODE_OPTIONS=--openssl-legacy-provider
RUN npx vue-cli-service build

FROM nginx:1.27-alpine
COPY --from=build /src/dist /app/dist
RUN mv /app/dist/index.html /app/index.html
COPY company/nginx.conf /etc/nginx/nginx.conf
COPY company/ai-guard.js /etc/nginx/ai-guard.js
