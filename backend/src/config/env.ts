export const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://taskuser:taskpass@localhost:5432/taskmanager",
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:3000",
};
