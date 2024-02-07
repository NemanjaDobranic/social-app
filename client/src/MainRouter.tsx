import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./core/home/Home";

const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
};

export default MainRouter;
