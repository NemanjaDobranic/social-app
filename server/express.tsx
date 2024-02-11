import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import helmet from "helmet";
import cors from "cors";
import { join } from "path";
import { Request, Response } from "express";
//Routes imports
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
//Error handlers
import { globalErrorHandler } from "./helpers/globalErrorHandler";
//SSR
import React from "react";
import {
  createEmotionCache,
  renderFullPage,
} from "./helpers/serverSideRendering";
import createEmotionServer from "@emotion/server/create-instance";
import ReactDOMServer from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../client/src/theme";
import { CssBaseline } from "@mui/material";
import MainRouter from "../client/src/MainRouter";
import devBundle from "./devBundle";

const app = express();
//comment out before building for production
devBundle.compile(app);
const CURRENT_WORKING_DIR = process.cwd();

//Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
// app.use(helmet());
app.use(cors());

function handleRender(req: Request, res: Response) {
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
}

app.use("/", [userRoutes, authRoutes]);
app.use("/dist", express.static(join(CURRENT_WORKING_DIR, "dist")));
app.use(handleRender);
app.use(globalErrorHandler);

export default app;
