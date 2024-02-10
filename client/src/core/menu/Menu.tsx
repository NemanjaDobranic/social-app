import { AppBar, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { Home } from "@mui/icons-material";
import React, { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import theme from "../../theme";
import { clearJwt, isAuthenticated } from "../../auth/auth-helper";

const Menu = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState(isAuthenticated());

  useEffect(() => {
    setIsAuth(isAuthenticated());
  }, [location.pathname]);

  const styleLink = ({ isActive }: { isActive: Boolean }) =>
    isActive ? { color: theme.palette.secondary.main } : { color: "#ffffff" };

  const signOut = () =>
    clearJwt(() => {
      setIsAuth(isAuthenticated());
      navigate("/");
    });

    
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

        {!isAuth ? (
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
            <NavLink to={`/user/${isAuth.user._id}`} style={styleLink}>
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
