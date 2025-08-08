import { type Task } from "@/lib/api";
import { AlertCircle, CheckCircle2, Circle, Clock } from "lucide-react";

// Task Status Constants
export const TASK_STATUS = {
  PENDING: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
} as const;

// Status configuration with all visual properties
export const STATUS_CONFIG = {
  [TASK_STATUS.PENDING]: {
    label: "Pending",
    icon: Circle,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/20",
    badgeClass: "bg-yellow-100 text-yellow-800 border-yellow-200",
    dotColor: "bg-yellow-500",
    variant: "outline" as const,
    order: 0,
  },
  [TASK_STATUS.IN_PROGRESS]: {
    label: "In Progress",
    icon: Clock,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    dotColor: "bg-blue-500",
    variant: "secondary" as const,
    order: 1,
  },
  [TASK_STATUS.COMPLETED]: {
    label: "Completed",
    icon: CheckCircle2,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    badgeClass: "bg-green-100 text-green-800 border-green-200",
    dotColor: "bg-green-500",
    variant: "default" as const,
    order: 2,
  },
} as const;

// Default status for unknown statuses
export const DEFAULT_STATUS_CONFIG = {
  label: "Unknown",
  icon: AlertCircle,
  color: "text-gray-500",
  bgColor: "bg-gray-500/10",
  borderColor: "border-gray-500/20",
  badgeClass: "bg-gray-100 text-gray-800 border-gray-200",
  dotColor: "bg-gray-500",
  variant: "outline" as const,
  order: 999,
} as const;

// Legacy exports for backward compatibility
export const STATUS_LABELS = {
  PENDING: STATUS_CONFIG[TASK_STATUS.PENDING].label,
  IN_PROGRESS: STATUS_CONFIG[TASK_STATUS.IN_PROGRESS].label,
  COMPLETED: STATUS_CONFIG[TASK_STATUS.COMPLETED].label,
} as const;

export const STATUS_COLORS = {
  PENDING: STATUS_CONFIG[TASK_STATUS.PENDING].badgeClass,
  IN_PROGRESS: STATUS_CONFIG[TASK_STATUS.IN_PROGRESS].badgeClass,
  COMPLETED: STATUS_CONFIG[TASK_STATUS.COMPLETED].badgeClass,
} as const;

export const STATUS_OPTIONS = [
  {
    value: TASK_STATUS.PENDING,
    label: STATUS_CONFIG[TASK_STATUS.PENDING].label,
  },
  {
    value: TASK_STATUS.IN_PROGRESS,
    label: STATUS_CONFIG[TASK_STATUS.IN_PROGRESS].label,
  },
  {
    value: TASK_STATUS.COMPLETED,
    label: STATUS_CONFIG[TASK_STATUS.COMPLETED].label,
  },
] as const;

// Helper to get status configuration
export function getStatusConfig(status: Task["status"]) {
  return STATUS_CONFIG[status] || DEFAULT_STATUS_CONFIG;
}

// Helper to get readable status label
export function getStatusLabel(status: Task["status"]): string {
  return getStatusConfig(status).label;
}

// Helper to get status styling
export function getStatusColor(status: Task["status"]): string {
  return getStatusConfig(status).badgeClass;
}

// Helper to get status info for table/UI components
export function getStatusInfo(status: Task["status"]) {
  const config = getStatusConfig(status);
  return {
    icon: config.icon,
    variant: config.variant,
    className: `${config.color} ${config.bgColor} ${config.borderColor}`,
    label: config.label,
    dotColor: config.dotColor,
  };
}

// Helper to format dates
export function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "No due date";

  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Invalid date";

    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  } catch {
    return "Invalid date";
  }
}

// Helper to format relative time
export function formatRelativeTime(
  dateString: string | null | undefined
): string {
  if (!dateString) return "";

  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    const now = new Date();
    const diffMs = date.getTime() - now.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays > 1) return `In ${diffDays} days`;
    if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;

    return formatDate(dateString);
  } catch {
    return "";
  }
}

// Helper to check if task is overdue
export function isTaskOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === TASK_STATUS.COMPLETED) return false;

  try {
    const dueDate = new Date(task.dueDate);
    const now = new Date();

    // Set both dates to start of day for comparison
    dueDate.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);

    return dueDate < now;
  } catch {
    return false;
  }
}

// Helper to sort tasks
export function sortTasks(
  tasks: Task[],
  sortBy: string,
  sortOrder: "asc" | "desc" = "asc"
): Task[] {
  const sorted = [...tasks].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortBy) {
      case "title":
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
        break;
      case "status":
        // Sort by status priority using order from config
        aValue = getStatusConfig(a.status).order;
        bValue = getStatusConfig(b.status).order;
        break;
      case "dueDate":
        // Handle null dates (put them at the end)
        aValue = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
        bValue = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
        break;
      case "createdAt":
        aValue = new Date(a.createdAt).getTime();
        bValue = new Date(b.createdAt).getTime();
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return sorted;
}

// Helper to filter tasks
export function filterTasks(
  tasks: Task[],
  filters: {
    status?: Task["status"];
    searchQuery?: string;
    overdue?: boolean;
  }
): Task[] {
  return tasks.filter((task) => {
    // Status filter
    if (filters.status && task.status !== filters.status) {
      return false;
    }

    // Search query filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(query);
      const matchesDescription = task.description
        ?.toLowerCase()
        .includes(query);

      if (!matchesTitle && !matchesDescription) {
        return false;
      }
    }

    // Overdue filter
    if (filters.overdue !== undefined) {
      const overdue = isTaskOverdue(task);
      if (filters.overdue !== overdue) {
        return false;
      }
    }

    return true;
  });
}

// Helper to prepare task data for API calls
export function prepareTaskForApi(task: Partial<Task>): any {
  const prepared: any = {};

  if (task.title !== undefined) prepared.title = task.title;
  if (task.description !== undefined)
    prepared.description = task.description || undefined;
  if (task.status !== undefined) prepared.status = task.status;

  // Handle due date conversion
  if (task.dueDate !== undefined) {
    if (task.dueDate === null || task.dueDate === "") {
      prepared.dueDate = null;
    } else {
      try {
        // Ensure we send a proper ISO string
        const date = new Date(task.dueDate);
        prepared.dueDate = date.toISOString();
      } catch {
        prepared.dueDate = null;
      }
    }
  }

  return prepared;
}

// Helper to get task statistics
export function calculateTaskStats(tasks: Task[]) {
  const stats = {
    total: tasks.length,
    pending: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0,
  };

  tasks.forEach((task) => {
    switch (task.status) {
      case TASK_STATUS.PENDING:
        stats.pending++;
        break;
      case TASK_STATUS.IN_PROGRESS:
        stats.inProgress++;
        break;
      case TASK_STATUS.COMPLETED:
        stats.completed++;
        break;
    }

    if (isTaskOverdue(task)) {
      stats.overdue++;
    }
  });

  return stats;
}
