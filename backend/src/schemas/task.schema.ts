import { z } from "zod";

export const TaskStatus = z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]);

export const CreateTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(255, "Title must be less than 255 characters"),
  description: z.string().optional(),
  dueDate: z.string().datetime().optional().or(z.date().optional()),
  status: TaskStatus.optional().default("PENDING"),
});

export const UpdateTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(255, "Title must be less than 255 characters")
    .optional(),
  description: z.string().optional(),
  dueDate: z
    .string()
    .datetime()
    .optional()
    .or(z.date().optional())
    .or(z.null()),
  status: TaskStatus.optional(),
});

export const TaskParamsSchema = z.object({
  id: z.string().cuid("Invalid task ID format"),
});

export const TaskQuerySchema = z.object({
  sortBy: z.enum(["dueDate", "status", "createdAt", "title"]).optional(),
  sortOrder: z.enum(["asc", "desc"]).optional().default("asc"),
  status: TaskStatus.optional(),
  page: z
    .string()
    .transform(Number)
    .pipe(z.number().min(1))
    .optional()
    .default("1"),
  limit: z
    .string()
    .transform(Number)
    .pipe(z.number().min(1).max(100))
    .optional()
    .default("10"),
});

export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
export type TaskParams = z.infer<typeof TaskParamsSchema>;
export type TaskQuery = z.infer<typeof TaskQuerySchema>;
export type TaskStatusType = z.infer<typeof TaskStatus>;
