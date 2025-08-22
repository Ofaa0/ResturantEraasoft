import { create } from "zustand";

export let domain = "http://82.112.241.233:2600";

const useStore = create((set) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),
}));
export const useOrderList = create((set) => ({
  listState: false,
  openList: () => set(() => ({ listState: true })),
  closeList: () => set(() => ({ listState: false })),
}));
