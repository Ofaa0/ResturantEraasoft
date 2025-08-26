import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  let jwt =
    localStorage.getItem("user-jwt") || sessionStorage.getItem("user-jwt");
  let userData = JSON.parse(sessionStorage.getItem("user-data"));
  let userRole = userData?.user_role?.name;
  if (!jwt) {
    return <Navigate to={"/login"} replace />;
  }
  if (jwt) {
    if (!allowedRole.includes(userRole)) {
      if (userRole == "admin") {
        return <Navigate to={"/admin"} replace />;
      } else {
        return <Navigate to={"/pos"} replace />;
      }
    }
  }
  return children;
};

export default ProtectedRoute;
