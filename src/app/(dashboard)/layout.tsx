import EmployeeChooseDialog from "@/components/Employee/EmployeeChooseDialog";
import EmployeeEditDialog from "@/components/Employee/EmployeeEditDialog";
import Footer from "@/components/Footer";
import TaskCreateDialog from "@/components/Task/TaskCreateDialog";
import TaskEditDialog from "@/components/Task/TaskEditDialog";
import React, { PropsWithChildren } from "react";

export default function DashboardLayout({ children }: PropsWithChildren) {
  
  return (
    <div>
      <div className="bg-white">{children}</div>
      <Footer />
      <TaskEditDialog />
      <TaskCreateDialog />
      <EmployeeEditDialog />
      <EmployeeChooseDialog />
    </div>
  );
}
