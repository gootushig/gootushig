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
import { useCreateDialogStore } from "@/app/stores/task-create-dialog-store";
import { createTask } from "@/app/_actions/taskActions";
import { toast } from "sonner";
import { useEmployeeStore } from "@/app/stores/employee-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { formatInTimeZone } from "date-fns-tz";
import { APP_TIMEZONE } from "@/lib/app-timezone";

const TaskSchema = z.object({
  date: z.string().min(1, "Огноо шаардлагатай"),
  time: z.string().min(1, "Цаг шаардлагатай"),
  customer: z.string().min(1, "Үйлчлүүлэгч шаардлагатай"),
  arrived: z.enum(["yes", "no", "not"]),
  payment: z.string().optional(),
  note: z.string().optional(),
  employeeId: z.string().min(1, "Ажилтан сонгогдоогүй байна"),
});

type TaskFormValues = z.infer<typeof TaskSchema>;

export default function TaskCreateDialog() {
  const { isTaskDialogOpen, closeTaskDialog } = useCreateDialogStore();
  const { selectedEmployeeId } = useEmployeeStore();
  const { employees } = useEmployeeStore();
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
      date: formatInTimeZone(new Date(), APP_TIMEZONE, "yyyy-MM-dd"),
      time: formatInTimeZone(new Date(), APP_TIMEZONE, "HH:mm"),
      customer: "",
      arrived: "not",
      payment: "",
      note: "",
      employeeId: selectedEmployeeId ?? "",
    },
  });

  useEffect(() => {
    if (isTaskDialogOpen && selectedEmployeeId) {
      setValue("employeeId", selectedEmployeeId);
    }
  }, [isTaskDialogOpen, selectedEmployeeId, setValue]);

  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      toast.success("Амжилттай хадгалагдлаа");
      reset();
      closeTaskDialog();

    },
    onError: (error: Error) => {
      toast.error(error.message || "Хадгалах үед алдаа гарлаа");
    },
  });

  const onSubmit = (data: TaskFormValues) => {
    if (!data.employeeId) {
      toast.error("Ажилтан сонгоно уу!");
      return;
    }
    mutation.mutate(data);
  };

  const arrivedValue = watch("arrived");

  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId);

  return (
    <Dialog open={isTaskDialogOpen} onOpenChange={closeTaskDialog}>
      <DialogContent
        className="sm:max-w-[425px] overflow-y-auto max-h-[95%] bg-white"
        autoFocus={false}
      >
        <DialogHeader>
          <DialogTitle>Цаг бүртгэх</DialogTitle>
          <DialogDescription>
            {selectedEmployee ? (
              <strong className="text-blue-600">
                {selectedEmployee?.name}
              </strong>
            ) : (
              <span className="text-red-500">Ажилтан сонгогдоогүй байна!</span>
            )}
            {selectedEmployee && "-д цаг бүртгэж байна..."}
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
              <div className="flex-1">
                <Input type="date" {...register("date")} />
                {errors.date && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.date.message}
                  </p>
                )}
              </div>
              <div className="flex-1">
                <Input type="time" {...register("time")} />
                {errors.time && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.time.message}
                  </p>
                )}
              </div>
            </motion.div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="customer">Үйлчлүүлэгч</Label>
            <Input id="customer" {...register("customer")} />
            {errors.customer && (
              <p className="text-red-500 text-sm">{errors.customer.message}</p>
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
            {errors.payment && (
              <p className="text-red-500 text-sm">{errors.payment.message}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="note">Тэмдэглэл</Label>
            <Textarea id="note" {...register("note")} />
            {errors.note && (
              <p className="text-red-500 text-sm">{errors.note.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Хадгалж байна..." : "Хадгалах"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
