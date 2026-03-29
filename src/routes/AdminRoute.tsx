import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../constants";

const AdminRoute = () => {
  const isAdmin = !!localStorage.getItem("admin");

  return isAdmin ? <Outlet /> : <Navigate to={ROUTES.HOME} replace />;
};

export default AdminRoute;
