import { type Task } from "@/lib/api";

export const dummyTasks: Task[] = [
  {
    id: "1",
    title: "Design user interface",
    description: "Create wireframes and mockups for the new dashboard",
    dueDate: "2025-01-15",
    status: "In Progress",
    createdAt: "2025-01-01",
  },
  {
    id: "2",
    title: "Implement authentication",
    description: "Set up user login and registration system",
    dueDate: "2025-01-20",
    status: "Pending",
    createdAt: "2025-01-02",
  },
  {
    id: "3",
    title: "Write unit tests",
    description: "Add comprehensive test coverage for core components",
    dueDate: "2025-01-10",
    status: "Completed",
    createdAt: "2024-12-28",
  },
  {
    id: "4",
    title: "Deploy to production",
    description: "Set up CI/CD pipeline and deploy application",
    dueDate: "2025-01-25",
    status: "Pending",
    createdAt: "2025-01-03",
  },
  {
    id: "5",
    title: "Code review",
    description: "Review pending pull requests",
    status: "Completed",
    createdAt: "2025-01-04",
  },
  {
    id: "6",
    title: "Update documentation",
    description: "Update API documentation and user guides",
    dueDate: "2025-01-30",
    status: "Pending",
    createdAt: "2025-01-05",
  },
  {
    id: "7",
    title: "Performance optimization",
    description: "Optimize database queries and improve response times",
    dueDate: "2025-02-01",
    status: "In Progress",
    createdAt: "2025-01-06",
  },
];
