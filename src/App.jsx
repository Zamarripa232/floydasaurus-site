import { BrowserRouter, Routes, Route, NavLink } from "react-router";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects"
import About from "./pages/About"

export default function App() {
  return (
    <BrowserRouter>
      <main className="container">
        <nav className="top-nav">
          <NavLink to="/" end>Resume</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Resume />}/>
          <Route path="/projects" element={<Projects />}/>
          <Route path="/about" element={<About />}/>
        </Routes>
      </main>
    </BrowserRouter>
  );
}