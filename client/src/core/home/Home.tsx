import React from "react";
import { Card, CardMedia, Typography } from "./home.styles";
import { CardContent } from "@mui/material";
import UnicornImg from "../../../public/assets/images/unicorn-bike.jpg";

const Home = () => {
  return (
    <Card>
      <Typography variant="h6">Home Page</Typography>
      <CardMedia image={UnicornImg} title="Unicorn Bicycle" />
      <CardContent>
        <Typography variant="body1">
          Welcome to the MERN Skeleton home page.
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Home;
