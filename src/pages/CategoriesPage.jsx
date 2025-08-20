import CategoriesList from "../components/CategoriesList";

const CategoriesPage = () => {
  return (
    <>
      <div className="w-full min-h-dvh bg-white flex justify-center px-4 overflow-auto">
        <CategoriesList />
      </div>
    </>
  );
};

export default CategoriesPage;
