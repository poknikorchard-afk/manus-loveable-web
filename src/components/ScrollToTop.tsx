import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Global in-memory flag that resets on page reload
let hasVisitedPNO = false;

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Reset scroll position
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    // 2. Track navigation to reduce motion fatigue
    if (hasVisitedPNO) {
      document.documentElement.classList.add("pno-visited");
    } else {
      document.documentElement.classList.remove("pno-visited");
      hasVisitedPNO = true;
    }
  }, [pathname]);

  return null;
};

export default ScrollToTop;
