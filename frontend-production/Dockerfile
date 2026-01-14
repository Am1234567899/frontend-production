FROM node:22-alpine AS builder
LABEL maintainer="iland-team@example.com"
LABEL version="1.0"
LABEL description="iLand Design Frontend - Production Build"
WORKDIR /app
COPY package*.json ./
RUN npm install --ignore-scripts && \
    npm cache clean --force
COPY . .
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
ENV NODE_OPTIONS="--max-old-space-size=4096"
ENV NODE_ENV=production
RUN npm run build
FROM node:22-alpine

LABEL maintainer="iland-team@example.com"
LABEL version="1.0"
LABEL description="iLand Design Frontend - Production Runtime"
RUN npm install -g serve@14.2.4 && \
    apk add --no-cache curl && \
    npm cache clean --force
WORKDIR /app
COPY --from=builder /app/dist ./dist

RUN addgroup -g 1001 -S appuser && \
    adduser -S -D -H -u 1001 -h /app -s /sbin/nologin -G appuser -g appuser appuser && \
    chown -R appuser:appuser /app
USER appuser

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD curl --fail http://localhost:3000/ || exit 1
    
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000", "--no-clipboard", "--no-port-switching"]
