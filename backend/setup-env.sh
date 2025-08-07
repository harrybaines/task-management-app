#!/bin/bash

# Setup script for Task Management Backend

echo "🔧 Setting up Task Management Backend Environment..."

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
  echo "📝 Creating .env file..."
  cat << EOF > .env
# Database Configuration
DATABASE_URL="postgresql://taskuser:taskpass@localhost:5432/taskmanager"

# Server Configuration
PORT=3001
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
EOF
  echo "✅ .env file created!"
else
  echo "⚠️  .env file already exists, skipping creation"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔨 Generating Prisma client..."
npm run db:generate

echo "🎉 Setup complete!"
echo ""
echo "To start the development environment:"
echo "  1. Start PostgreSQL: make up (or docker-compose up postgres -d)"
echo "  2. Run migrations: npm run db:migrate"
echo "  3. Seed database (optional): npm run db:seed"
echo "  4. Start development server: npm run dev"
echo ""
echo "Or use Docker for everything:"
echo "  make dev"