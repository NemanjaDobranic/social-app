export const authenticate = (jwt: string, cb: () => void) => {
  if (typeof window !== "undefined") {
    sessionStorage.setItem("jwt", JSON.stringify(jwt));
    cb();
  }
};

export const isAuthenticated: () => string | false = () => {
  if (typeof window === "undefined") {
    return false;
  }

  if (sessionStorage.getItem("jwt")) {
    return JSON.parse(sessionStorage.getItem("jwt") as string);
  } else return false;
};

export const clearJwt = (cb: () => void) => {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem("jwt");
    cb();
  }
};
