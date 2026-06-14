import { create } from "zustand";

interface EmployeeDialogStore {
  isEmployeeChooseDialogOpen: boolean;
  openEmployeeChooseDialog: () => void;
  closeEmployeeChooseDialog: () => void;
  toggleEmployeeChooseDialog: () => void;
}

export const useEmployeeChooseDialogStore = create<EmployeeDialogStore>((set) => ({
  isEmployeeChooseDialogOpen: false,
  openEmployeeChooseDialog: () => set({ isEmployeeChooseDialogOpen: true }),
  closeEmployeeChooseDialog: () => set({ isEmployeeChooseDialogOpen: false }),
  toggleEmployeeChooseDialog: () =>
    set((state) => ({ isEmployeeChooseDialogOpen: !state.isEmployeeChooseDialogOpen })),
}));
