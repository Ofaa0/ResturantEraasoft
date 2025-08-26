import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { LoginRepo } from "../data/Repo";

const useLogin = () => {
  const navigate = useNavigate();
  const login = (values) => {
    LoginRepo.auth_user(values)
      .then((res) => {
        // console.log(res);
        let jwt = res.data.jwt;
        if (values.rememberMe) {
          localStorage.setItem("user-jwt", jwt);
        } else {
          sessionStorage.setItem("user-jwt", jwt);
        }
        if (jwt) {
          LoginRepo.check_role(jwt)
            .then((res) => {
              let role = res.data.user_role.name;
              console.log(role);
              console.log(res.data);
              sessionStorage.setItem("user-data", JSON.stringify(res.data));
              if (role == "admin") {
                toast.success(`Welcome ${res.data.username}`);
                navigate("/admin", { replace: true });
              } else {
                toast.success(`Welcome ${res.data.username}`);
                navigate("/pos", { replace: true });
              }
            })
            .catch((err) => {
              console.log(err);
              localStorage.removeItem("user-jwt");
              sessionStorage.removeItem("user-jwt");
            });
        }
      })
      .catch((err) => toast.error("Wrong email or password"));
  };
  const logout = () => {
    sessionStorage.removeItem("user-jwt");
    sessionStorage.removeItem("user-data");
    localStorage.removeItem("user-jwt");
    navigate("/login");
  };
  // const checkRole = () => {
  //   const jwt =
  //     localStorage.getItem("user-jwt") || sessionStorage.getItem("user-jwt");
  //   if (jwt) {
  //     LoginRepo.check_role(jwt)
  //       .then((res) => {
  //         const adminLocation = location.pathname.includes("admin");
  //         let role = res.data.user_role.name;
  //         if (role == "admin" && !adminLocation) {
  //           navigate("/admin", { replace: true });
  //         } else if (role != "admin" && adminLocation) {
  //           navigate("/pos", { replace: true });
  //         }
  //       })
  //       .catch((err) => {
  //         console.log(err);
  //         localStorage.removeItem("user-jwt");
  //         sessionStorage.removeItem("user-jwt");
  //         navigate("/login", { replace: true });
  //       });
  //   } else {
  //     navigate("/login", { replace: true });
  //   }
  // };
  return { login, logout };
};

export default useLogin;
