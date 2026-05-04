import { useEffect, useState } from "react";
import { Routes, Route, useNavigationType, useLocation } from "react-router-dom";
import Desktop1 from "./pages/desktop1";
import MobilePhone from "./components/mobile-phone";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 766);

  useEffect(() => {
    function check() {
      setIsMobile(window.innerWidth <= 766);
    }
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}

function App() {
  const action = useNavigationType();
  const location = useLocation();
  const pathname = location.pathname;
  const isMobile = useIsMobile();

  useEffect(() => {
    if (action !== "POP") window.scrollTo(0, 0);
  }, [action, pathname]);

  return (
    <Routes>
      <Route path="/" element={isMobile ? <MobilePhone /> : <Desktop1 />} />
    </Routes>
  );
}

export default App;
