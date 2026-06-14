"use client";

import React, { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEmployeeChooseDialogStore } from "@/app/stores/employee-choose-dialog-store";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { useEmployeeStore } from "@/app/stores/employee-store";
import { useTaskListStore } from "@/app/stores/useTaskListStore";
import { cn } from "@/lib/utils";

export default function EmployeeChooseDialog() {
  const { employees, setSelectedEmployeeId, selectedEmployeeId } =
    useEmployeeStore();
  const { isEmployeeChooseDialogOpen, closeEmployeeChooseDialog } =
    useEmployeeChooseDialogStore();
  const { setEmployeeId } = useTaskListStore(); // useTaskStore-ийн employeeId-г шинэчлэх
  const router = useRouter();

  const handleChoose = (id: string) => {
    setSelectedEmployeeId(id);
    setEmployeeId(id); // useTaskStore-ийн employeeId-г шинэчлэх
    router.push(`/appointment?employee=${id}`);
    closeEmployeeChooseDialog();
  };

  useEffect(() => {
    // employees хоосон бол алдаа мэдээлнэ
    if (isEmployeeChooseDialogOpen && employees.length === 0) {
      console.warn("No employees available in EmployeeChooseDialog");
    }
  }, [isEmployeeChooseDialogOpen, employees]);

  return (
    <Dialog
      open={isEmployeeChooseDialogOpen}
      onOpenChange={closeEmployeeChooseDialog}
    >
      <DialogContent className="sm:max-w-[425px] overflow-y-auto max-h-[95%] bg-white">
        <DialogHeader>
          <DialogTitle>Ажилтан сонгох</DialogTitle>
          <DialogDescription>
            {employees.length === 0
              ? "Ажилтан олдсонгүй"
              : "Доороос ажилтнаа сонгоно уу"}
          </DialogDescription>
        </DialogHeader>
        {employees.length > 0 ? (
          <div className="grid grid-cols-4 gap-2.5 py-4">
            {employees.map((emp, idx) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleChoose(emp.id)}
                key={idx}
                className={cn(
                  "col-span-2 shrink-0 border-2 rounded-lg px-2.5 py-2 cursor-pointer hover:bg-gray-100",
                  selectedEmployeeId == emp.id ? "bg-blue-500 text-white hover:text-black hover:bg-blue-200" : ""
                )}
              >
                {emp.name}
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-4">
            Ажилтны мэдээлэл байхгүй байна
          </p>
        )}
        <Button
          onClick={() => {
            setSelectedEmployeeId(null);
            setEmployeeId(""); // useTaskStore-ийн employeeId-г цэвэрлэх
            router.push("/appointment");
            closeEmployeeChooseDialog();
          }}
        >
          Цэвэрлэх
        </Button>
      </DialogContent>
    </Dialog>
  );
}
