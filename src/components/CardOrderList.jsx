import { domain, useOrderList } from "../store";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import { FaRegTrashAlt } from "react-icons/fa";
import { motion } from "motion/react";

const CardOrderList = ({ el, index }) => {
  const { increaseQTY, decreaseQTY, removeItem } = useOrderList();
  return (
    <motion.div
      exit={{ scale: 0 }}
      key={el.documentId}
      className="w-full p-3 bg-white shadow-xl flex flex-col gap-3"
    >
      <img src={domain + el?.img?.url} alt="" />
      <h1 className="text-gray-900 text-2xl text-center">{el.name}</h1>
      <div className="flex justify-between w-full items-center">
        <div className="flex items-center gap-2">
          <p className="text-gray-900">Quntaty : </p>
          <p className="text-gray-900">{el.qty}</p>
        </div>
        <div className="flex items-center gap-2">
          <p
            onClick={() => {
              increaseQTY(index);
            }}
            className="text-gray-900 bg-green-500 px-3 py-2 cursor-pointer rounded-2xl"
          >
            <GoPlus />
          </p>
          <p
            onClick={() => {
              decreaseQTY(index);
            }}
            className="text-gray-900 bg-red-500 px-3 py-2 cursor-pointer rounded-2xl"
          >
            <FiMinus />
          </p>
          <p
            onClick={() => {
              removeItem(index);
            }}
            className="text-gray-900 bg-gray-500 px-3 py-2 cursor-pointer rounded-2xl"
          >
            <FaRegTrashAlt />
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <p className="text-gray-900">Price : </p>
        <p className="text-gray-900">{el.price * el.qty} EGP</p>
      </div>
    </motion.div>
  );
};

export default CardOrderList;
