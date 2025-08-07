# 🚀 Task Management System

A full-stack task management application built with Next.js, React Query, Express.js, and PostgreSQL.

## ✨ Features

- **Complete CRUD Operations** - Create, read, update, and delete tasks
- **Real-time Updates** - Changes reflect immediately with optimistic updates
- **Status Management** - Track tasks as Pending, In Progress, or Completed
- **Due Date Tracking** - Set and monitor task deadlines
- **Responsive Design** - Works perfectly on desktop and mobile
- **Type Safety** - Full TypeScript implementation
- **Database Persistence** - PostgreSQL database with Docker setup

## 🏗️ Architecture

### Frontend (Next.js)

- **Framework**: Next.js 14 with TypeScript
- **State Management**: React Query (TanStack Query)
- **UI Components**: Custom components with Tailwind CSS
- **Forms**: React Hook Form with validation
- **API Client**: Fetch-based with error handling

### Backend (Express.js)

- **Framework**: Express.js with TypeScript
- **Architecture**: MVC pattern with clean separation
- **Database**: PostgreSQL with Prisma ORM
- **Validation**: Zod schemas for request validation
- **Testing**: Jest with comprehensive test coverage

## 🚀 Quick Start

### Option 1: Full Docker Setup (Recommended)

```bash
# Start backend (PostgreSQL + API)
cd backend
make up

# Start frontend (in new terminal)
npm run dev
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Database**: postgresql://taskuser:taskpass@localhost:5432/taskmanager

### Option 2: Manual Setup

#### Backend Setup

```bash
cd backend
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

#### Frontend Setup

```bash
npm install
npm run dev
```

## 📋 API Endpoints

| Method   | Endpoint           | Description                            |
| -------- | ------------------ | -------------------------------------- |
| `GET`    | `/api/tasks`       | Get all tasks (with filtering/sorting) |
| `POST`   | `/api/tasks`       | Create new task                        |
| `GET`    | `/api/tasks/:id`   | Get specific task                      |
| `PUT`    | `/api/tasks/:id`   | Update task                            |
| `DELETE` | `/api/tasks/:id`   | Delete task                            |
| `GET`    | `/api/tasks/stats` | Get task statistics                    |
| `GET`    | `/api/health`      | Health check                           |

## 🛠️ Development

### Backend Commands

```bash
cd backend
make up        # Start all services
make down      # Stop all services
make logs      # View logs
make test      # Run tests
make db        # Access database
make clean     # Clean up
```

### Frontend Commands

```bash
npm run dev    # Development server
npm run build  # Build for production
npm run lint   # Run linting
npm run type-check # TypeScript check
```

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test
# or
make test
```

### Frontend Tests

```bash
npm run test
```

## 📁 Project Structure

```
TMA/
├── app/                    # Next.js pages and layouts
├── components/             # React components
│   ├── tasks/             # Task-specific components
│   └── ui/                # Reusable UI components
├── lib/                   # Utilities and hooks
│   ├── api.ts            # API client
│   └── hooks/            # React Query hooks
├── backend/               # Express.js backend
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── models/       # Data access layer
│   │   ├── routes/       # API routes
│   │   ├── schemas/      # Validation schemas
│   │   └── middleware/   # Express middleware
│   ├── prisma/           # Database schema & migrations
│   └── __tests__/        # Test files
└── docs/                 # Documentation
```

## 🔧 Configuration

### Environment Variables

#### Frontend (.env.local)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

#### Backend (.env)

```bash
DATABASE_URL=postgresql://taskuser:taskpass@localhost:5432/taskmanager
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

## 🐳 Docker Support

The project includes comprehensive Docker support:

```bash
# Backend with PostgreSQL
cd backend && make up

# Frontend (separate terminal)
npm run dev
```

See `backend/DOCKER_SETUP.md` for detailed Docker instructions.

## 📊 Database Schema

```sql
CREATE TABLE tasks (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  dueDate     TIMESTAMP,
  status      TaskStatus DEFAULT 'PENDING',
  createdAt   TIMESTAMP DEFAULT now(),
  updatedAt   TIMESTAMP DEFAULT now()
);

CREATE TYPE TaskStatus AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED');
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Add tests for new functionality
5. Commit your changes: `git commit -am 'Add new feature'`
6. Push to the branch: `git push origin feature/new-feature`
7. Submit a pull request

## 📖 Documentation

- [Frontend-Backend Integration](./FRONTEND_BACKEND_SETUP.md)
- [Backend API Documentation](./backend/README.md)
- [Docker Setup Guide](./backend/DOCKER_SETUP.md)

## 🚀 Production Deployment

### Backend

- Supports Docker containerization
- PostgreSQL database (can use managed services like AWS RDS)
- Environment-based configuration
- Health checks and monitoring

### Frontend

- Next.js optimized build
- Static asset optimization
- Can deploy to Vercel, Netlify, or any hosting platform

### Deployment Options

- **Full Stack**: Docker Compose with nginx reverse proxy
- **Separated**: Frontend on Vercel, Backend on Railway/Heroku
- **Cloud**: AWS/GCP/Azure with managed databases

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🏆 Features Completed

- ✅ Full-stack application with Next.js and Express.js
- ✅ PostgreSQL database with Prisma ORM
- ✅ Complete CRUD operations
- ✅ Real-time UI updates with React Query
- ✅ Form validation and error handling
- ✅ Responsive design with Tailwind CSS
- ✅ TypeScript throughout the stack
- ✅ Docker containerization
- ✅ Comprehensive testing
- ✅ API documentation
- ✅ Production-ready deployment setup

Built with ❤️ for efficient task management!
