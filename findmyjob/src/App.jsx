import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Emploi from "./component/emploi/Emploi.jsx";
import Detail from "./component/detail/Detail.jsx";
import FormAnnonce from "./component/formAnnonce/FormAnnonce.jsx";
import Home from "./component/home/Home.jsx";
import Admin from "./component/Admin/Admin.jsx";
import Accountchanger from "./component/detail/apply/Accountchanger.jsx";
import ProtectedRoute from "./component/secure/ProtectedRoute.jsx";

function App() {
  const location = useLocation();
  useEffect(() => {
    if (location.pathname.startsWith("/detail")) {
      document.getElementById("root_header").style.display = "none";
    }
  });

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/emploi" element={<Emploi />} />
        <Route path="/form" element={<FormAnnonce />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin={true}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="/test" element={<Accountchanger />} />
      </Routes>
    </>
  );
}

export default App;
