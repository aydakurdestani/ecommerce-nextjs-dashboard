import { create } from "zustand";
import { getCategories } from "../_libs/api";

type CategoryStore = {
  categories: string[];
  fetchCategories: () => Promise<void>;
};

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  fetchCategories: async () => {
    const data = await getCategories();
    set({ categories: data });
  },
}));
