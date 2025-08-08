"use client";

import { Card } from "@/components/ui/card";
import { type Task } from "@/lib/api";
import { STATUS_CONFIG, TASK_STATUS } from "@/lib/utils/task-helpers";
import { Target } from "lucide-react";

interface TaskSummaryProps {
  tasks: Task[];
}

export function TaskSummary({ tasks }: TaskSummaryProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === TASK_STATUS.COMPLETED).length;
  const inProgressTasks = tasks.filter((t) => t.status === TASK_STATUS.IN_PROGRESS).length;
  const pendingTasks = tasks.filter((t) => t.status === TASK_STATUS.PENDING).length;

  const stats = [
    {
      label: "Total Tasks",
      value: totalTasks,
      icon: Target,
      color: "text-foreground",
      bgColor: "bg-muted/50",
    },
    {
      label: STATUS_CONFIG[TASK_STATUS.COMPLETED].label,
      value: completedTasks,
      icon: STATUS_CONFIG[TASK_STATUS.COMPLETED].icon,
      color: STATUS_CONFIG[TASK_STATUS.COMPLETED].color,
      bgColor: STATUS_CONFIG[TASK_STATUS.COMPLETED].bgColor,
    },
    {
      label: STATUS_CONFIG[TASK_STATUS.IN_PROGRESS].label,
      value: inProgressTasks,
      icon: STATUS_CONFIG[TASK_STATUS.IN_PROGRESS].icon,
      color: STATUS_CONFIG[TASK_STATUS.IN_PROGRESS].color,
      bgColor: STATUS_CONFIG[TASK_STATUS.IN_PROGRESS].bgColor,
    },
    {
      label: STATUS_CONFIG[TASK_STATUS.PENDING].label,
      value: pendingTasks,
      icon: STATUS_CONFIG[TASK_STATUS.PENDING].icon,
      color: STATUS_CONFIG[TASK_STATUS.PENDING].color,
      bgColor: STATUS_CONFIG[TASK_STATUS.PENDING].bgColor,
    },
  ];

  return (
    <div className="mt-8 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-4 border-border/50 bg-card hover:bg-accent/50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}