FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --registry=https://registry.npmmirror.com
COPY server.mjs refund-client.mjs register-test-webhook.mjs ./
USER node
ENV WAFFO_BRIDGE_HOST=0.0.0.0
CMD ["node", "server.mjs"]
