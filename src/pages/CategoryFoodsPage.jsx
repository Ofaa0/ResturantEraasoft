import CategoryFoodList from "../components/CategoryFoodList";

const CategoryFoodsPage = () => {
  return (
    <>
      <div className="w-full min-h-dvh bg-white flex justify-center px-4 overflow-auto">
        <CategoryFoodList />
      </div>
    </>
  );
};

export default CategoryFoodsPage;
