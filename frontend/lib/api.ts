// API client for task management
// Assumes backend is running on localhost:3001/api

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

// Backend API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: {
    current: number;
    total: number;
    limit: number;
    totalItems: number;
  };
}

export interface Task {
  id: string;
  title: string;
  description?: string | null;
  dueDate?: string | null;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  dueDate?: string;
  status?: "PENDING" | "IN_PROGRESS" | "COMPLETED";
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  dueDate?: string | null;
  status?: "PENDING" | "IN_PROGRESS" | "COMPLETED";
}

export interface TaskQuery {
  sortBy?: "dueDate" | "status" | "createdAt" | "title";
  sortOrder?: "asc" | "desc";
  status?: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  page?: number;
  limit?: number;
}

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
}

// API Error class
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

// Generic API fetch wrapper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const config: RequestInit = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}`;

      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage = errorData.message;
        }
        if (errorData.errors) {
          // Handle validation errors
          const validationErrors = errorData.errors
            .map((err: any) => `${err.field}: ${err.message}`)
            .join(", ");
          errorMessage = `Validation failed: ${validationErrors}`;
        }
      } catch {
        // If error response is not JSON, use status text
        errorMessage = response.statusText || errorMessage;
      }

      throw new ApiError(response.status, errorMessage);
    }

    const responseData: ApiResponse<T> = await response.json();

    if (!responseData.success) {
      throw new ApiError(500, responseData.message || "API request failed");
    }

    return responseData.data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    // Network or other errors
    throw new ApiError(0, "Network error or server unavailable");
  }
}

// Helper function to build query string
function buildQueryString(params: Record<string, any>): string {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      queryParams.append(key, String(value));
    }
  });

  const queryString = queryParams.toString();
  return queryString ? `?${queryString}` : "";
}

// API functions
export const tasksApi = {
  // Get all tasks with optional filtering and sorting
  getTasks: async (
    query: TaskQuery = {}
  ): Promise<{
    tasks: Task[];
    pagination: {
      current: number;
      total: number;
      limit: number;
      totalItems: number;
    };
  }> => {
    const queryString = buildQueryString(query);
    const response = await fetch(`${API_BASE_URL}/tasks${queryString}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch {}
      throw new ApiError(response.status, errorMessage);
    }

    const responseData: ApiResponse<Task[]> = await response.json();

    if (!responseData.success) {
      throw new ApiError(500, responseData.message || "API request failed");
    }

    return {
      tasks: responseData.data,
      pagination: responseData.pagination!,
    };
  },

  // Get single task
  getTask: async (id: string): Promise<Task> => {
    return apiRequest<Task>(`/tasks/${id}`);
  },

  // Create new task
  createTask: async (data: CreateTaskInput): Promise<Task> => {
    return apiRequest<Task>("/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Update existing task
  updateTask: async (id: string, data: UpdateTaskInput): Promise<Task> => {
    return apiRequest<Task>(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  // Delete task
  deleteTask: async (id: string): Promise<Task> => {
    return apiRequest<Task>(`/tasks/${id}`, {
      method: "DELETE",
    });
  },

  // Get task statistics
  getTaskStats: async (): Promise<TaskStats> => {
    return apiRequest<TaskStats>("/tasks/stats");
  },

  // Health check
  healthCheck: async (): Promise<{ message: string; timestamp: string }> => {
    return apiRequest<{ message: string; timestamp: string }>("/health");
  },
};
