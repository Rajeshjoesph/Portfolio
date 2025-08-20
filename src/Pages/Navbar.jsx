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

const Navbar = () => {
  const [scrollY, setScrollY] = useState(0);
  const handleScroll = () => {
    setScrollY(window.scrollY);
  };
  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      {/* Top Nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-black/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6 md:px-10 lg:px-16 xl:px-24">
          <a href="#home" className="font-extrabold tracking-tight text-lg">
            Rajesh <span className="text-black/60">Kannan</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-70 transition-opacity">
              About
            </a>
            <a href="#skills" className="hover:opacity-70 transition-opacity">
              Skills
            </a>
            <a
              href="#experience"
              className="hover:opacity-70 transition-opacity"
            >
              Experience
            </a>
            <a href="#projects" className="hover:opacity-70 transition-opacity">
              Projects
            </a>
            <a href="#contact" className="hover:opacity-70 transition-opacity">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="md:hidden inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 text-sm bg-white/70"
          >
            Contact
          </a>
        </div>
      </header>
    </>
  );
};

export default Navbar;