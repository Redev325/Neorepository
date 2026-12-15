FROM node:24-alpine

ENV NODE_ENV=production
ENV PORT=8080
WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund

COPY proxy-server.js ./
COPY api/proxy.js ./api/proxy.js

EXPOSE 8080
CMD ["npm", "run", "start:proxy"]
