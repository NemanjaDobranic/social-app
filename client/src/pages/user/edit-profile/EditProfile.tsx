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
import { create, read, update } from "../api-user";
import { useNavigate } from "react-router-dom";
import { useAuthentication } from "../../../hooks";
import theme from "../../../theme";
import { ProfileSignUp, User } from "../../../types/user";

const EditProfile = () => {
  const [values, setValues] = useState({
    name: "",
    about: "",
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
        ({ name, email, about }) =>
          setValues(() => ({
            name,
            email,
            about,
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
    const { name, email, password, about } = values;
    const body: Partial<User> = {
      name,
      email,
      about,
      password,
    };

    jwt &&
      update({ userId: jwt.user._id }, jwt.token, body)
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
            id="about"
            label="About"
            multiline
            rows="2"
            value={values.about}
            onChange={handleChange("about")}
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
