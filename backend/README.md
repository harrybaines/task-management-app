# Task Management API Backend

A well-structured, production-ready Express.js API backend for a task management system built with TypeScript, following MVC architecture patterns.

## 🚀 Features

- **RESTful API** - Complete CRUD operations for task management
- **MVC Architecture** - Clean separation of concerns with Models, Views, and Controllers
- **Type Safety** - Full TypeScript implementation with strict typing
- **Validation** - Request validation using Zod schemas
- **Database** - SQLite with Prisma ORM for easy development and PostgreSQL-ready for production
- **Testing** - Comprehensive unit tests with Jest and Supertest
- **Security** - Helmet for security headers, CORS configuration
- **Error Handling** - Centralized error handling with proper HTTP status codes
- **Documentation** - Detailed API documentation and setup instructions

## 📋 API Endpoints

### Tasks

| Method   | Endpoint           | Description                              |
| -------- | ------------------ | ---------------------------------------- |
| `GET`    | `/api/tasks`       | Get all tasks with filtering and sorting |
| `POST`   | `/api/tasks`       | Create a new task                        |
| `GET`    | `/api/tasks/:id`   | Get a specific task by ID                |
| `PUT`    | `/api/tasks/:id`   | Update a specific task                   |
| `DELETE` | `/api/tasks/:id`   | Delete a specific task                   |
| `GET`    | `/api/tasks/stats` | Get task statistics                      |

### Health Check

| Method | Endpoint      | Description         |
| ------ | ------------- | ------------------- |
| `GET`  | `/api/health` | Server health check |

## 🛠️ Installation & Setup

### Quick Start with Docker (Recommended)

The easiest way to run the entire stack is using Docker:

```bash
cd backend

# One command to rule them all! 🚀
make up
```

This will:

- Start PostgreSQL database
- Run database migrations
- Seed the database with sample data
- Start the API server

**Available at:**

- API: `http://localhost:3001`
- Database: `postgresql://taskuser:taskpass@localhost:5432/taskmanager`

### Other Docker Commands

```bash
make help    # Show all available commands
make down    # Stop all services
make logs    # View logs
make clean   # Clean up everything
make dev     # Development mode with hot reload
make test    # Run tests
make shell   # Access app container
make db      # Access PostgreSQL shell
```

### Manual Setup (Alternative)

If you prefer to run without Docker:

#### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

#### 1. Install Dependencies

```bash
cd backend
npm install
```

#### 2. Environment Setup

Create a `.env` file in the backend directory:

```bash
# Database (adjust for your PostgreSQL setup)
DATABASE_URL="postgresql://username:password@localhost:5432/taskmanager"

# Server
PORT=3001
NODE_ENV=development

# CORS
CORS_ORIGIN="http://localhost:3000"

# Optional: Seed database on startup
SEED_DB=true
```

#### 3. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Create and run initial migration
npm run db:migrate

# Seed the database with sample data
npm run db:seed
```

#### 4. Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3001`

## 🧪 Testing

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage

The test suite covers:

- All CRUD operations
- Input validation
- Error handling
- Edge cases
- API response formats

## 📁 Project Structure

```
backend/
├── src/
│   ├── __tests__/          # Test files
│   │   ├── setup.ts
│   │   └── task.test.ts
│   ├── config/             # Configuration files
│   │   └── env.ts
│   ├── controllers/        # Request handlers
│   │   └── task.controller.ts
│   ├── lib/                # Shared libraries
│   │   └── prisma.ts
│   ├── middleware/         # Express middleware
│   │   ├── error.middleware.ts
│   │   └── validation.middleware.ts
│   ├── models/             # Data access layer
│   │   └── task.model.ts
│   ├── prisma/             # Database related files
│   │   └── seed.ts
│   ├── routes/             # API routes
│   │   ├── index.ts
│   │   └── task.routes.ts
│   ├── schemas/            # Zod validation schemas
│   │   └── task.schema.ts
│   ├── app.ts              # Express app configuration
│   └── server.ts           # Server entry point
├── prisma/
│   └── schema.prisma       # Database schema
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## 📊 API Usage Examples

### Create a Task

```bash
POST /api/tasks
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation",
  "status": "PENDING",
  "dueDate": "2024-12-31T23:59:59.000Z"
}
```

### Get All Tasks with Filtering

```bash
GET /api/tasks?status=PENDING&sortBy=dueDate&sortOrder=asc&page=1&limit=10
```

### Update a Task

```bash
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Updated task title",
  "status": "COMPLETED"
}
```

### Response Format

All API responses follow this consistent format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...},
  "pagination": {
    "current": 1,
    "total": 5,
    "limit": 10,
    "totalItems": 42
  }
}
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio
- `npm run db:push` - Push schema changes to database
- `npm run db:seed` - Seed database with sample data

## 🐳 Docker Deployment

### Docker Compose (Recommended)

The project includes a complete Docker setup with PostgreSQL:

```bash
# Quick start
make up

# Or using docker-compose directly
docker-compose up --build
```

### Docker Commands Reference

| Command      | Description                      |
| ------------ | -------------------------------- |
| `make up`    | Start all services               |
| `make down`  | Stop all services                |
| `make build` | Build Docker images              |
| `make logs`  | View service logs                |
| `make clean` | Clean up containers and volumes  |
| `make dev`   | Development mode with hot reload |
| `make test`  | Run tests in container           |
| `make shell` | Access app container shell       |
| `make db`    | Access PostgreSQL shell          |

### Docker Environment Variables

The Docker setup uses these environment variables:

```bash
DATABASE_URL=postgresql://taskuser:taskpass@postgres:5432/taskmanager
PORT=3001
NODE_ENV=production
CORS_ORIGIN=http://localhost:3000
SEED_DB=true
```

## 🌐 Production Deployment

### Environment Configuration

For production deployment, update your environment variables:

```bash
NODE_ENV=production
DATABASE_URL="postgresql://user:password@host:port/database"
PORT=3001
CORS_ORIGIN="https://yourdomain.com"
```

### Database Migration

For production with PostgreSQL:

1. Update `prisma/schema.prisma` to use PostgreSQL:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Run migrations:

```bash
npm run db:migrate
```

### Deployment Options

1. **Docker**

   - Create Dockerfile for containerization
   - Use docker-compose for multi-service setup

2. **Cloud Platforms**

   - **Heroku**: Easy deployment with built-in PostgreSQL
   - **Vercel**: Serverless deployment with Vercel Postgres
   - **Railway**: Simple deployment with managed PostgreSQL
   - **AWS/GCP/Azure**: Full control with managed databases

3. **Production Considerations**
   - Use a process manager (PM2)
   - Set up proper logging (Winston)
   - Implement rate limiting
   - Add API authentication/authorization
   - Set up monitoring and health checks
   - Use a reverse proxy (Nginx)
   - Implement caching (Redis)
   - Set up automated backups

### Security Enhancements for Production

- Enable HTTPS
- Implement rate limiting
- Add API authentication (JWT)
- Input sanitization
- SQL injection protection (handled by Prisma)
- Environment variable validation
- Security headers (already implemented with Helmet)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details
