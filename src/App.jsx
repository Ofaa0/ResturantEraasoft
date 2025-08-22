import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import MainLayout from "./layout/MainLayout";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryFoodsPage from "./pages/CategoryFoodsPage";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />}></Route>
          <Route path="/" element={<LoginPage />}></Route>
          <Route path="/pos" element={<MainLayout />}>
            <Route index element={<CategoriesPage />}></Route>
            <Route path="cates/:cateId" element={<CategoryFoodsPage />}></Route>
          </Route>
          <Route path="/admin" element={<MainLayout />}>
            <Route
              index
              element={
                <h1 className="text-6xl text-center mt-8 text-white">
                  Admin Page
                </h1>
              }
            ></Route>
            {/* <Route
              path="cates/:cateId"
              element={<CategoryFoodsPage />}
            ></Route> */}
          </Route>
          <Route
            path="*"
            element={
              <h1 className="text-6xl text-center mt-8 text-white">
                404 ERROR | Page not found
              </h1>
            }
          ></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
