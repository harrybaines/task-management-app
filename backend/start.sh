#!/bin/sh
set -e

echo "🚀 Starting Task Management API..."

# Wait for database to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
until pg_isready -h postgres -U taskuser -d taskmanager; do
  echo "PostgreSQL is unavailable - sleeping"
  sleep 2
done

echo "✅ PostgreSQL is ready!"

# Run database migrations
echo "🔄 Running database migrations..."
npx prisma migrate deploy

# Generate Prisma client (ensure it's up to date)
echo "⚙️  Generating Prisma client..."
npx prisma generate

# Seed the database (only if not in production or if SEED_DB is set)
if [ "$NODE_ENV" != "production" ] || [ "$SEED_DB" = "true" ]; then
  echo "🌱 Seeding database..."
  npx tsx src/prisma/seed.ts
fi

echo "🎉 Database setup completed!"

# Start the application
echo "🏃 Starting the application..."
exec node dist/server.js