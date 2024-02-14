import React, { useEffect, useState } from "react";
import { AppBar, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { Home } from "@mui/icons-material";
import { NavLink, useNavigate } from "react-router-dom";
import theme from "../../theme";
import { useAuthentication } from "../../hooks";
import { Jwt } from "../../types/auth";

const Menu = () => {
  const navigate = useNavigate();
  const [initialJwt, , clearJwt] = useAuthentication();
  const [jwt, setJwt] = useState(initialJwt);

  useEffect(() => {
    const handleJwtChange = (event: CustomEvent<Jwt | undefined>) => {
      setJwt(event.detail);
    };

    window.addEventListener(
      "jwtChange",
      handleJwtChange as EventListenerOrEventListenerObject
    );
    return () => {
      window.removeEventListener(
        "jwtChange",
        handleJwtChange as EventListenerOrEventListenerObject
      );
    };
  }, []);

  const styleLink = ({ isActive }: { isActive: Boolean }) =>
    isActive ? { color: theme.palette.secondary.main } : { color: "#ffffff" };

  const signOut = () => {
    clearJwt();
    navigate("/");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6"> MERN Skeleton</Typography>
        <NavLink to="/" style={styleLink}>
          <IconButton aria-label="Home" color="inherit">
            <Home />
          </IconButton>
        </NavLink>
        <NavLink to="/users" style={styleLink}>
          <Button color="inherit">Users</Button>
        </NavLink>

        {!jwt ? (
          <>
            <NavLink to="/sign-up" style={styleLink}>
              <Button color="inherit">Sign Up</Button>
            </NavLink>
            <NavLink to="/sign-in" style={styleLink}>
              <Button color="inherit">Sign In</Button>
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to={`/user/${jwt.user._id}`} style={styleLink}>
              <Button color="inherit">My Profile</Button>
            </NavLink>
            <Button color="inherit" onClick={signOut}>
              Sign Out
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Menu;
