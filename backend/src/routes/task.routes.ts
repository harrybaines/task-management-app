import { TaskController } from "@/controllers/task.controller";
import { validate } from "@/middleware/validation.middleware";
import {
  CreateTaskSchema,
  TaskParamsSchema,
  TaskQuerySchema,
  UpdateTaskSchema,
} from "@/schemas/task.schema";
import { Router } from "express";

const router = Router();

// GET /api/tasks/stats - Get task statistics
router.get("/stats", TaskController.getTaskStats);

// GET /api/tasks - Get all tasks with filtering and sorting
router.get("/", validate({ query: TaskQuerySchema }), TaskController.getTasks);

// POST /api/tasks - Create a new task
router.post(
  "/",
  validate({ body: CreateTaskSchema }),
  TaskController.createTask
);

// GET /api/tasks/:id - Get a single task by ID
router.get(
  "/:id",
  validate({ params: TaskParamsSchema }),
  TaskController.getTaskById
);

// PUT /api/tasks/:id - Update a task by ID
router.put(
  "/:id",
  validate({ params: TaskParamsSchema, body: UpdateTaskSchema }),
  TaskController.updateTask
);

// DELETE /api/tasks/:id - Delete a task by ID
router.delete(
  "/:id",
  validate({ params: TaskParamsSchema }),
  TaskController.deleteTask
);

export default router;
