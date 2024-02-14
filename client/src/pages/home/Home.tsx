import React from "react";
import { Wrapper, Heading, ImageMedia } from "./home.styles";
import { CardContent, Typography } from "@mui/material";
import "../../types/image";
import UnicornImg from "../../../public/assets/images/unicorn-bike.jpg";

const Home = () => {
  return (
    <Wrapper>
      <Heading variant="h6">Home Page</Heading>
      <ImageMedia image={UnicornImg} title="Unicorn Bicycle" />
      <CardContent>
        <Typography variant="body1">
          Welcome to the MERN Skeleton home page.
        </Typography>
      </CardContent>
    </Wrapper>
  );
};

export default Home;
