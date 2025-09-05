# Todo App - Docker Setup

This Docker setup bundles both the frontend (React + TypeScript + Vite) and backend (Node.js + Express + PostgreSQL) into a single container for easy deployment.

## Quick Start

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd Todo
   ```

2. **Run with Docker Compose (One Command)**

   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000

## Environment Variables

`.env` modify as needed:

## Services

- **Frontend**: React + TypeScript + Vite (served on port 3001)
- **Backend**: Node.js + Express API (served on port 3000)
- **Database**: PostgreSQL (port 5432)

## Development

For development, you can still run the services separately:

```bash
# Backend only
cd backend
docker-compose up

# Frontend only
cd frontend
npm run dev
```
