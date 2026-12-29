import { Routes, Route } from "react-router-dom";
import { Outlet, useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";

import MenuRRSS from "./MenuRRSS";
import Bento from "./components/Bento";
import MenuSkills from "./components/MenuSkills";

import Hero from "./pages/Hero";
import Ux from "./pages/Ux";
import Illustrations from "./pages/Illustrations";
import Contact from "./pages/Contact";
import Front from "./pages/Front";
import Nutribite from "./pages/projectsUx/Nutribite";
import Moveon from "./pages/projectsUx/Moveon";
import Nekoramen from "./pages/projectsFront/Nekoramen"
import Footer from "./Footer";
import AboutMe from "./pages/AboutMe";

import "./Styles/App.scss";

function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  return (
    <div className="landing m-0 min-vh-100 d-flex flex-column">
      <div className="d-flex flex-column justify-content-between flex-grow-1">
        <MenuRRSS />
        {!isHome && <MenuSkills />}
        <main className="d-flex flex-column flex-grow-1">
            <Routes>
              {/* HOME */}
              {/* <Route path="/" element={<Bento />} /> */}
            </Routes>
            {isHome && <Bento />}
            <Outlet />

          <Container>
            <Routes>
              {/* PÁGINAS INTERNAS */}
              <Route path="/ux-ui" element={<Ux />} />
              <Route path="/front-end" element={<Front />} />
              {/* <Route path="/illustrations" element={<Illustrations />} /> */}
              <Route path="/sobre-mi" element={<AboutMe />} />
              <Route path="/contact" element={<Contact />} />

              {/* PROYECTOS UX/UI */}
              <Route path="/ux-ui/moveon" element={<Moveon />} />
              <Route path="/ux-ui/nutribite" element={<Nutribite />} />
              <Route path="/front-end/nekoramen" element={<Nekoramen />} />
            </Routes>
          </Container>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
