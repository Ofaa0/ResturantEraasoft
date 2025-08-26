import { domain, useOrderList } from "../store";
import { motion } from "motion/react";

const FoodCard = ({ food, index }) => {
  const { openList, addToOrderList } = useOrderList();
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ ease: "linear", delay: index * 0.3 }}
      whileTap={{ scale: 0.8 }}
      onClick={() => {
        openList();
        addToOrderList(food);
      }}
      className="card bg-white shadow-xl cursor-pointer h-[400px] flex flex-col justify-between"
    >
      <figure>
        <img loading="lazy" src={domain + food.img?.url} alt="Shoes" />
      </figure>
      <div className="flex flex-col justify-end gap-2 h-[150px] py-4">
        <h2 className="text-2xl text-center capitalize w-full font-bold text-gray-900">
          {food.name}
        </h2>
        <p className="text-3xl text-center capitalize w-full font-bold text-yellow-500 ">
          {food.price} EGP
        </p>
      </div>
    </motion.div>
  );
};

export default FoodCard;
