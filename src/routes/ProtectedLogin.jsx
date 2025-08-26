import { Navigate } from "react-router-dom";

export const ProtectedLogin = ({ children }) => {
  let jwt =
    localStorage.getItem("user-jwt") || sessionStorage.getItem("user-jwt");
  let userData = JSON.parse(sessionStorage.getItem("user-data"));
  let userRole = userData?.user_role?.name;

  if (jwt) {
    if (userRole == "admin") {
      return <Navigate to={"/admin"} replace />;
    } else {
      return <Navigate to={"/pos"} replace />;
    }
  }
  return children;
};
