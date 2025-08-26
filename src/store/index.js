import { create } from "zustand";
import toast from "react-hot-toast";

export let domain = "http://82.112.241.233:2600";

const useStore = create((set) => ({
  count: 1,
  inc: () => set((state) => ({ count: state.count + 1 })),
}));
export const useCheckoutModal = create((set) => ({
  modalState: false,
  openModal: () => set(() => ({ modalState: true })),
  closeModal: () => set(() => ({ modalState: false })),
}));
export const useOrderList = create((set, get) => ({
  listState: false,
  orderList: [],
  calcTotalList: () =>
    get().orderList.reduce((acc, el) => acc + el.price * el.qty, 0),
  openList: () => set(() => ({ listState: true })),
  closeList: () => set(() => ({ listState: false })),
  addToOrderList: (product) =>
    set((state) => {
      let listCopy = [...state.orderList];
      let productIndex = state.orderList.findIndex(
        (el) => product.documentId == el.documentId
      );
      if (productIndex == -1) {
        listCopy = [...state.orderList, { ...product, qty: 1 }];
        toast.success("Your item is added");
      } else {
        listCopy[productIndex].qty++;
        toast.success(`Current Quantaty is ${listCopy[productIndex].qty}`);
      }
      return { orderList: listCopy };
    }),
  increaseQTY: (index) =>
    set((state) => {
      let listCopy = [...state.orderList];
      listCopy[index].qty++;
      return { orderList: listCopy };
    }),
  removeItem: (index) =>
    set((state) => {
      let listCopy = [...state.orderList];
      listCopy.splice(index, 1);
      toast("Your item is removed", {
        icon: "🗑️",
      });
      return { orderList: listCopy };
    }),
  decreaseQTY: (index) =>
    set((state) => {
      let listCopy = [...state.orderList];
      if (listCopy[index].qty > 1) {
        listCopy[index].qty--;
      } else {
        listCopy.splice(index, 1);
        toast("Your item is removed", {
          icon: "🗑️",
        });
      }
      return { orderList: listCopy };
    }),
  clearOrderList: () => set(() => {
    return {orderList:[]}
  }),
}));

// export const total = set((state) =>
//   state.orderList.reduce((acc, el) => acc + el.price * el.qty, 0)
// );
// export const total = useOrderList((state) =>
//   state.orderList.reduce((acc, el) => acc + el.price * el.qty, 0)
// );
