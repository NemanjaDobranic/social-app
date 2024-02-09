import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./core/home/Home";
import Users from "./user/users/Users";
import SignUp from "./user/sign-up/SignUp";
import SignIn from "./auth/sign-in/SignIn";

const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/users" element={<Users />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/sign-in" element={<SignIn />} />
    </Routes>
  );
};

export default MainRouter;
