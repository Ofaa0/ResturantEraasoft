import authUser from "./api/authUser";
import checkRole from "./api/checkRole";
import getCategories from "./api/getCategories";
import getCategoryFoods from "./api/getCategoryFoods";

// --------Login APIs----------
export const LoginRepo = {
  auth_user: (values) => authUser(values),
  check_role: (jwt) => checkRole(jwt),
};

// ---------Categories APTs----------
export const CategoriesRepo = {
  get_categories: () => getCategories(),
};
// ---------Category Foods APTs----------
export const CategoryFoodsRepo = {
  get_category_food: (params) => getCategoryFoods(params),
};
