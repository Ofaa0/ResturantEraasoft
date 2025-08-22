import { domain, useOrderList } from "../store";
import { motion } from "motion/react";

const FoodCard = ({food}) => {
  const { openList } = useOrderList();
  return (
    <motion.div
    whileTap={{scale:0.8}}
    onClick={openList}
      className="card bg-white shadow-xl cursor-pointer h-[500px]"
    >
      <figure>
        <img loading="lazy" src={domain + food.img?.url} alt="Shoes" />
      </figure>
      <div className="flex flex-col justify-between h-[150px] py-4">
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
