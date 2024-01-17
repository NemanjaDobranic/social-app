import { Request, Response, NextFunction } from "express";
import { UnauthorizedError } from "express-jwt";
import { StatusCodes } from "http-status-codes";

export const globalErrorHandler = (
  error: UnauthorizedError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res
    .status(
      error instanceof UnauthorizedError
        ? StatusCodes.UNAUTHORIZED
        : StatusCodes.BAD_REQUEST
    )
    .json({
      error: error.message,
    });
};
