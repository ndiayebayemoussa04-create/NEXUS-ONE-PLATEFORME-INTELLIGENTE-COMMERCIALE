# ==============================================================================
# NEXUS ONE — Multi-Stage Production Dockerfile
# ==============================================================================

FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package.json bun.lock* ./

# Install dependencies
RUN npm install

# Copy application source
COPY . .

# Build production assets
RUN npm run build

# ==============================================================================
# Production Runtime Image
# ==============================================================================
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV DEMO_MODE=true

# Copy package and node_modules
COPY package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./
COPY --from=builder /app/docs ./docs
COPY --from=builder /app/scripts ./scripts

EXPOSE 3000

CMD ["npx", "tsx", "server.ts"]
