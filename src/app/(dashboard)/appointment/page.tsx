"use client";
import DatePicker from "@/components/DatePicker";
import EmployeeChooseButton from "@/components/Employee/EmployeeChooseButton";
import TaskList from "@/components/Task/TaskList";

export default function AppointmentPage() {
  return (
    <div className="px-5 md:px-2 pb-24">
      <EmployeeChooseButton />
      <DatePicker />
      <TaskList />
    </div>
  );
}
