FROM node:20-slim AS builder

WORKDIR /app

# Install root dependencies
COPY package.json package-lock.json* ./
RUN npm ci

# Install server dependencies
COPY server/package.json server/package-lock.json* ./server/
RUN cd server && npm ci

# Copy source
COPY . .

# Build client
RUN npm run build:client

# Build server
RUN cd server && npx tsc

# --- Production image ---
FROM node:20-slim AS runner

WORKDIR /app

# Install production server dependencies only
COPY server/package.json server/package-lock.json* ./server/
RUN cd server && npm ci --omit=dev

# Copy built client
COPY --from=builder /app/dist/client ./dist/client

# Copy built server
COPY --from=builder /app/server/dist ./server/dist

# Copy static assets and content
COPY --from=builder /app/public ./dist/client
COPY --from=builder /app/content ./content

# Create data directory
RUN mkdir -p /data/uploads

ENV NODE_ENV=production
ENV DATA_DIR=/data
ENV SQLITE_PATH=/data/assessments.sqlite
ENV UPLOAD_DIR=/data/uploads

EXPOSE 3000

CMD ["node", "server/dist/index.js"]
