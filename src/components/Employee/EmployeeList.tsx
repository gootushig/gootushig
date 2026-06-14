"use client";

import {
  deleteEmployee,
  getAllEmployees,
} from "@/app/_actions/employeeActions";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCallback } from "react";
import { useEmployeeEditDialogStore } from "@/app/stores/employee-edit-dialog-store";

export default function EmployeeList() {
  const queryClient = useQueryClient();
  const { openEmployeeDialog } = useEmployeeEditDialogStore();

  const { data: employees, isLoading, error } = useQuery({
    queryKey: ["employees"],
    queryFn: getAllEmployees,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      toast.success("Ажилтан амжилттай устгагдлаа");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Устгах үед алдаа гарлаа");
    },
  });

  const deleteHandler = useCallback(
    (id: string) => {
      if (confirm("Та энэ ажилтныг устгахдаа итгэлтэй байна уу?")) {
        deleteMutation.mutate(id);
      }
    },
    [deleteMutation],
  );

  const editHandler = useCallback(
    (employee: { id: string; name: string }) => {
      openEmployeeDialog(employee);
    },
    [openEmployeeDialog],
  );

  if (isLoading) {
    return <div className="py-5">Ачааллаж байна...</div>;
  }

  if (error) {
    return <div className="py-5 text-red-500">Алдаа: {(error as Error).message}</div>;
  }

  if (!employees || employees.length === 0) {
    return <div className="py-5">Ажилтан олдсонгүй</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 py-5">
      {employees.map((emp) => (
        <div
          key={emp.id}
          className="flex justify-between items-center border-2 py-4 px-6 rounded-lg"
        >
          <div className="line-clamp-2">{emp.name}</div>
          <div className="flex flex-row gap-2.5">
            <Edit
              onClick={() => editHandler(emp)}
              className="hover:text-blue-600 hover:scale-105 cursor-pointer transition-transform"
              size={20}
            />
            <Trash2
              onClick={() => deleteHandler(emp.id)}
              className={`hover:text-red-600 hover:scale-105 cursor-pointer transition-transform ${
                deleteMutation.isPending ? "opacity-50 cursor-not-allowed" : ""
              }`}
              size={20}
            />
          </div>
        </div>
      ))}
    </div>
  );
}