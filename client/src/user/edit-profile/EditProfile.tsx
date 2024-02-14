import React from "react";
import { ChangeEvent, useState, useEffect } from "react";
import {
  SubmitButton,
  Wrapper,
  ErrorText,
  ErrorIcon,
  Heading,
  InputField,
} from "../sign-up/sign-up.styles";
import { CardActions, CardContent } from "@mui/material";
import { ProfileSignUp } from "../../types/user";
import { create, read, update } from "../api-user";
import theme from "../../theme";
import useAuthentication from "../../hooks/useAuthentication";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const [values, setValues] = useState({
    name: "",
    password: "",
    email: "",
    error: "",
  });
  const [jwt] = useAuthentication();
  const navigate = useNavigate();

  useEffect(() => {
    const ctrl = new AbortController();
    const signal = ctrl.signal;

    jwt &&
      read({ userId: jwt.user._id }, jwt.token, signal).then(
        ({ name, email }) =>
          setValues(() => ({
            name,
            email,
            password: "",
            error: "",
          }))
      );

    return () => {
      ctrl.abort();
    };
  }, []);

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

    jwt &&
      update({ userId: jwt.user._id }, jwt.token, user)
        .then(({ _id }) => navigate("/user/" + _id))
        .catch((e) => setValues({ ...values, error: e.message }));
  };

  return (
    <>
      <Wrapper>
        <CardContent>
          <Heading variant="h6" style={{ color: theme.palette.protectedTitle }}>
            Edit Profile
          </Heading>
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
    </>
  );
};

export default EditProfile;
