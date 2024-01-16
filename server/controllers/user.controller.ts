import UserModel, { User, UserDocument } from "../models/user.model";
import { Request, Response, NextFunction } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import errorHandler from "../helpers/dbErrorHandler";
import { Types, FlattenMaps } from "mongoose";

interface TypedRequest extends Request {
  body: User;
  profile?: FlattenMaps<UserDocument> & {
    _id: Types.ObjectId;
  };
}

export const create = async (req: TypedRequest, res: Response) => {
  const user: User = req.body;
  try {
    await UserModel.create(user);
    return res.json("Successfully signed up!");
  } catch (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      error: errorHandler.getErrorMessage(error),
    });
  }
};

export const list = async (_: Request, res: Response) => {
  try {
    const users = await UserModel.find().select("name email updated created");
    res.json(users);
  } catch (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      error: errorHandler.getErrorMessage(error),
    });
  }
};

export const userByID = async (
  req: TypedRequest,
  res: Response,
  next: NextFunction,
  id: String
) => {
  try {
    const user = await UserModel.findById(id).lean();
    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).send(ReasonPhrases.NOT_FOUND);
    }
    req.profile = user;
    next();
  } catch (error) {
    return res.status(StatusCodes.BAD_REQUEST).send(ReasonPhrases.BAD_REQUEST);
  }
};

export const read = (req: TypedRequest, res: Response) => {
  if (req.profile) {
    const { salt, hashed_password, __v, ...user } = req.profile;
    return res.json(user);
  } else {
    return res.status(StatusCodes.BAD_REQUEST).json({
      error: "No user found",
    });
  }
};

export const update = async (req: TypedRequest, res: Response) => {
  try {
    const user = {
      ...req.profile,
      ...req.body,
      updated: new Date(Date.now()),
    };
    const response = await UserModel.findByIdAndUpdate(user._id, user).lean();
    res.json(response);
  } catch (error) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ error: errorHandler.getErrorMessage(error) });
  }
};

export const remove = async (req: TypedRequest, res: Response) => {
  try {
    await UserModel.findByIdAndDelete(
      req.profile?._id,
      req.profile?.toObject()
    );
    res.status(StatusCodes.NO_CONTENT).send(ReasonPhrases.NO_CONTENT);
  } catch (error) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ error: errorHandler.getErrorMessage(error) });
  }
};
