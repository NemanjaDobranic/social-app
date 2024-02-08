import { ProfileSignup, User, UserParams } from "../types/user";

const url = "/api/users";

export const create = async (user: ProfileSignup) => {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    return await response.json();
  } catch (error) {
    console.log(error);
  }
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
  try {
    const response = await fetch(`${url}/${params.userId}`, {
      method: "GET",
      signal: signal,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    });

    return await response.json();
  } catch (error) {
    console.log(error);
  }
};

export const update = async (
  params: UserParams,
  token: string,
  user: ProfileSignup
) => {
  try {
    const response = await fetch(`${url}/${params.userId}`, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify(user),
    });

    return await response.json();
  } catch (error) {
    console.log(error);
  }
};

export const remove = async (params: UserParams, token: string) => {
  try {
    const response = await fetch(`${url}/${params.userId}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    });

    return await response.json();
  } catch (error) {
    console.log(error);
  }
};
