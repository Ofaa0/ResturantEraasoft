import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FoodCard from "./FoodCard";
import { CategoryFoodsRepo } from "../data/Repo";

const CategoryFoodList = () => {
  const params = useParams();
  console.log(params);

  const [categoryList, setCategoryList] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    CategoryFoodsRepo.get_category_food(params)
      .then((res) => {
        console.log(res.data.data);

        setCategoryList(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        console.log(err);
      });
  }, [params.cateId]);
  return (
    <div className="container pt-3">
      <div className="text-center">
        <h1 className="text-gray-900 font-bold text-2xl capitalize">
          Welcome in {categoryList?.name} Page
        </h1>
        <p className="text-gray-900 text-[22px]">
          We have {categoryList?.products?.length} kinds of {categoryList?.name}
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
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 py-6"
        >
          {categoryList.products?.map((el,index) => (
            <FoodCard key={el.documentId} food={el} index={index}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryFoodList;
