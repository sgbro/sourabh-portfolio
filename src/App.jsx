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
import InteractiveBackground from "./components/InteractiveBackground";

function App() {
  return (
    <Box sx={{ minHeight: "100vh", position: 'relative' }}>
      {/* Dynamic Canvas Background */}
      <InteractiveBackground />
      
      {/* Foreground Content */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </Box>
    </Box>
  );
}

export default App;
