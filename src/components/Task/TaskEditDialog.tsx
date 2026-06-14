"use client";

import React, { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { Textarea } from "../ui/textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useEmployeeStore } from "@/app/stores/employee-store";
import { useEditDialogStore } from "@/app/stores/task-edit-dialog-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask, deleteTask } from "@/app/_actions/taskActions";
import { formatInTimeZone } from "date-fns-tz";
import { APP_TIMEZONE } from "@/lib/app-timezone";

const TaskSchema = z.object({
  id: z.string().optional(),
  customer: z.string().min(1, "Үйлчлүүлэгч шаардлагатай"),
  date: z.string().min(1, "Огноо шаардлагатай"),
  time: z.string().min(1, "Цаг шаардлагатай"),
  arrived: z.enum(["yes", "no", "not"]),
  payment: z.string().optional(),
  note: z.string().optional(),
  employeeId: z.string().min(1, "Ажилтан шаардлагатай"),
});

type TaskFormValues = z.infer<typeof TaskSchema>;

export default function TaskEditDialog() {
  const { isTaskDialogOpen, closeTaskDialog, selectedTask } =
    useEditDialogStore();
  const { employees, selectedEmployeeId } = useEmployeeStore();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<TaskFormValues>({
    resolver: zodResolver(TaskSchema),
    defaultValues: {
      customer: "",
      date: formatInTimeZone(new Date(), APP_TIMEZONE, "yyyy-MM-dd"),
      time: formatInTimeZone(new Date(), APP_TIMEZONE, "HH:mm"),
      arrived: "not",
      payment: "",
      note: "",
      employeeId: selectedEmployeeId || selectedTask?.employeeId || "",
    },
  });

  // UPDATE
  const updateTaskMutation = useMutation({
    mutationFn: async (data: TaskFormValues) => {
      if (!selectedTask?.id) throw new Error("Цаг сонгогдоогүй байна");
      return updateTask(selectedTask.id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Амжилттай засагдлаа");
      closeTaskDialog();
      reset();
    },
    onError: (error: Error) => {
      toast.error(error.message || "Алдаа гарлаа");
    },
  });

  // DELETE
  const deleteTaskMutation = useMutation({
    mutationFn: async (taskId: string) => deleteTask(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Амжилттай устгагдлаа");
      closeTaskDialog();
      reset();
    },
    onError: (error: Error) => {
      toast.error(error.message || "Устгах үед алдаа гарлаа");
    },
  });

  const arrivedValue = watch("arrived");
  const employeeIdValue = watch("employeeId");

  useEffect(() => {
    if (selectedTask) {
      const datetime = new Date(selectedTask.datetime);
      setValue("id", selectedTask.id);
      setValue("customer", selectedTask.customer);
      setValue("date", formatInTimeZone(datetime, APP_TIMEZONE, "yyyy-MM-dd"));
      setValue("time", formatInTimeZone(datetime, APP_TIMEZONE, "HH:mm"));
      setValue(
        "arrived",
        (selectedTask.arrived ?? "not") as "yes" | "no" | "not"
      );
      setValue("payment", selectedTask.payment || "");
      setValue("note", selectedTask.note || "");
      // 🔽 fallback logic энд хийгдлээ
      setValue(
        "employeeId",
        selectedEmployeeId || selectedTask.employeeId || ""
      );
    }
  }, [selectedTask, setValue, selectedEmployeeId]);

  const onSubmit = (data: TaskFormValues) => {
    updateTaskMutation.mutate(data);
  };

  const deleteHandler = () => {
    if (selectedTask?.id && confirm("Та цагийг устгахдаа итгэлтэй байна уу?")) {
      deleteTaskMutation.mutate(selectedTask.id);
    }
  };

  const employee = employees.find((e) => e.id === employeeIdValue);
  return (
    <div>
      <Dialog open={isTaskDialogOpen} onOpenChange={closeTaskDialog}>
        <DialogContent className="sm:max-w-[425px] overflow-y-auto max-h-[95%] bg-white">
          <DialogHeader>
            <DialogTitle>Цаг засах</DialogTitle>
            <DialogDescription>
              {employee?.name ? (
                <>
                  <strong className="text-blue-600">{employee.name}</strong>
                  -н цагт засвар хийж байна...
                </>
              ) : (
                "Цагт засвар хийж байна..."
              )}
            </DialogDescription>
          </DialogHeader>

          <form className="grid gap-4 py-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-2">
              <Label htmlFor="date">Огноо ба Цаг</Label>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex gap-2"
              >
                <Input type="date" {...register("date")} />
                <Input type="time" {...register("time")} />
              </motion.div>
              {(errors.date || errors.time) && (
                <p className="text-red-500 text-sm">
                  {errors.date?.message || errors.time?.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="employeeId">Ажилтан</Label>
              <Select
                value={employeeIdValue}
                onValueChange={(value) => setValue("employeeId", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Ажилтан сонгох" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((emp) => (
                    <SelectItem key={emp.id} value={emp.id}>
                      {emp.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.employeeId && (
                <p className="text-red-500 text-sm">
                  {errors.employeeId.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="customer">Үйлчлүүлэгч</Label>
              <Input id="customer" {...register("customer")} />
              {errors.customer && (
                <p className="text-red-500 text-sm">
                  {errors.customer.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="arrived">Ирсэн</Label>
              <Select
                value={arrivedValue}
                onValueChange={(value) =>
                  setValue("arrived", value as "yes" | "no" | "not")
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Сонгох" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="not">Сонголтгүй</SelectItem>
                  <SelectItem value="yes">Тийм</SelectItem>
                  <SelectItem value="no">Үгүй</SelectItem>
                </SelectContent>
              </Select>
              {errors.arrived && (
                <p className="text-red-500 text-sm">{errors.arrived.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="payment">Төлбөр</Label>
              <Input id="payment" {...register("payment")} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="note">Тэмдэглэл</Label>
              <Textarea id="note" {...register("note")} />
            </div>

            <DialogFooter>
              <Button
                type="button"
                className="cursor-pointer bg-red-600"
                onClick={deleteHandler}
                disabled={deleteTaskMutation.isPending}
              >
                {deleteTaskMutation.isPending ? "Устгаж байна..." : "Устгах"}
              </Button>
              <Button
                type="submit"
                className="cursor-pointer"
                disabled={updateTaskMutation.isPending}
              >
                {updateTaskMutation.isPending ? "Хадгалж байна..." : "Засах"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
