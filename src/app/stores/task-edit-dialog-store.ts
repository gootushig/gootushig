import { create } from "zustand";
import { Task } from "@prisma/client";

interface EditDialogState {
  isTaskDialogOpen: boolean;
  selectedTask: Task | null;
  openTaskDialog: (task: Task) => void;
  closeTaskDialog: () => void;
}

export const useEditDialogStore = create<EditDialogState>((set) => ({
  isTaskDialogOpen: false,
  selectedTask: null,
  openTaskDialog: (task) =>
    set({ isTaskDialogOpen: true, selectedTask: task }),
  closeTaskDialog: () =>
    set({ isTaskDialogOpen: false, selectedTask: null }),
}));
