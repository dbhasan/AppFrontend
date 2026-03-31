import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Auth";
import PrivateLayout from "../layouts/PrivateLayout";
import Role from "../pages/Roles/Index";
import Right from "../pages/right/Index";
import RoleRight from "../pages/RoleRight/Index";
import User from "../pages/User/Index";
import Password from "../pages/password/Index";
import ProtectedRoute from "../component/auth/routePermissionCheck";
import Home from "../pages/Home";
import Customer from "../pages/Customer/Index";
import Supplier from "../pages/Supplier/Index";

import Chamber from "../pages/Chamber/Index";
import Floor from "../pages/Floor/Index";
import Block from "../pages/Block/Index";



const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <PrivateLayout />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/role",
        element: <Role />,
      },
      {
        path: "/right",
        element: <Right />,
      },
      {
        path: "/role-right",
        element: <RoleRight />,
      },

      {
        path: "/users",
        element: <User />,
      },
      {
        path: "/password",
        element: <Password />,
      },

      {
        path: "/chamber",
        element: <Chamber />,
      },
      {
        path: "/floor",
        element: <Floor />,
      },
      {
        path: "/block",
        element: <Block />,
      },

      {
        path: "/customer",
        element: <Customer />,
      },
      {
        path: "/supplier",
        element: <Supplier />,
      },
      

    ],
  },

]);

export default router;
