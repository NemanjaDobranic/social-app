import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Users from "./pages/user/users/Users";
import SignUp from "./pages/user/sign-up/SignUp";
import SignIn from "./pages/sign-in/SignIn";
import Profile from "./pages/user/profile/Profile";
import EditProfile from "./pages/user/edit-profile/EditProfile";
import PrivateRoute from "./guards/PrivateRoute";
import Menu from "./components/Menu";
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
