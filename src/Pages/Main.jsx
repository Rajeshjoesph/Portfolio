import React, { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Download,
} from "lucide-react";
import Navbar from "./Navbar";
import HeroPage from "./HeroPage";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience"
import Projects from "./Projects";
import Contact from "./Contact"
import Footer from "./Footer"
import { Progress,Section,Badge } from "./Portfolio";

const Portfolio = () => {
;

  const Progress = ({ value, label }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-gray-600">{value}%</span>
      </div>
      <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-black/80 transition-all duration-1000 ease-out"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );

  // ---------- Parallax Background Blobs ----------
  const ParallaxBlobs = () => {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
      const handleScroll = () => setScrollY(window.scrollY);
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    console.log(scrollY);


    return (
      <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
        {/* Purple blob - top left */}
        <div
          className="absolute top-24 left-24 w-80 h-80 rounded-full blur-3xl opacity-40 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, #a78bfa 0%, #c084fc 50%, transparent 70%)",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />

        {/* Blue blob - top right */}
        <div
          className="absolute top-10 right-20 w-96 h-96 rounded-full blur-3xl opacity-40 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, #60a5fa 0%, #3b82f6 50%, transparent 70%)",
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        />

        {/* Green blob - bottom center */}
        <div
          className="absolute bottom-32 left-1/2 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-30 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, #34d399 0%, #10b981 50%, transparent 70%)",
            transform: `translateX(-50%) translateY(${scrollY * 0.15}px)`,
          }}
        />

        {/* Additional floating blob */}
        <div
          className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-25 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, #f472b6 0%, #ec4899 50%, transparent 70%)",
            transform: `translateY(${scrollY * 0.25}px)`,
          }}
        />
      </div>
    );
  }
    return (
      <div className="min-h-screen text-black bg-gradient-to-b from-white to-slate-50">
        <Navbar />
        <HeroPage />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact/>
        <Footer/>
      </div>
    );
  
};

export default Portfolio;