"use client";

import React, { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useEmployeeEditDialogStore } from "@/app/stores/employee-edit-dialog-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateEmployee } from "@/app/_actions/employeeActions";

const EmployeeSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Ажилтны нэр багадаа 2 тэмдэгт байх шаардлагатай"),
});

type EmployeeFormValues = z.infer<typeof EmployeeSchema>;

export default function EmployeeEditDialog() {
  const { isEmployeeDialogOpen, closeEmployeeDialog, selectedEmployee } =
    useEmployeeEditDialogStore();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(EmployeeSchema),
    defaultValues: {
      name: "",
    },
  });

  const updateEmployeeMutation = useMutation({
    mutationFn: async (data: EmployeeFormValues) => {
      if (!selectedEmployee?.id) {
        throw new Error("Ажилтан сонгогдоогүй байна");
      }
      return await updateEmployee(selectedEmployee.id, { name: data.name });
    },
    onSuccess: () => {
      // Зөв queryKey ашиглан кэшийг шинэчлэх
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      toast.success("Амжилттай засагдлаа");
      closeEmployeeDialog();
      reset();
    },
    onError: (error: Error) => {
      toast.error(error.message || "Алдаа гарлаа");
    },
  });

  const onSubmit = async (data: EmployeeFormValues) => {
    updateEmployeeMutation.mutate(data);
  };

  useEffect(() => {
    if (selectedEmployee) {
      setValue("id", selectedEmployee.id);
      setValue("name", selectedEmployee.name);
    }
  }, [selectedEmployee, setValue]);

  return (
    <Dialog open={isEmployeeDialogOpen} onOpenChange={closeEmployeeDialog}>
      <DialogContent className="sm:max-w-[425px] overflow-y-auto max-h-[95%] bg-white">
        <DialogHeader>
          <DialogTitle>Ажилтан засах</DialogTitle>
        </DialogHeader>

        <form className="grid gap-4 py-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-2">
            <Label htmlFor="name">Ажилтны нэр</Label>
            <Input id="name" {...register("name")} />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>
          <DialogFooter>
            <Button
              type="submit"
              className="cursor-pointer"
              disabled={updateEmployeeMutation.isPending}
            >
              {updateEmployeeMutation.isPending ? "Хадгалж байна..." : "Засах"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}