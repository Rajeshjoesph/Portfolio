import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download } from "lucide-react";
import Navbar from "./Pages/Navbar.jsx";
import HeroPage from "./Pages/HeroPage.jsx";
import Portfolio from "./Pages/Main.jsx";

const App = () => (
  <div className="bg-gray-950 text-gray-200">
    {/* <Hero />
    <About />
    <Projects />
    <Contact />
    <Footer /> */}
    <Portfolio />
    {/* <Navbar />
    <HeroPage /> */}
  </div>
);

export default App;
