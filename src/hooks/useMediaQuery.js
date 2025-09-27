import { useState, useEffect } from "react";

export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const media = window.matchMedia("(max-width: 991px)");
      const listener = () => setIsMobile(media.matches);

      // Initial check
      setIsMobile(media.matches);

      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    }
  }, []);

  return isMobile;
};
