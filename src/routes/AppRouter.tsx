import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ROUTES } from "../constants/index";
import App from "../App";
import ProductsPage from "../pages/ProductsPage";
import ProductsDetailPage from "../pages/ProductsDetailPage";
import CategoryPage from "../pages/CategoryPage";
import CategoryDetailPage from "../pages/CategoryDetailPage";
import LoginPage from "../pages/LoginPage";
import SignUpPage from "../pages/SignUpPage";
import ProtectedRoutes from "./ProtectedRoutes";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import ProfilePage from "../pages/ProfilePage";
import OrdersPage from "../pages/OrdersPage";
import OrderDetailPage from "../pages/OrderDetailPage";
import AdminRoute from "./AdminRoute";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProductsPage from "../pages/admin/AdminProductsPage";
import AdminProductsForm from "../pages/admin/AdminProductsForm";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: ROUTES.HOME,
      element: <App />,
      children: [
        { path: ROUTES.PRODUCTS, element: <ProductsPage /> },
        { path: ROUTES.PRODUCT_DETAIL, element: <ProductsDetailPage /> },
        { path: ROUTES.CATEGORY, element: <CategoryPage /> },
        { path: ROUTES.CATEGORY_DETAIL, element: <CategoryDetailPage /> },
        { path: ROUTES.LOGIN, element: <LoginPage /> },
        { path: ROUTES.SIGNUP, element: <SignUpPage /> },

        {
          element: <ProtectedRoutes />,
          children: [
            { path: ROUTES.CART, element: <CartPage /> },
            { path: ROUTES.CHECKOUT, element: <CheckoutPage /> },
            { path: ROUTES.PROFILE, element: <ProfilePage /> },
            { path: ROUTES.ORDERS, element: <OrdersPage /> },
            { path: ROUTES.ORDER_DETAIL, element: <OrderDetailPage /> },
          ],
        },

        {
          element: <AdminRoute />,
          children: [
            { path: ROUTES.ADMIN_DASHBOARD, element: <AdminDashboard /> },
            { path: ROUTES.ADMIN_PRODUCTS, element: <AdminProductsPage /> },
            {
              path: ROUTES.ADMIN_PRODUCTS_EDIT,
              element: <AdminProductsForm />,
            },
            { path: ROUTES.ADMIN_PRODUCTS_NEW, element: <AdminProductsForm /> },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
