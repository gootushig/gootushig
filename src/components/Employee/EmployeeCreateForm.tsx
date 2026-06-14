"use client";

import { createEmployee } from "@/app/_actions/employeeActions";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface EmployeeFormValues {
  name: string;
}

export default function AddEmployeeForm() {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm<EmployeeFormValues>();

  const mutation = useMutation({
    mutationFn: createEmployee,
    onSuccess: () => {
      // Кэшийг шинэчлэх
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      toast.success("Ажилтан амжилттай нэмэгдлээ");
      reset();
    },
    
    onError: (error: Error) => {
      toast.error(error.message || "Нэмэх үед алдаа гарлаа");
    },
  });

  const onSubmit = (data: EmployeeFormValues) => {
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Ажилтны нэр</Label>
        <Input id="name" {...register("name")} />
      </div>
      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Нэмэж байна..." : "Ажилтан нэмэх"}
      </Button>
    </form>
  );
}