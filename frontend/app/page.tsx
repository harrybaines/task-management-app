"use client";

import { Navbar } from "@/components/layout/navbar";
import {
  ErrorState,
  TaskForm,
  TaskHeader,
  TaskSummary,
  TaskTable,
} from "@/components/tasks";
import { PageLoading } from "@/components/ui/loading";
import { type Task } from "@/lib/api";
import { useTasks } from "@/lib/hooks/use-tasks";
import { filterTasks } from "@/lib/utils/task-helpers";
import { useMemo, useState } from "react";

export default function TasksPage() {
  const { data, isLoading, error, isError } = useTasks();
  const tasks = useMemo(() => data?.tasks ?? [], [data?.tasks]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleCreateClick = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Filter tasks based on search query
  const filteredTasks = useMemo(() => {
    return filterTasks(tasks, { searchQuery });
  }, [tasks, searchQuery]);

  if (isLoading) {
    return <PageLoading />;
  }

  if (isError) {
    return <ErrorState error={error} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-8 py-8">
        <TaskHeader onCreateClick={handleCreateClick} onSearch={handleSearch} searchQuery={searchQuery} />
        <div className="mt-8">
          <TaskTable tasks={filteredTasks} onEditTask={handleEditTask} />
        </div>
        <TaskSummary tasks={tasks} />
      </main>

      <TaskForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        editingTask={editingTask}
      />
    </div>
  );
}