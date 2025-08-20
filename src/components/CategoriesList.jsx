import axios from "axios";
import { useEffect, useState } from "react";
import { domain } from "../store";
import CategoryCard from "./CategoryCard";
const CategoriesList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios
      .get(domain + "/api/categories", {
        params: {
          populate: "*",
        },
      })
      .then((res) => {
        console.log(res.data.data);
        setCategories(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);
  return (
    <div className="container pt-3">
      <div className="text-center">
        <h1 className="text-gray-900 font-bold text-2xl">
          Welcome in Categories Page
        </h1>
        <p className="text-gray-900 text-[22px]">
          We have {categories.length} categories
        </p>
      </div>
      {loading ? (
        <div className="text-center h-full flex items-center justify-center flex-col">
          <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-yellow-500 mx-auto"></div>
          <h2 className="text-zinc-900 dark:text-white mt-4">Loading...</h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            Your adventure is about to begin
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 py-6">
          {categories.map((el) => (
            <CategoryCard key={el.documentId} category={el} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoriesList;
