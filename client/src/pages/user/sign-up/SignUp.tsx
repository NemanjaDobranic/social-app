import React from "react";
import { ChangeEvent, useState } from "react";
import {
  SubmitButton,
  Wrapper,
  ErrorText,
  ErrorIcon,
  Heading,
  InputField,
} from "./sign-up.styles";
import {
  CardActions,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
} from "@mui/material";
import { create } from "../api-user";
import { Link } from "react-router-dom";
import { ProfileSignUp } from "../../../types/user";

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
      <Wrapper>
        <CardContent>
          <Heading variant="h6">Sign Up</Heading>
          <InputField
            id="name"
            label="Name"
            value={values.name}
            onChange={handleChange("name")}
            margin="normal"
          />
          <InputField
            id="email"
            type="email"
            label="Email"
            value={values.email}
            onChange={handleChange("email")}
            margin="normal"
          />
          <InputField
            id="password"
            label="Password"
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            margin="normal"
          />
          {values.error && (
            <ErrorText color="error">
              <ErrorIcon>error</ErrorIcon>
              {values.error}
            </ErrorText>
          )}
        </CardContent>
        <CardActions>
          <SubmitButton
            color="primary"
            variant="contained"
            type="submit"
            onClick={submit}
          >
            Submit
          </SubmitButton>
        </CardActions>
      </Wrapper>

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
