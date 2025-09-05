# Multi-stage Dockerfile for Todo App (Frontend + Backend)
FROM node:20-alpine AS frontend-builder

# Set working directory for frontend build
WORKDIR /app/frontend

# Copy frontend package files
COPY frontend/package*.json ./

# Install all dependencies (including dev dependencies for build)
RUN npm ci

# Copy frontend source code
COPY frontend/ ./

# Build frontend for production
RUN npm run build

# Backend stage
FROM node:20-alpine AS backend

# Install PostgreSQL client and wget for health checks
RUN apk add --no-cache postgresql-client wget

# Set working directory
WORKDIR /app

# Copy backend package files
COPY backend/package*.json ./

# Install backend dependencies
RUN npm ci --only=production

# Copy backend source code
COPY backend/ ./

# Copy built frontend from frontend-builder stage
COPY --from=frontend-builder /app/frontend/dist ./public

# Install express for serving static files
RUN npm install express

# Create a simple static file server using ES module syntax
RUN echo 'import express from "express"; import path from "path"; import { fileURLToPath } from "url"; const __filename = fileURLToPath(import.meta.url); const __dirname = path.dirname(__filename); const app = express(); app.use(express.static(path.join(__dirname, "public"))); app.get("*", (req, res) => { res.sendFile(path.join(__dirname, "public", "index.html")); }); const PORT = process.env.FRONTEND_PORT || 3001; app.listen(PORT, () => console.log(`Frontend server running on port ${PORT}`));' > serve-frontend.mjs

# Expose ports
EXPOSE 3000 3001

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000
ENV FRONTEND_PORT=3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Create startup script with clear user instructions
RUN echo '#!/bin/sh' > start.sh && \
    echo 'echo "🚀 Starting Todo App..."' >> start.sh && \
    echo 'echo "📦 Starting backend server..."' >> start.sh && \
    echo 'node server.js &' >> start.sh && \
    echo 'echo "🎨 Starting frontend server..."' >> start.sh && \
    echo 'node serve-frontend.mjs &' >> start.sh && \
    echo 'sleep 3' >> start.sh && \
    echo 'echo ""' >> start.sh && \
    echo 'echo "Todo App is ready!"' >> start.sh && \
    echo 'echo "Frontend: http://localhost:3001"' >> start.sh && \
    echo 'echo "Backend API: http://localhost:3000"' >> start.sh && \
    echo 'echo ""' >> start.sh && \
    echo 'echo "Press Ctrl+C to stop the application"' >> start.sh && \
    echo 'wait' >> start.sh && \
    chmod +x start.sh

# Start both servers
CMD ["./start.sh"]
