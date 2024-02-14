import { StatusCodes } from "http-status-codes";
import { CustomError } from "../../types/custom-error";
import { ProfileSignUp, User, UserParams } from "../../types/user";

const url = "/api/users";

export const create = async (user: ProfileSignUp) => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  const data = await response.json();
  if (response.status === StatusCodes.OK) {
    return data;
  }

  throw new Error((data as CustomError).error);
};

export const list = async (signal: AbortSignal) => {
  try {
    const response = await fetch(url, {
      method: "GET",
      signal: signal,
    });

    return (await response.json()) as User[];
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const read = async (
  params: UserParams,
  token: string,
  signal: AbortSignal
) => {
  const response = await fetch(`${url}/${params.userId}`, {
    method: "GET",
    signal: signal,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
  });
  const data = await response.json();

  if (response.status === StatusCodes.OK) {
    return data as User;
  }

  throw new Error((data as CustomError).error);
};

export const update = async (
  params: UserParams,
  token: string,
  user: ProfileSignUp
) => {
  const response = await fetch(`${url}/${params.userId}`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(user),
  });

  const data = await response.json();
  if (response.status === StatusCodes.OK) {
    return data as User;
  }

  throw new Error((data as CustomError).error);
};

export const remove = async (params: UserParams, token: string) => {
  const response = await fetch(`${url}/${params.userId}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
  });

  if (response.status === StatusCodes.NO_CONTENT) {
    return true;
  }

  throw new Error(({ error: "Could not delete user" } as CustomError).error);
};
