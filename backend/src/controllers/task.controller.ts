import { asyncHandler } from "@/middleware/error.middleware";
import { TaskModel } from "@/models/task.model";
import {
  CreateTaskInput,
  TaskParams,
  TaskQuery,
  UpdateTaskInput,
} from "@/schemas/task.schema";
import { Request, Response } from "express";

export class TaskController {
  /**
   * Create a new task
   * POST /api/tasks
   */
  static createTask = asyncHandler(async (req: Request, res: Response) => {
    const taskData: CreateTaskInput = req.body;

    const task = await TaskModel.create(taskData);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  });

  /**
   * Get all tasks with filtering and sorting
   * GET /api/tasks
   */
  static getTasks = asyncHandler(async (req: Request, res: Response) => {
    const query: TaskQuery = req.query as any;

    const { tasks, total } = await TaskModel.findMany(query);

    const totalPages = Math.ceil(total / query.limit);

    res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully",
      data: tasks,
      pagination: {
        current: query.page,
        total: totalPages,
        limit: query.limit,
        totalItems: total,
      },
    });
  });

  /**
   * Get a single task by ID
   * GET /api/tasks/:id
   */
  static getTaskById = asyncHandler(async (req: Request, res: Response) => {
    const { id }: TaskParams = req.params as any;

    const task = await TaskModel.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task retrieved successfully",
      data: task,
    });
  });

  /**
   * Update a task by ID
   * PUT /api/tasks/:id
   */
  static updateTask = asyncHandler(async (req: Request, res: Response) => {
    const { id }: TaskParams = req.params as any;
    const updateData: UpdateTaskInput = req.body;

    const task = await TaskModel.update(id, updateData);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  });

  /**
   * Delete a task by ID
   * DELETE /api/tasks/:id
   */
  static deleteTask = asyncHandler(async (req: Request, res: Response) => {
    const { id }: TaskParams = req.params as any;

    const task = await TaskModel.delete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: task,
    });
  });

  /**
   * Get task statistics
   * GET /api/tasks/stats
   */
  static getTaskStats = asyncHandler(async (req: Request, res: Response) => {
    const stats = await TaskModel.getStats();

    res.status(200).json({
      success: true,
      message: "Task statistics retrieved successfully",
      data: stats,
    });
  });
}
