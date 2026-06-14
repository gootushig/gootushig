import { create } from "zustand";

interface TaskCreateDialogStore {
  isTaskDialogOpen: boolean;
  openTaskDialog: () => void;
  closeTaskDialog: () => void;
  toggleTaskDialog: () => void;
}

export const useCreateDialogStore = create<TaskCreateDialogStore>((set) => ({
  isTaskDialogOpen: false,
  openTaskDialog: () => set({ isTaskDialogOpen: true }),
  closeTaskDialog: () => set({ isTaskDialogOpen: false }),
  toggleTaskDialog: () =>
    set((state) => ({ isTaskDialogOpen: !state.isTaskDialogOpen })),
}));

