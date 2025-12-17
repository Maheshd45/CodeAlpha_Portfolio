import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";

function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "bg-dark text-white min-vh-100" : "bg-light text-dark min-vh-100"}>
      <Navbar toggleTheme={() => setDark(!dark)} />

      <div className="pt-5">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
