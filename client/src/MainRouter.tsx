import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./core/home/Home";
import Users from "./user/users/Users";
import SignUp from "./user/sign-up/SignUp";
import SignIn from "./auth/sign-in/SignIn";
import Profile from "./user/profile/Profile";
import EditProfile from "./user/edit-profile/EditProfile";
import PrivateRoute from "./auth/PrivateRoute";
import Menu from "./core/menu/Menu";
import { useSSRDone } from "./hooks";
import LoadingScreen from "./components/LoadingScreen";

const MainRouter = () => {
  const isSSRDone = useSSRDone();

  if (!isSSRDone) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/sign-in" element={<SignIn />} />

        <Route path="/user/" element={<PrivateRoute />}>
          <Route path=":userId" element={<Profile />} />
          <Route path="edit/:userId" element={<EditProfile />} />
        </Route>
      </Routes>
    </>
  );
};

export default MainRouter;
