import { Request, Response } from "express";
import createCache from "@emotion/cache";
import React from "react";
import createEmotionServer from "@emotion/server/create-instance";
import ReactDOMServer from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../../client/src/theme";
import { CssBaseline } from "@mui/material";
import MainRouter from "../../client/src/MainRouter";

export const handleRender = (req: Request, res: Response) => {
  const cache = createEmotionCache();
  const { extractCriticalToChunks, constructStyleTagsFromChunks } =
    createEmotionServer(cache);

  const html = ReactDOMServer.renderToString(
    <StaticRouter location={req.url}>
      <CacheProvider value={cache}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <MainRouter />
        </ThemeProvider>
      </CacheProvider>
    </StaticRouter>
  );

  // Grab the CSS from emotion
  const emotionChunks = extractCriticalToChunks(html);
  const emotionCss = constructStyleTagsFromChunks(emotionChunks);

  res.send(renderFullPage(html, emotionCss));
};

export const createEmotionCache = () => {
  return createCache({
    key: "css",
  });
};

export const renderFullPage = (html: string, css: string) => `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MERN Skeleton</title>
    ${css}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
    />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/icon?family=Material+Icons"
    />
  </head>
  <body>
    <div id="root">${html}</div>
    <script src="/dist/bundle.js"></script>
  </body>
</html>`;
