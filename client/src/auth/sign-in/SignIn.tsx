import React, { ChangeEvent } from "react";
import { useState } from "react";
import {
  SubmitButton,
  Wrapper,
  ErrorIcon,
  ErrorText,
  InputField,
  Heading,
} from "./sign-in.styles";
import { CardActions, CardContent } from "@mui/material";
import { signIn } from "../api-auth";
import { Credential } from "../../types/auth";
import { useLocation, useNavigate } from "react-router-dom";
import useAuthentication from "../../hooks/useAuthentication";

const SignIn = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
    error: "",
    redirectToReferrer: false,
  });
  const navigate = useNavigate();
  const location = useLocation();
  const [, authenticate] = useAuthentication();

  const handleChange =
    (name: string) => (event: ChangeEvent<HTMLInputElement>) =>
      setValues({ ...values, [name]: event.target.value });

  const submit = () => {
    const user: Credential = {
      email: values.email,
      password: values.password,
    };

    signIn(user)
      .then((data) => {
        authenticate(data);
        navigate(location.state || "/");
      })
      .catch((error) => setValues({ ...values, error: error.message }));
  };

  return (
    <Wrapper>
      <CardContent>
        <Heading variant="h6">Sign In</Heading>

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
          variant="contained"
          type="submit"
          color="primary"
          onClick={submit}
        >
          Submit
        </SubmitButton>
      </CardActions>
    </Wrapper>
  );
};

export default SignIn;
