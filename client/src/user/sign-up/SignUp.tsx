import React from "react";
import { ChangeEvent, useState } from "react";
import {
  Button,
  Card,
  ErrorTypography,
  Icon,
  TextField,
  Typography,
} from "./sign-up.styles";
import {
  CardActions,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { ProfileSignUp } from "../../types/user";
import { create } from "../api-user";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [values, setValues] = useState({
    name: "",
    password: "",
    email: "",
    open: false,
    error: "",
  });

  const handleChange =
    (name: string) => (event: ChangeEvent<HTMLInputElement>) => {
      setValues({ ...values, [name]: event.target.value });
    };

  const submit = () => {
    const { name, email, password } = values;
    const user: ProfileSignUp = {
      name,
      email,
      password,
    };

    create(user)
      .then(() => setValues({ ...values, error: "", open: true }))
      .catch((e) => setValues({ ...values, error: e.message, open: false }));
  };

  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="h6">Sign Up</Typography>
          <TextField
            id="name"
            label="Name"
            value={values.name}
            onChange={handleChange("name")}
            margin="normal"
          />
          <TextField
            id="email"
            type="email"
            label="Email"
            value={values.email}
            onChange={handleChange("email")}
            margin="normal"
          />
          <TextField
            id="password"
            label="Password"
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            margin="normal"
          />
          {values.error && (
            <ErrorTypography color="error">
              <Icon>error</Icon>
              {values.error}
            </ErrorTypography>
          )}
        </CardContent>
        <CardActions>
          <Button
            color="primary"
            variant="contained"
            type="submit"
            onClick={submit}
          >
            Submit
          </Button>
        </CardActions>
      </Card>

      <Dialog open={values.open} hideBackdrop>
        <DialogTitle>New Account</DialogTitle>
        <DialogContent>
          <DialogContentText>
            New account successfully created.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Link to="/sign-in">
            <Button color="primary" autoFocus variant="contained">
              Sign In
            </Button>
          </Link>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default SignUp;
