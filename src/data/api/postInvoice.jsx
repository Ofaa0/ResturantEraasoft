import axios from "axios";
import { domain } from "../../store";

const postInvoice = (orderList, payType) => {
  let res = axios.post(domain + "/api/invoices", {
    data: {
      content: orderList,
      type: payType,
      users_permissions_user: {
        id: JSON.parse(sessionStorage.getItem("user-data")).id,
      },
    },
  });
  return res;
};

export default postInvoice;
