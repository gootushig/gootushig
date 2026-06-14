"use client";

import React, { useMemo } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useEditDialogStore } from "@/app/stores/task-edit-dialog-store";
import TaskEditDialog from "./TaskEditDialog";
import { useQuery } from "@tanstack/react-query";
import { getAllTasksForSearch } from "@/app/_actions/taskActions";
import { useTaskSearchStore } from "@/app/stores/useTaskSearchStore";
import { useEmployeeStore } from "@/app/stores/employee-store";
import TaskPaginationForSearch from "./TaskPaginationForSearch";
import { formatInTimeZone } from "date-fns-tz";
import { APP_TIMEZONE } from "@/lib/app-timezone";

export default function TaskListForSearch() {
  const { currentPage, itemsPerPage, searchTerm, startDate, endDate } =
    useTaskSearchStore();
  const { openTaskDialog } = useEditDialogStore();
  const { employees } = useEmployeeStore();

  const [sortBy, setSortBy] = React.useState<
    "datetime" | "customer" | "payment" | "arrived" | "note" | "employeeId"
  >("datetime");
  const [sortDirection, setSortDirection] = React.useState<"asc" | "desc">(
    "asc"
  );

  const handleSort = (column: typeof sortBy) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortDirection("asc");
    }
  };
  const { data, isLoading, error } = useQuery({
    queryKey: [
      "tasks",
      { currentPage, itemsPerPage, searchTerm, startDate, endDate },
    ],
    queryFn: () =>
      getAllTasksForSearch(
        currentPage,
        itemsPerPage,
        searchTerm,
        startDate,
        endDate
      ),
    staleTime: 60 * 1000,
  });

  const tasks = data?.tasks || [];
  const totalPages = data?.totalPages || 1;

  const employeeMap = useMemo(() => {
    const map = new Map<string, string>();
    employees.forEach((e) => map.set(e.id, e.name));
    return map;
  }, [employees]);

  const employeeIdToName = (empId: string): string =>
    employeeMap.get(empId) || "-";

  const sortedTasks = useMemo(() => {
    const sorted = [...tasks];
    sorted.sort((a, b) => {
      const valA = a[sortBy] || "";
      const valB = b[sortBy] || "";

      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [tasks, sortBy, sortDirection]);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto py-6 text-center">Уншиж байна...</div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto py-6 text-center text-red-500">
        Алдаа: {(error as Error).message}
      </div>
    );
  }

  return (
    <>
      <div className="max-w-5xl mx-auto overflow-x-auto">
        <Table>
          <TableCaption>
            {tasks.length === 0 ? "Бүртгэл олдсонгүй" : ""}
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead
                onClick={() => handleSort("datetime")}
                className="cursor-pointer"
              >
                Цаг
                {sortBy === "datetime"
                  ? sortDirection === "asc"
                    ? "↑"
                    : "↓"
                  : ""}
              </TableHead>

              <TableHead
                onClick={() => handleSort("customer")}
                className="cursor-pointer"
              >
                Үйлчлүүлэгч{" "}
                {sortBy === "customer"
                  ? sortDirection === "asc"
                    ? "↑"
                    : "↓"
                  : ""}
              </TableHead>
              <TableHead
                onClick={() => handleSort("arrived")}
                className="cursor-pointer"
              >
                Ирсэн{" "}
                {sortBy === "arrived"
                  ? sortDirection === "asc"
                    ? "↑"
                    : "↓"
                  : ""}
              </TableHead>
              <TableHead
                onClick={() => handleSort("payment")}
                className="cursor-pointer"
              >
                төлбөр{" "}
                {sortBy === "payment"
                  ? sortDirection === "asc"
                    ? "↑"
                    : "↓"
                  : ""}
              </TableHead>
              <TableHead>Тэмдэглэл</TableHead>
              <TableHead
                onClick={() => handleSort("employeeId")}
                className="cursor-pointer"
              >
                Х/Ажилтан{" "}
                {sortBy === "employeeId"
                  ? sortDirection === "asc"
                    ? "↑"
                    : "↓"
                  : ""}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedTasks.map((task) => (
              <TableRow
                key={task.id}
                className="cursor-pointer hover:bg-slate-100"
                onClick={() => openTaskDialog(task)}
              >
                <TableCell>
                  <span className="text-blue-600">
                    {formatInTimeZone(new Date(task.datetime), APP_TIMEZONE, "yyyy")}
                  </span>
                  /
                  <span className="text-red-600">
                    {formatInTimeZone(new Date(task.datetime), APP_TIMEZONE, "MM")}
                  </span>
                  /
                  <span className="text-green-600">
                    {formatInTimeZone(new Date(task.datetime), APP_TIMEZONE, "dd")}
                  </span>
                  ,
                  <span className="">
                    {formatInTimeZone(new Date(task.datetime), APP_TIMEZONE, "HH:mm")}
                  </span>
                </TableCell>
                <TableCell>{task.customer}</TableCell>
                <TableCell>
                  {task.arrived === "yes"
                    ? "Тийм"
                    : task.arrived === "no"
                    ? "Үгүй"
                    : "Сонголтгүй"}
                </TableCell>
                <TableCell>{task.payment || "-"}</TableCell>
                <TableCell>{task.note || "-"}</TableCell>
                <TableCell>
                  {task.employeeId && employeeIdToName(task.employeeId)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <TaskPaginationForSearch totalPages={totalPages} />
      <TaskEditDialog />
    </>
  );
}
