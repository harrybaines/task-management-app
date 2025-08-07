"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/ui/loading";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { type CreateTaskInput, type Task } from "@/lib/api";
import { useCreateTask, useUpdateTask } from "@/lib/hooks/use-tasks";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

// Form data interface
interface TaskFormData {
  title: string;
  description: string;
  dueDate: string;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
}

interface TaskFormProps {
  isOpen: boolean;
  onClose: () => void;
  editingTask: Task | null;
}

export function TaskForm({ isOpen, onClose, editingTask }: TaskFormProps) {
  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();

  const form = useForm<TaskFormData>({
    defaultValues: {
      title: "",
      description: "",
      dueDate: "",
      status: "PENDING",
    },
  });

  // Reset form when dialog opens/closes or editing task changes
  useEffect(() => {
    if (isOpen) {
      if (editingTask) {
        form.reset({
          title: editingTask.title,
          description: editingTask.description || "",
          dueDate: editingTask.dueDate ? new Date(editingTask.dueDate).toISOString().split('T')[0] : "",
          status: editingTask.status,
        });
      } else {
        form.reset({
          title: "",
          description: "",
          dueDate: "",
          status: "PENDING",
        });
      }
    }
  }, [isOpen, editingTask, form]);

  const handleSubmit = async (data: TaskFormData) => {
    const taskData: CreateTaskInput = {
      title: data.title,
      description: data.description || undefined,
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
      status: data.status,
    };

    try {
      if (editingTask) {
        await updateTaskMutation.mutateAsync({
          id: editingTask.id,
          data: taskData,
        });
      } else {
        await createTaskMutation.mutateAsync(taskData);
      }

      onClose();
      form.reset();
    } catch (error) {
      // Error handling is done in the mutation hooks
      console.error("Failed to submit task:", error);
    }
  };

  const handleClose = () => {
    onClose();
    form.reset();
  };

  const isSubmitting = createTaskMutation.isPending || updateTaskMutation.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg border-border bg-card">
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-xl font-semibold">
            {editingTask ? "Edit Task" : "Create New Task"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {editingTask
              ? "Update the task details below."
              : "Add a new task to your workspace."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                rules={{ required: "Title is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="What needs to be done?"
                        className="h-10 border-input bg-background focus:border-ring"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Add more details about this task..."
                        className="min-h-[80px] border-input bg-background focus:border-ring resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="dueDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Due Date</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          className="h-10 border-input bg-background focus:border-ring"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-10 border-input bg-background focus:border-ring">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="PENDING">
                            <div className="flex items-center space-x-2">
                              <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                              <span>Pending</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="IN_PROGRESS">
                            <div className="flex items-center space-x-2">
                              <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                              <span>In Progress</span>
                            </div>
                          </SelectItem>
                          <SelectItem value="COMPLETED">
                            <div className="flex items-center space-x-2">
                              <div className="h-2 w-2 rounded-full bg-green-500"></div>
                              <span>Completed</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter className="gap-3 sm:gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isSubmitting}
                className="border-border hover:bg-accent"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="gap-2 bg-primary hover:bg-primary/90"
              >
                {isSubmitting && <LoadingSpinner className="h-4 w-4" />}
                {editingTask ? "Update Task" : "Create Task"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}