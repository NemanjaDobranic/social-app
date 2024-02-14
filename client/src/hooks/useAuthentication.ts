import { useState } from "react";
import { Jwt } from "../types/auth";

const useAuthentication = (): [
  Jwt | undefined,
  (jwt: Jwt) => void,
  () => void
] => {
  const [jwt, setJwt] = useState<Jwt | undefined>(() => {
    if (typeof window !== "undefined") {
      return JSON.parse(sessionStorage.getItem("jwt") || "null") as
        | Jwt
        | undefined;
    }
    return undefined;
  });

  const updateJwt = (newJwt: Jwt | undefined) => {
    if (typeof window !== "undefined") {
      if (newJwt) {
        sessionStorage.setItem("jwt", JSON.stringify(newJwt));
      } else {
        sessionStorage.removeItem("jwt");
      }
      setJwt(newJwt);
      window.dispatchEvent(new CustomEvent("jwtChange", { detail: newJwt }));
    }
  };

  const authenticate = (newJwt: Jwt) => {
    updateJwt(newJwt);
  };

  const clearJwt = () => {
    updateJwt(undefined);
  };

  return [jwt, authenticate, clearJwt];
};

export default useAuthentication;
