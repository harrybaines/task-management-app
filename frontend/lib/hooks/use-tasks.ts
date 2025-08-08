import {
  ApiError,
  tasksApi,
  type Task,
  type TaskQuery,
  type UpdateTaskInput,
} from "@/lib/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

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
        return false;
      }
      return failureCount < 2;
    },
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
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASKS });

      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TASK_STATS });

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
      queryClient.setQueryData(QUERY_KEYS.TASK(updatedTask.id), updatedTask);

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
      queryClient.removeQueries({ queryKey: QUERY_KEYS.TASK(deletedTask.id) });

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
    queryClient.setQueryData(
      QUERY_KEYS.TASK(taskId),
      (oldTask: Task | undefined) => {
        return oldTask ? { ...oldTask, ...updates } : undefined;
      }
    );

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
    if (currentTask) {
      optimisticallyUpdateTask(taskId, {
        status,
        updatedAt: new Date().toISOString(),
      });
    }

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
