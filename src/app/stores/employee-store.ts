"use client";

import { create } from "zustand";

interface Employee {
  id: string;
  name: string;
}

interface EmployeeStore {
  employees: Employee[];
  selectedEmployeeId: string | null;
  setEmployees: (data: Employee[]) => void;
  setSelectedEmployeeId: (id: string | null) => void;
  fetchEmployees: () => Promise<void>;
}

// 👇 Store гадна fetch функц
const fetchEmployeesFn = async (set: (partial: Partial<EmployeeStore>) => void) => {
  const res = await fetch("/api/employee");
  const data = await res.json();
  set({ employees: data });
};

export const useEmployeeStore = create<EmployeeStore>((set) => ({
  employees: [],
  selectedEmployeeId: null,
  setEmployees: (data) => set({ employees: data }),
  setSelectedEmployeeId: (id) => set({ selectedEmployeeId: id }),
  fetchEmployees: () => fetchEmployeesFn(set), // 👈 Тогтвортой reference
}));
