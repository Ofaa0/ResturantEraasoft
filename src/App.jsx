import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import MainLayout from "./layout/MainLayout";
import CategoriesPage from "./pages/CategoriesPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />}></Route>
          <Route path="/pos" element={<MainLayout />}>
            <Route index element={<CategoriesPage />}></Route>
            <Route
              path="cates/:productId"
              element={<h1 className="text-yellow-400">ProductDetails Page</h1>}
            ></Route>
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
