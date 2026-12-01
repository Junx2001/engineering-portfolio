# Stage 1: Build
FROM node:24-alpine AS builder

WORKDIR /app

# Copy package files first for layer caching
COPY package.json package-lock.json* ./

# Install dependencies
# No third-party build dependencies.

# Copy source files
COPY . .

# Build the application
RUN npm run build

# Stage 2: Production
FROM nginx:alpine AS production

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built assets from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Add healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:80/ || exit 1

# Expose port
EXPOSE 80

# Labels
LABEL maintainer="Joharisoa Ratsirarson <ratsirarsonj@gmail.com>"
LABEL description="Senior Software Engineer Portfolio"
LABEL version="1.0.0"

CMD ["nginx", "-g", "daemon off;"]

