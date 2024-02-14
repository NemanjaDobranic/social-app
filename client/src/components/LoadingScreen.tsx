import { Box, CircularProgress, styled } from "@mui/material";
import React from "react";

const Wrapper = styled(Box)(({ theme }) => ({
  top: "50%",
  left: "50%",
  transform: "translate(-50%,-50%)",
}));

const LoadingScreen = () => {
  return (
    <Wrapper>
      <CircularProgress />
    </Wrapper>
  );
};

export default LoadingScreen;
