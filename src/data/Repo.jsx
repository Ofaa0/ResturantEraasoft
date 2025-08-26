import authUser from "./api/authUser";
import checkRole from "./api/checkRole";
import getCategories from "./api/getCategories";
import getCategoryFoods from "./api/getCategoryFoods";
import postInvoice from "./api/postInvoice";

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

// ------------Invoice APIs------------------
export const InvoiceRepo = {
  post_invoice: (orderList, payType) => postInvoice(orderList, payType),
};
  const saveInvoice = () => {
    InvoiceRepo.post_invoice(orderList, payType.current.value)
      .then(async (res) => {
        await InvoiceItemRepo.post_invoice_item(orderList, res);
        closeModal();
        closeList();
        clearOrderList();
        toast.success("Your invoice is saved successfully");
      })
      .catch((err) => console.log(err));
  };

