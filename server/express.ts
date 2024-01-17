import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import helmet from "helmet";
import cors from "cors";
//Routes imports
import userRoutes from "./routes/user.routes";
import authRoutes from "./routes/auth.routes";

const app = express();

//Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());

//Routes
app.use("/", [userRoutes, authRoutes]);

export default app;
