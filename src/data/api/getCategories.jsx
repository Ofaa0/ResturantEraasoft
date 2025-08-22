import axios from "axios";
import { domain } from "../../store";

const getCategories = async () => {
  let res = await axios.get(domain + "/api/categories", {
    params: {
      populate: "*",
    },
  });
  return res;
};

export default getCategories;
