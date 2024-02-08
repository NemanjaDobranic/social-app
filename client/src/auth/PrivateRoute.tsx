import React from "react";
import { isAuthenticated } from "./auth-helper";
import { Navigate, Outlet } from "react-router";

const PrivateRoute = () => {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/sign-in" />;
};

export default PrivateRoute;
