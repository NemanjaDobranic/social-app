import UserModel, { User, UserDocument } from "../models/user.model";
import { Request, Response, NextFunction } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import errorHandler from "../helpers/dbErrorHandler";
import { Types, FlattenMaps } from "mongoose";

interface CreateUserRequest extends Request {
  body: User;
}
interface UpdateUserRequest extends Request {
  body: Partial<UserDocument>;
}
type Locals = {
  profile: FlattenMaps<UserDocument> & {
    _id: Types.ObjectId;
  };
};
export type ResponseWithProfileLocal = Response<any, Locals>;
type ResponseWithOptionalProfileLocal = Response<any, Partial<Locals>>;

export const create = async (req: CreateUserRequest, res: Response) => {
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
  _: Request,
  res: ResponseWithOptionalProfileLocal,
  next: NextFunction,
  id: String
) => {
  try {
    const user = await UserModel.findById(id).lean();
    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).send("User not found");
    }
    res.locals.profile = user;
    next();
  } catch (error) {
    return res.status(StatusCodes.BAD_REQUEST).send("Could not retrieve user");
  }
};

export const read = (_: Request, res: ResponseWithProfileLocal) => {
  try {
    res.json(getPojoUser(res.locals.profile));
  } catch (error) {
    return res.status(StatusCodes.BAD_REQUEST).send({
      error: error.message,
    });
  }
};

export const update = async (
  req: UpdateUserRequest,
  res: ResponseWithProfileLocal
) => {
  try {
    const user = {
      ...res.locals.profile,
      ...req.body,
      updated: new Date(Date.now()),
    };
    const updated = await UserModel.findOneAndUpdate({ _id: user._id }, user, {
      new: true,
    }).lean();
    res.json(getPojoUser(updated));
  } catch (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      error:
        error instanceof TypeError
          ? error.message
          : errorHandler.getErrorMessage(error),
    });
  }
};

export const remove = async (_: Request, res: ResponseWithProfileLocal) => {
  try {
    await UserModel.findByIdAndDelete(res.locals.profile._id);
    res.status(StatusCodes.NO_CONTENT).send(ReasonPhrases.NO_CONTENT);
  } catch (error) {
    return res
      .status(StatusCodes.BAD_REQUEST)
      .json({ error: errorHandler.getErrorMessage(error) });
  }
};

const getPojoUser = (
  user:
    | (FlattenMaps<UserDocument> & {
        _id: Types.ObjectId;
      })
    | null
) => {
  if (user) {
    const { salt, hashed_password, __v, ...response } = user;
    return response;
  }
  throw new TypeError("User cannot be null");
};
