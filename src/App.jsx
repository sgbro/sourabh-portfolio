import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Box } from "@mui/material";
import MatrixRain from "./components/MatrixRain";

function App() {
  return (
    <Box sx={{ minHeight: "100vh", position: 'relative' }}>
      {/* Binary matrix rain behind everything */}
      <MatrixRain />
      
      {/* Foreground Content */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </Box>
    </Box>
  );
}

export default App;
