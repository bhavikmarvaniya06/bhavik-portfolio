
import "./App.css";

import {
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

import { PortfolioProvider } from "./context/PortfolioContext";
import MotionEngine from "./components/MotionEngine";

function Portfolio() {
  return (
    <PortfolioProvider>
      <>
    <MotionEngine />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
      </>
    </PortfolioProvider>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="*" element={<Portfolio />} />
    </Routes>
  );
}

export default App;
