import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const RouteScrollReset = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // jump to top instantly on route change
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default RouteScrollReset;
