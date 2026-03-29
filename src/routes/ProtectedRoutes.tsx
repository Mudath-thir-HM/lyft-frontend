import { Outlet, Navigate } from "react-router-dom";
import { ROUTES } from "../constants";

const ProtectedRoutes = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.HOME} replace />;
};

export default ProtectedRoutes;
