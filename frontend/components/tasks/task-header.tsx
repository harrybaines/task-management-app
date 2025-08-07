"use client";

import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading";
import { useCreateTask } from "@/lib/hooks/use-tasks";
import { MoreHorizontal, Plus, Search } from "lucide-react";

interface TaskHeaderProps {
  onCreateClick: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export function TaskHeader({ onCreateClick, onSearch, searchQuery }: TaskHeaderProps) {
  const createTaskMutation = useCreateTask();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  return (
    <div className="space-y-6">
      {/* Main Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Tasks
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage and track your work
          </p>
        </div>

        <Button
          onClick={onCreateClick}
          className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
          disabled={createTaskMutation.isPending}
        >
          {createTaskMutation.isPending ? (
            <LoadingSpinner className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          New Task
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="h-9 w-64 rounded-md border border-input bg-background px-9 py-1 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>

        <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}