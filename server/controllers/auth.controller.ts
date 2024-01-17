import { Request, Response } from "express";
import UserModel from "../models/user.model";
import { StatusCodes } from "http-status-codes";
import { sign } from "jsonwebtoken";
import "dotenv/config";

interface SignInRequest extends Request {
  body: {
    email: String;
    password: String;
  };
}

export const signIn = async (req: SignInRequest, res: Response) => {
  try {
    const user = await UserModel.findOne({ email: req.body.email });
    if (!user) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        error: "User not found",
      });
    }

    if (!user.authenticate(req.body.password)) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        error: "Email and password don't match",
      });
    }

    const token = sign({ _id: user.id }, process.env.JWT_SECRET as string);
    res.cookie("token", token, { expires: new Date(Date.now() + 9999) });

    return res.json({
      token,
      user: {
        _id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (_) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      error: "Could not sign in",
    });
  }
};

export const signOut = (_: Request, res: Response) => {
  res.clearCookie("token");
  return res.status(StatusCodes.OK).json({
    message: "signed out",
  });
};


