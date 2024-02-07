import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import helmet from "helmet";
import cors from "cors";
import { join } from "path";
//Routes imports
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";
//Error handlers
import { globalErrorHandler } from "./helpers/globalErrorHandler";

const app = express();
const CURRENT_WORKING_DIR = process.cwd();

//Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());

//mount routes
app.use("/", [userRoutes, authRoutes]);

app.use("/dist", express.static(join(CURRENT_WORKING_DIR, "dist")));

app.use(globalErrorHandler);
export default app;
