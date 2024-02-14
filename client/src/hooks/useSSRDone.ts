import { useEffect, useState } from "react";

const useSSRDone = (): boolean => {
  const [isSSRDone, setIsSSRDone] = useState(false);

  useEffect(() => {
    setIsSSRDone(true);
  }, []);

  return isSSRDone;
};

export default useSSRDone;
