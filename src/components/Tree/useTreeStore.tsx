import { create } from "zustand";

interface TreeState {
  selected: number | null;
  expanded: Record<number, boolean>;
  select: (id: number) => void;
  expand: (id: number) => void;
}

export const useTreeStore = create<TreeState>()((set) => ({
  selected: null,
  expanded: {},
  select: (id: number) =>
    set((state) => ({ selected: id === state.selected ? id : null })),
  expand: (id: number) =>
    set((state) => ({
      expanded: { id: state.expanded[id] },
    })),
}));
