import React from "react";
import { Wrapper, WelcomeText, ImageMedia } from "./home.styles";
import { CardContent, Typography } from "@mui/material";
import "../../types/image";
import UnicornImg from "../../../public/assets/images/unicorn-bike.jpg";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <Wrapper>
      <Typography variant="h6">Home Page</Typography>
      <ImageMedia image={UnicornImg} title="Unicorn Bicycle" />
      <CardContent>
        <WelcomeText variant="body1">
          Welcome to the MERN Skeleton home page.
        </WelcomeText>

        <Link to="/sign-up">Sign Up</Link>
      </CardContent>
    </Wrapper>
  );
};

export default Home;
