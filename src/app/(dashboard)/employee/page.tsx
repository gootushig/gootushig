"use client";

import EmployeeCreateForm from "@/components/Employee/EmployeeCreateForm";
import EmployeeList from "@/components/Employee/EmployeeList";

export default function EmployeePage() {
  return (
    <div className="px-5 max-w-5xl mx-auto">
        <EmployeeCreateForm />
        <EmployeeList />
    </div>
  );
}
