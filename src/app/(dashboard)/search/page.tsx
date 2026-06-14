"use client";

import TaskListForSearch from "@/components/Task/TaskListForSearch";
import TaskSearchForm from "@/components/Task/TaskSearchForm";
import React from "react";

export default function SearchPage() {
  return (
    <div className="px-5 pb-24">
      <TaskSearchForm />
      <TaskListForSearch />
    </div>
  );
}
