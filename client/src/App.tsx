import { ThemeProvider } from "@mui/material/styles";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import theme from "./theme";
import MainRouter from "./MainRouter";
import { CacheProvider } from "@emotion/react";
import CssBaseline from "@mui/material/CssBaseline";
import { createEmotionCache } from "../../server/helpers/serverSideRendering";

const cache = createEmotionCache();

const App = () => (
  <BrowserRouter>
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <MainRouter />
      </ThemeProvider>
    </CacheProvider>
  </BrowserRouter>
);

export default App;
