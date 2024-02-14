import React from "react";
import {  useAuthentication } from "../hooks";
import { Navigate, Outlet } from "react-router";

const PrivateRoute = () => {
  const [jwt] = useAuthentication();

  return jwt ? <Outlet /> : <Navigate to="/sign-in" />;
};

export default PrivateRoute;
