import axios from "axios";
import { domain } from "../../store";

const getCategoryFoods = async (params) => {
  let res = await axios.get(domain + `/api/categories/${params.cateId}`, {
    params: {
      populate: {
        products: {
          populate: "*",
        },
      },
    },
  });
  return res;
};

export default getCategoryFoods;
