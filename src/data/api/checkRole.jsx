import axios from "axios";
import { domain } from "../../store";

const checkRole = async (jwt) => {
  let res = await axios.get(domain + "/api/users/me", {
    headers: { Authorization: `Bearer ${jwt}` },
    params: {
      populate: "*",
    },
  });
  return res;
};

export default checkRole;
