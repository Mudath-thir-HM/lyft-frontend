export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  PRODUCT_DETAIL: "/product/:id",
  CATEGORY: "/category",
  CATEGORY_DETAIL: "/products/category/:name",
  LOGIN: "/login",
  SIGNUP: "/signup",

  CART: "/cart",
  CHECKOUT: "/checkout",
  PROFILE: "/profile",
  ORDERS: "/orders",
  ORDER_DETAIL: "/orders/:id",

  ADMIN_DASHBOARD: "/admin",
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_PRODUCTS_NEW: "/admin/products/new",
  ADMIN_PRODUCTS_EDIT: "/admin/products/:id/edit",
} as const;

export const buildRoute = {
  productDetail: (id: number) => `/product/${id}`,
  categoryDetail: (name: string) => `/products/category/${name}`,
  adminProductEdit: (id: number) => `/admin/products/${id}/edit`,
  orderDetail: (id: number) => `/order/${id}`,
};
