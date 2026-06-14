import { create } from "zustand";

interface TaskDialogStore {
  isTaskDialogOpen: boolean;
  openTaskDialog: () => void;
  closeTaskDialog: () => void;
  toggleTaskDialog: () => void;
}

export const useDialogStore = create<TaskDialogStore>((set) => ({
  isTaskDialogOpen: false,
  openTaskDialog: () => set({ isTaskDialogOpen: true }),
  closeTaskDialog: () => set({ isTaskDialogOpen: false }),
  toggleTaskDialog: () =>
    set((state) => ({ isTaskDialogOpen: !state.isTaskDialogOpen })),
}));

