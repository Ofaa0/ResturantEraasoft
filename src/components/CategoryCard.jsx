import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { domain } from "../store";

const CategoryCard = ({ category }) => {
  return (
    <motion.div whileTap={{ scale: 0.8 }}>
      <Link
        to={`cates/${category.documentId}`}
        className="card bg-white shadow-xl py-5 hover:bg-yellow-500 transition h-[350px] flex flex-col justify-between"
      >
        <figure>
          <img loading="lazy" src={domain + category.img?.url} alt="Shoes" />
        </figure>
        <div className="">
          <h2 className="text-2xl text-center capitalize w-full font-bold text-gray-900">
            {category.name}
          </h2>
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
