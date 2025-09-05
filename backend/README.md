# TODO Task Backend API

A comprehensive TODO task management backend built with Express.js and PostgreSQL, featuring Docker containerization.

## Features

- **Complete CRUD Operations**: Create, Read, Update, Delete todos
- **Rich Data Model**: Supports Name, Content, Remarks, Time, Date, Location, Creator fields
- **Input Validation**: Comprehensive validation middleware for data integrity
- **PostgreSQL Database**: Robust database with proper schema design
- **Docker Support**: Easy deployment with Docker Compose
- **RESTful API**: Clean and intuitive API endpoints
- **Error Handling**: Proper error responses and logging

## Database Schema

The `todos` table includes the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | SERIAL | Yes | Primary key (auto-generated) |
| name | VARCHAR(255) | Yes | Task name |
| content | TEXT | Yes | Task description/content |
| remarks | TEXT | No | Additional remarks |
| time | TIME | No | Scheduled time (HH:MM:SS) |
| date | DATE | No | Scheduled date (YYYY-MM-DD) |
| location | VARCHAR(255) | No | Task location |
| creator | VARCHAR(255) | Yes | Task creator |
| created_at | TIMESTAMP | Auto | Creation timestamp |
| updated_at | TIMESTAMP | Auto | Last update timestamp |

## API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/` | API documentation |
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get todo by ID |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| DELETE | `/api/todos/:id` | Delete todo |
| GET | `/api/todos/creator/:creator` | Get todos by creator |

### Request/Response Examples

#### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "name": "Complete project documentation",
  "content": "Write comprehensive documentation for the TODO API",
  "remarks": "High priority task",
  "time": "14:30:00",
  "date": "2024-01-15",
  "location": "Office",
  "creator": "john_doe"
}
```

#### Response Format
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Complete project documentation",
    "content": "Write comprehensive documentation for the TODO API",
    "remarks": "High priority task",
    "time": "14:30:00",
    "date": "2024-01-15",
    "location": "Office",
    "creator": "john_doe",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  },
  "message": "Todo created successfully"
}
```

## Quick Start

### Prerequisites
- Docker and Docker Compose

### Run with Docker (One Command!)

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd docker-compose-example
   ```

2. **Start everything**:
   ```bash
   docker-compose up -d
   ```

3. **That's it!** The API will be available at `http://localhost:3000`

The `.env` file is included in the repository for easy setup - no configuration needed!

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables** (`.env` file):
   ```env
   POSTGRES_HOST=localhost
   POSTGRES_PORT=5432
   POSTGRES_USER=user123
   POSTGRES_PASSWORD=password123
   POSTGRES_DB=db123
   ```

3. **Start PostgreSQL database** (using Docker):
   ```bash
   docker-compose up -d db
   ```

4. **Start the server**:
   ```bash
   npm start
   ```

## Testing

Use the provided `test.rest` file with REST Client extension in VS Code, or use any HTTP client like Postman or curl.

### Example Tests:

```bash
# Health check
curl http://localhost:3000/health

# Get all todos
curl http://localhost:3000/api/todos

# Create a todo
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Todo",
    "content": "This is a test todo",
    "creator": "test_user"
  }'
```

## Validation Rules

- **Name**: Required, max 255 characters
- **Content**: Required, no length limit
- **Creator**: Required, max 255 characters
- **Location**: Optional, max 255 characters
- **Time**: Optional, format HH:MM or HH:MM:SS
- **Date**: Optional, format YYYY-MM-DD
- **Remarks**: Optional, no length limit

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

## Project Structure

```
├── controllers/
│   └── todoController.js    # Business logic for todos
├── db/
│   └── init.js             # Database initialization
├── middleware/
│   └── validation.js       # Input validation middleware
├── models/
│   └── todoModel.js        # Database model for todos
├── routes/
│   └── todoRoutes.js       # API route definitions
├── db.js                   # Database connection
├── server.js               # Main application entry point
├── docker-compose.yaml     # Docker services configuration
├── Dockerfile              # Container configuration
└── test.rest              # API testing file
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| POSTGRES_HOST | Database host | db |
| POSTGRES_PORT | Database port | 5432 |
| POSTGRES_USER | Database user | user123 |
| POSTGRES_PASSWORD | Database password | password123 |
| POSTGRES_DB | Database name | db123 |

## Contributing

1. Follow the existing code structure
2. Add proper validation for new fields
3. Update tests when adding new endpoints
4. Maintain consistent error handling
