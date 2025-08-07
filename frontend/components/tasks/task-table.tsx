"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type Task } from "@/lib/api";
import { useDeleteTask, useUpdateTask } from "@/lib/hooks/use-tasks";
import { AlertCircle, ArrowUpDown, CheckCircle2, Circle, Clock, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

interface TaskTableProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
}

export function TaskTable({ tasks, onEditTask }: TaskTableProps) {
  const [sortField, setSortField] = useState<keyof Task | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();

  const handleSort = (field: keyof Task) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortedTasks = () => {
    if (!sortField) return tasks;

    return [...tasks].sort((a, b) => {
      const aVal = a[sortField] || "";
      const bVal = b[sortField] || "";

      if (sortDirection === "asc") {
        return aVal.toString().localeCompare(bVal.toString());
      } else {
        return bVal.toString().localeCompare(aVal.toString());
      }
    });
  };

  const getStatusInfo = (status: Task["status"]) => {
    switch (status) {
      case "COMPLETED":
        return {
          icon: CheckCircle2,
          variant: "default" as const,
          className: "text-green-500 bg-green-500/10 border-green-500/20",
          label: "Completed"
        };
      case "IN_PROGRESS":
        return {
          icon: Clock,
          variant: "secondary" as const,
          className: "text-blue-500 bg-blue-500/10 border-blue-500/20",
          label: "In Progress"
        };
      case "PENDING":
        return {
          icon: Circle,
          variant: "outline" as const,
          className: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
          label: "Pending"
        };
      default:
        return {
          icon: AlertCircle,
          variant: "outline" as const,
          className: "text-gray-500 bg-gray-500/10 border-gray-500/20",
          label: "Unknown"
        };
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString();
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTaskMutation.mutateAsync(taskId);
    } catch (error) {
      // Error handling is done in the mutation hook
      console.error("Failed to delete task:", error);
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border/50 hover:bg-muted/30">
            <TableHead className="w-[300px] font-medium text-muted-foreground">
              <Button
                variant="ghost"
                className="h-auto p-0 font-medium hover:bg-transparent hover:text-foreground transition-colors"
                onClick={() => handleSort("title")}
              >
                Title
                <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
              </Button>
            </TableHead>
            <TableHead className="font-medium text-muted-foreground">Description</TableHead>
            <TableHead className="font-medium text-muted-foreground">
              <Button
                variant="ghost"
                className="h-auto p-0 font-medium hover:bg-transparent hover:text-foreground transition-colors"
                onClick={() => handleSort("dueDate")}
              >
                Due Date
                <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
              </Button>
            </TableHead>
            <TableHead className="font-medium text-muted-foreground">
              <Button
                variant="ghost"
                className="h-auto p-0 font-medium hover:bg-transparent hover:text-foreground transition-colors"
                onClick={() => handleSort("status")}
              >
                Status
                <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
              </Button>
            </TableHead>
            <TableHead className="w-[100px] font-medium text-muted-foreground">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {getSortedTasks().length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center text-muted-foreground py-12"
              >
                <div className="flex flex-col items-center space-y-2">
                  <Circle className="h-8 w-8 text-muted-foreground/50" />
                  <p className="text-sm">No tasks found. Create your first task to get started.</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            getSortedTasks().map((task) => {
              const statusInfo = getStatusInfo(task.status);
              const StatusIcon = statusInfo.icon;

              return (
                <TableRow key={task.id} className="border-border/50 hover:bg-muted/30 transition-colors group">
                  <TableCell className="font-medium">
                    <div className="flex items-center space-x-3">
                      <StatusIcon className="h-4 w-4 text-muted-foreground" />
                      <span>{task.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-[300px]">
                    <div className="truncate">
                      {task.description || <span className="italic">No description</span>}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(task.dueDate)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={statusInfo.variant}
                      className={`${statusInfo.className} font-medium`}
                    >
                      {statusInfo.label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        onClick={() => onEditTask(task)}
                        disabled={updateTaskMutation.isPending}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => handleDeleteTask(task.id)}
                        disabled={deleteTaskMutation.isPending}
                      >
                        {deleteTaskMutation.isPending ? (
                          <LoadingSpinner className="h-4 w-4" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}