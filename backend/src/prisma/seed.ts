import { PrismaClient, TaskStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Clear existing data
  await prisma.task.deleteMany();

  // Create sample tasks with diverse examples
  const tasks = [
    {
      title: "Complete project documentation",
      description:
        "Write comprehensive documentation for the task management API including setup instructions, endpoint documentation, and usage examples",
      status: "PENDING" as TaskStatus,
      dueDate: new Date("2024-12-31"),
    },
    {
      title: "Implement user authentication",
      description:
        "Add JWT-based authentication system with refresh tokens and role-based access control",
      status: "IN_PROGRESS" as TaskStatus,
      dueDate: new Date("2024-12-25"),
    },
    {
      title: "Set up CI/CD pipeline",
      description:
        "Configure GitHub Actions for automated testing, linting, and deployment to staging and production environments",
      status: "COMPLETED" as TaskStatus,
      dueDate: new Date("2024-12-20"),
    },
    {
      title: "Database optimization",
      description:
        "Optimize database queries, add proper indexing, and implement connection pooling for better performance",
      status: "PENDING" as TaskStatus,
      dueDate: new Date("2025-01-15"),
    },
    {
      title: "Write unit tests",
      description:
        "Achieve 80% test coverage for all API endpoints using Jest and supertest",
      status: "IN_PROGRESS" as TaskStatus,
      dueDate: new Date("2024-12-28"),
    },
    {
      title: "Frontend integration",
      description:
        "Integrate the backend API with the Next.js frontend application",
      status: "COMPLETED" as TaskStatus,
      dueDate: new Date("2024-12-15"),
    },
    {
      title: "Error handling improvements",
      description:
        "Implement comprehensive error handling with proper HTTP status codes and error messages",
      status: "PENDING" as TaskStatus,
      dueDate: new Date("2025-01-05"),
    },
    {
      title: "API rate limiting",
      description:
        "Implement rate limiting to prevent API abuse and ensure fair usage",
      status: "PENDING" as TaskStatus,
      dueDate: new Date("2025-01-10"),
    },
    {
      title: "Data validation",
      description:
        "Add comprehensive data validation using Zod schemas for all endpoints",
      status: "COMPLETED" as TaskStatus,
      dueDate: new Date("2024-12-10"),
    },
    {
      title: "Performance monitoring",
      description:
        "Set up application performance monitoring and logging with structured logs",
      status: "IN_PROGRESS" as TaskStatus,
      dueDate: new Date("2025-01-20"),
    },
    {
      title: "Email notifications",
      description:
        "Implement email notifications for task deadlines and status changes",
      status: "PENDING" as TaskStatus,
      dueDate: new Date("2025-02-01"),
    },
    {
      title: "Mobile app API support",
      description:
        "Extend API to support mobile application requirements and offline sync",
      status: "PENDING" as TaskStatus,
    },
    {
      title: "Backup and recovery",
      description:
        "Implement automated database backups and disaster recovery procedures",
      status: "PENDING" as TaskStatus,
      dueDate: new Date("2025-01-25"),
    },
    {
      title: "Security audit",
      description:
        "Conduct comprehensive security audit and fix identified vulnerabilities",
      status: "PENDING" as TaskStatus,
      dueDate: new Date("2025-02-15"),
    },
    {
      title: "API documentation",
      description:
        "Create interactive API documentation using Swagger/OpenAPI specifications",
      status: "IN_PROGRESS" as TaskStatus,
      dueDate: new Date("2024-12-30"),
    },
  ];

  for (const task of tasks) {
    await prisma.task.create({
      data: task,
    });
  }

  console.log("✅ Database seeded successfully!");
  console.log(`📊 Created ${tasks.length} sample tasks`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
