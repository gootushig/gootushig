import { create } from "zustand";
import { Employee } from "@prisma/client";

interface EditDialogState {
  isEmployeeDialogOpen: boolean;
  selectedEmployee: Employee | null;
  openEmployeeDialog: (employee: Employee) => void;
  closeEmployeeDialog: () => void;
}

export const useEmployeeEditDialogStore = create<EditDialogState>((set) => ({
  isEmployeeDialogOpen: false,
  selectedEmployee: null,
  openEmployeeDialog: (employee) =>
    set({ isEmployeeDialogOpen: true, selectedEmployee: employee }),
  closeEmployeeDialog: () =>
    set({ isEmployeeDialogOpen: false, selectedEmployee: null }),
}));
