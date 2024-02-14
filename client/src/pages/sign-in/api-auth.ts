import { Credential } from "../../types/auth";
import { StatusCodes } from "http-status-codes/build/cjs/status-codes";
import { CustomError } from "../../types/custom-error";

const url = "/auth";

export const signIn = async (user: Credential) => {
  const response = await fetch(`${url}/sign-in`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(user),
  });

  const data = await response.json();

  if (response.status === StatusCodes.OK) {
    return data;
  }

  throw Error((data as CustomError).error);
};

export const signOut = async () => {
  try {
    const response = await fetch(`${url}/sign-out`, {
      method: "GET",
    });

    return await response.json();
  } catch (error) {
    console.log(error);
  }
};
