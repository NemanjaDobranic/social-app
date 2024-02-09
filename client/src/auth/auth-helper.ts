import { Jwt } from "../types/auth";

export const authenticate = (jwt: Jwt, cb: () => void) => {
  if (typeof window !== "undefined") {
    sessionStorage.setItem("jwt", JSON.stringify(jwt));
    cb();
  }
};

export const isAuthenticated: () => Jwt | undefined = () => {
  if (typeof window === "undefined") {
    return undefined;
  }

  if (sessionStorage.getItem("jwt")) {
    return JSON.parse(sessionStorage.getItem("jwt") as string) as Jwt;
  } else return undefined;
};

export const clearJwt = (cb: () => void) => {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("jwt");
    cb();
  }
};
