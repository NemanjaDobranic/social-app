import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./core/home/Home";
import Users from "./user/users/Users";

const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  );
};

export default MainRouter;
