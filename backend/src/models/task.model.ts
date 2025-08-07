import { Task, TaskStatus, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  CreateTaskInput,
  UpdateTaskInput,
  TaskQuery,
} from "@/schemas/task.schema";

export class TaskModel {
  /**
   * Create a new task
   */
  static async create(data: CreateTaskInput): Promise<Task> {
    const taskData: Prisma.TaskCreateInput = {
      title: data.title,
      description: data.description,
      status: (data.status as TaskStatus) || "PENDING",
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
    };

    return await prisma.task.create({
      data: taskData,
    });
  }

  /**
   * Find all tasks with optional filtering and sorting
   */
  static async findMany(
    query: TaskQuery
  ): Promise<{ tasks: Task[]; total: number }> {
    const { sortBy, sortOrder, status, page, limit } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.TaskWhereInput = status ? { status } : {};

    const orderBy: Prisma.TaskOrderByWithRelationInput = sortBy
      ? { [sortBy]: sortOrder }
      : { createdAt: "desc" };

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        orderBy,
        skip,
        take: limit,
      }),
      prisma.task.count({ where }),
    ]);

    return { tasks, total };
  }

  /**
   * Find a task by ID
   */
  static async findById(id: string): Promise<Task | null> {
    return await prisma.task.findUnique({
      where: { id },
    });
  }

  /**
   * Update a task by ID
   */
  static async update(id: string, data: UpdateTaskInput): Promise<Task | null> {
    try {
      const updateData: Prisma.TaskUpdateInput = {};

      if (data.title !== undefined) updateData.title = data.title;
      if (data.description !== undefined)
        updateData.description = data.description;
      if (data.status !== undefined)
        updateData.status = data.status as TaskStatus;
      if (data.dueDate !== undefined) {
        updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
      }

      return await prisma.task.update({
        where: { id },
        data: updateData,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        return null; // Task not found
      }
      throw error;
    }
  }

  /**
   * Delete a task by ID
   */
  static async delete(id: string): Promise<Task | null> {
    try {
      return await prisma.task.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        return null; // Task not found
      }
      throw error;
    }
  }

  /**
   * Get task statistics
   */
  static async getStats(): Promise<{
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
  }> {
    const [total, pending, inProgress, completed] = await Promise.all([
      prisma.task.count(),
      prisma.task.count({ where: { status: "PENDING" } }),
      prisma.task.count({ where: { status: "IN_PROGRESS" } }),
      prisma.task.count({ where: { status: "COMPLETED" } }),
    ]);

    return { total, pending, inProgress, completed };
  }
}
