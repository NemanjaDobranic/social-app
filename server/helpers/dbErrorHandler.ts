import { Error, mongo } from "mongoose";

export type DatabaseRelatedError = mongo.MongoServerError | Error;

const getErrorMessage = (error: DatabaseRelatedError) => {
  let message = "";

  if (error instanceof mongo.MongoServerError) {
    switch (error.code) {
      case 11000:
        message = getUniqueErrorMessage(error);
        break;
      default:
        message = "Something went wrong";
        break;
    }
  } else if (error instanceof Error.ValidationError) {
    message = Object.values(error.errors)
      .map((err) => err.message)
      .join(". ");
    message += ".";
  }

  return message;
};

const getUniqueErrorMessage = (error: mongo.MongoServerError): string => {
  let output = "";
  try {
    output = Object.values(error.keyValue)[0] + " already exists";
  } catch (_) {
    output = "Unique field already exists";
  }
  return output;
};

export default { getErrorMessage };
