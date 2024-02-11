//Middlewares
import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import helmet from "helmet";
import cors from "cors";
import { join } from "path";
//Error handlers
import { globalErrorHandler } from "./helpers/globalErrorHandler";
//SSR
import devBundle from "./devBundle";
import { handleRender } from "./helpers/serverSideRendering";
//Routes imports
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
//Images
import "../client/src/types/image";
import FavIcon from "../client/public/assets/icons/favicon.ico";

const CURRENT_WORKING_DIR = process.cwd();
const app = express();

//comment out before building for production
devBundle.compile(app);
//favicon
app.use("/favicon.ico", (_, res) =>
  res.sendFile(FavIcon, {
    root: "./",
  })
);

//Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());

app.use("/", [userRoutes, authRoutes]);
app.use(handleRender);
app.use("/dist", express.static(join(CURRENT_WORKING_DIR, "dist")));

app.use(globalErrorHandler);

export default app;
