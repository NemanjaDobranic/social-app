import { Credential } from "../types/auth";

const url = "/auth";

export const signIn = async (user: Credential) => {
  try {
    const response = await fetch(`${url}/sign-in`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(user),
    });

    return await response.json();
  } catch (error) {
    console.log(error);
  }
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
