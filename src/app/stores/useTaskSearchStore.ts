import { create } from "zustand";

interface TaskSearchFilter  {
  currentPage: number;
  itemsPerPage: number;
  searchTerm: string;
  startDate: string | undefined; // Шинэ талбар
  endDate: string | undefined; // Шинэ талбар
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (count: number) => void;
  setSearchTerm: (term: string) => void;
  setStartDate: (date: string | undefined) => void; // Шинэ функц
  setEndDate: (date: string | undefined) => void; // Шинэ функц
}

export const useTaskSearchStore = create<TaskSearchFilter >((set) => ({
  currentPage: 1,
  itemsPerPage: 10,
  searchTerm: "",
  startDate: undefined, // Анх хоосон
  endDate: undefined, // Анх хоосон
  setCurrentPage: (page) => set({ currentPage: page }),
  setItemsPerPage: (count) => set({ itemsPerPage: count }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setStartDate: (date) => set({ startDate: date }),
  setEndDate: (date) => set({ endDate: date }),
}));