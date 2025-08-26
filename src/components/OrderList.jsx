import { useOrderList, useCheckoutModal } from "../store";
import { AnimatePresence, motion } from "motion/react";

import CheckoutModal from "./CheckoutModal";
import CardOrderList from "./CardOrderList";

const OrderList = () => {
  const { orderList, closeList, clearOrderList } = useOrderList();
  const { modalState, openModal } = useCheckoutModal();
  return (
    <>
      {modalState && <CheckoutModal />}
      <motion.div
        key="box"
        exit={{ opacity: 0 }}
        onClick={closeList}
        className="w-screen h-dvh fixed top-0 left-0 bg-black/50 z-50"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ x: 500 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.3, ease: "linear" }}
          className="w-1/4 bg-white absolute top-0 right-0 h-full flex flex-col p-4 pt-0 overflow-y-auto"
        >
          {orderList.length > 0 && (
            <div className="w-full sticky top-0 left-0 overflow-hidden z-[300] h-[100px] pb-22 py-4 bg-white">
              <button
                onClick={clearOrderList}
                className="btn btn-error btn-soft capitalize w-full font-medium text-2xl mb-2"
              >
                Clear List
              </button>
              <button
                onClick={openModal}
                className="btn btn-warning capitalize w-full font-medium text-2xl"
              >
                checkout
              </button>
            </div>
          )}
          {orderList.length == 0 ? (
            <h1 className="text-gray-900 text-4xl text-center capitalize pt-4">
              no items in your order list
            </h1>
          ) : (
            orderList.map((el, index) => (
              <AnimatePresence key={el.documentId}>
                <CardOrderList el={el} index={index} />
              </AnimatePresence>
            ))
          )}
        </motion.div>
      </motion.div>
    </>
  );
};

export default OrderList;
