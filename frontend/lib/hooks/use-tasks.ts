import {
  ApiError,
  tasksApi,
  type Task,
  type TaskQuery,
  type UpdateTaskInput,
} from "@/lib/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// Query keys
export const QUERY_KEYS = {
  TASKS: ["tasks"] as const,
  TASK: (id: string) => ["tasks", id] as const,
  TASK_STATS: ["tasks", "stats"] as const,
  HEALTH: ["health"] as const,
} as const;

// Custom hook for fetching all tasks with filtering and sorting
export function useTasks(query: TaskQuery = {}) {
  return useQuery({
    queryKey: [...QUERY_KEYS.TASKS, query],
    queryFn: () => tasksApi.getTasks(query),
    staleTime: 30 * 1000, // 30 seconds
    retry: (failureCount, error) => {
      // Don't retry on 4xx errors, only on network/5xx errors
      if (
        error instanceof ApiError &&
        error.status >= 400 &&
        error.status < 500
      ) {
        return false;
      }
      return failureCount < 2;
    },
  });
}

// Custom hook for fetching a single task
export function useTask(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.TASK(id),
    queryFn: () => tasksApi.getTask(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error) => {
      if (error instanceof ApiError && error.status === 404) {
        return false; // Don't retry on 404
      }
      return failureCount < 2;
    },
  });
}

// Custom hook for task statistics
export function useTaskStats() {
  return useQuery({
    queryKey: QUERY_KEYS.TASK_STATS,
    queryFn: tasksApi.getTaskStats,
    staleTime: 60 * 1000, // 1 minute
    retry: 2,
  });
}

// Custom hook for health check
export function useHealthCheck() {
  return useQuery({
    queryKey: QUERY_KEYS.HEALTH,
    queryFn: tasksApi.healthCheck,
    staleTime: 30 * 1000, // 30 seconds
    retry: 1,
    refetchInterval: 60 * 1000, // Check every minute
  });
}

// Custom hook for creating a task
export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tasksApi.createTask,
    onSuccess: (newTask) => {
      // Invalidate and refetch tasks queries to get fresh data
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASKS });

      // Invalidate stats
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASK_STATS });

      // Optimistically add the new task to existing queries
      queryClient.setQueriesData(
        { queryKey: QUERY_KEYS.TASKS },
        (oldData: any) => {
          if (oldData?.tasks) {
            return {
              ...oldData,
              tasks: [newTask, ...oldData.tasks],
              pagination: {
                ...oldData.pagination,
                totalItems: oldData.pagination.totalItems + 1,
              },
            };
          }
          return oldData;
        }
      );

      toast.success("Task created successfully");
    },
    onError: (error: ApiError) => {
      toast.error(`Failed to create task: ${error.message}`);
    },
  });
}

// Custom hook for updating a task
export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskInput }) =>
      tasksApi.updateTask(id, data),
    onSuccess: (updatedTask) => {
      // Update the specific task in cache
      queryClient.setQueryData(QUERY_KEYS.TASK(updatedTask.id), updatedTask);

      // Update the task in all tasks queries
      queryClient.setQueriesData(
        { queryKey: QUERY_KEYS.TASKS },
        (oldData: any) => {
          if (oldData?.tasks) {
            return {
              ...oldData,
              tasks: oldData.tasks.map((task: Task) =>
                task.id === updatedTask.id ? updatedTask : task
              ),
            };
          }
          return oldData;
        }
      );

      // Invalidate stats to get fresh counts
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASK_STATS });

      toast.success("Task updated successfully");
    },
    onError: (error: ApiError) => {
      toast.error(`Failed to update task: ${error.message}`);
    },
  });
}

// Custom hook for deleting a task
export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tasksApi.deleteTask,
    onSuccess: (deletedTask) => {
      // Remove the task from individual task cache
      queryClient.removeQueries({ queryKey: QUERY_KEYS.TASK(deletedTask.id) });

      // Remove the task from all tasks queries
      queryClient.setQueriesData(
        { queryKey: QUERY_KEYS.TASKS },
        (oldData: any) => {
          if (oldData?.tasks) {
            return {
              ...oldData,
              tasks: oldData.tasks.filter(
                (task: Task) => task.id !== deletedTask.id
              ),
              pagination: {
                ...oldData.pagination,
                totalItems: Math.max(0, oldData.pagination.totalItems - 1),
              },
            };
          }
          return oldData;
        }
      );

      // Invalidate stats
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASK_STATS });

      toast.success("Task deleted successfully");
    },
    onError: (error: ApiError) => {
      toast.error(`Failed to delete task: ${error.message}`);
    },
  });
}

// Optimistic update helpers
export function useOptimisticTaskUpdate() {
  const queryClient = useQueryClient();

  const optimisticallyUpdateTask = (taskId: string, updates: Partial<Task>) => {
    // Update individual task cache
    queryClient.setQueryData(
      QUERY_KEYS.TASK(taskId),
      (oldTask: Task | undefined) => {
        return oldTask ? { ...oldTask, ...updates } : undefined;
      }
    );

    // Update task in all tasks queries
    queryClient.setQueriesData(
      { queryKey: QUERY_KEYS.TASKS },
      (oldData: any) => {
        if (oldData?.tasks) {
          return {
            ...oldData,
            tasks: oldData.tasks.map((task: Task) =>
              task.id === taskId ? { ...task, ...updates } : task
            ),
          };
        }
        return oldData;
      }
    );
  };

  const revertOptimisticUpdate = (taskId?: string) => {
    if (taskId) {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASK(taskId) });
    }
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASKS });
  };

  return { optimisticallyUpdateTask, revertOptimisticUpdate };
}

// Helper hook for status transitions with optimistic updates
export function useTaskStatusUpdate() {
  const updateTask = useUpdateTask();
  const { optimisticallyUpdateTask, revertOptimisticUpdate } =
    useOptimisticTaskUpdate();

  const updateTaskStatus = (
    taskId: string,
    status: Task["status"],
    currentTask?: Task
  ) => {
    // Optimistically update the UI
    if (currentTask) {
      optimisticallyUpdateTask(taskId, {
        status,
        updatedAt: new Date().toISOString(),
      });
    }

    // Perform the actual update
    updateTask.mutate(
      { id: taskId, data: { status } },
      {
        onError: () => {
          // Revert optimistic update on error
          revertOptimisticUpdate(taskId);
        },
      }
    );
  };

  return {
    updateTaskStatus,
    isLoading: updateTask.isPending,
    error: updateTask.error,
  };
}

// Hook for bulk operations (if needed in the future)
export function useBulkTaskOperations() {
  const queryClient = useQueryClient();

  const invalidateAllTaskQueries = () => {
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASKS });
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASK_STATS });
  };

  return { invalidateAllTaskQueries };
}
