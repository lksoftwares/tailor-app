import { Outlet, Navigate } from "react-router-dom";
import check_token from "./check_token";

function ProtectedLayout() {
  const isAuth = check_token();

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedLayout;