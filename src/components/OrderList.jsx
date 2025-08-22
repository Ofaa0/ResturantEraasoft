import { useOrderList } from "../store";
import { motion } from "motion/react";

const OrderList = () => {
  const { closeList } = useOrderList();
  return (
    <>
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
          className="w-1/4 bg-white absolute top-0 right-0 h-full"
        ></motion.div>
      </motion.div>
    </>
  );
};

export default OrderList;
