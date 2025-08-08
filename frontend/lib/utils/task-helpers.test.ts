import { describe, expect, it } from "vitest";
import {
  TASK_STATUS,
  calculateTaskStats,
  filterTasks,
  formatDate,
  getStatusColor,
  getStatusLabel,
  isTaskOverdue,
  prepareTaskForApi,
  sortTasks,
} from "./task-helpers";

const baseTask = {
  id: "1",
  title: "Task",
  description: "",
  status: TASK_STATUS.PENDING as const,
  createdAt: new Date("2024-01-01").toISOString(),
  updatedAt: new Date("2024-01-01").toISOString(),
};

describe("task-helpers", () => {
  it("returns labels and colors for statuses", () => {
    expect(getStatusLabel(TASK_STATUS.PENDING)).toBe("Pending");
    expect(getStatusColor(TASK_STATUS.COMPLETED)).toContain("green");
  });

  it("formats dates and handles invalid", () => {
    expect(formatDate("2024-01-02T00:00:00.000Z")).toMatch(/2024/);
    expect(formatDate("bad")).toBe("Invalid date");
    expect(formatDate(undefined)).toBe("No due date");
  });

  it("detects overdue tasks", () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const t = { ...baseTask, dueDate: yesterday.toISOString() };
    expect(isTaskOverdue(t as any)).toBe(true);
  });

  it("sorts tasks by title asc", () => {
    const tasks = [
      { ...baseTask, id: "1", title: "B" },
      { ...baseTask, id: "2", title: "A" },
    ] as any;
    const sorted = sortTasks(tasks, "title", "asc");
    expect(sorted.map((t) => t.title)).toEqual(["A", "B"]);
  });

  it("filters by status and search", () => {
    const tasks = [
      { ...baseTask, id: "1", title: "Alpha", status: TASK_STATUS.PENDING },
      { ...baseTask, id: "2", title: "Beta", status: TASK_STATUS.COMPLETED },
    ] as any;
    const filtered = filterTasks(tasks, {
      status: TASK_STATUS.PENDING,
      searchQuery: "alp",
    });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe("Alpha");
  });

  it("calculates task stats", () => {
    const tasks = [
      { ...baseTask, status: TASK_STATUS.PENDING },
      { ...baseTask, status: TASK_STATUS.IN_PROGRESS },
      { ...baseTask, status: TASK_STATUS.COMPLETED },
    ] as any;
    const stats = calculateTaskStats(tasks);
    expect(stats.total).toBe(3);
    expect(stats.completed).toBe(1);
  });

  it("prepares task for API with ISO date", () => {
    const prepared = prepareTaskForApi({
      title: "X",
      dueDate: "2024-03-01",
    } as any);
    expect(prepared.title).toBe("X");
    expect(prepared.dueDate).toMatch(/T/);
  });
});
