"use client";

import { ChevronDown } from "lucide-react";
import { useEmployeeChooseDialogStore } from "@/app/stores/employee-choose-dialog-store";
import { useEmployeeStore } from "@/app/stores/employee-store";
import { useEffect } from "react";

export default function EmployeeChooseButton() {
  const { employees, fetchEmployees, selectedEmployeeId } = useEmployeeStore();

  const openEmployeeChooseDialog = useEmployeeChooseDialogStore(
    (state) => state.openEmployeeChooseDialog
  );

  useEffect(() => {
    if (employees.length === 0) {
      fetchEmployees();
    }
  }, [employees, fetchEmployees]);

  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId);

  return (
    <div
      className="flex gap-2 justify-center items-center pt-4 pb-2 px-5 cursor-pointer select-none"
      onClick={openEmployeeChooseDialog}
    >
      <h4>
        {selectedEmployee
          ? selectedEmployee.name
          : selectedEmployeeId
          ? "ID олдсонгүй"
          : "Ажилтан сонгох"}
      </h4>
      <div className="flex shrink-0 justify-center items-center bg-blue-500 text-white rounded-lg w-8 h-8">
        <ChevronDown />
      </div>
    </div>
  );
}
