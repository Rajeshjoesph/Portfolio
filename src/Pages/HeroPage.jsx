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

// ---------- Parallax Background Blobs ----------
const ParallaxBlobs = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  console.log(scrollY);
  
  return (
    <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
      {/* Purple blob - top left */}
      <div
        className="absolute top-24 left-24 w-80 h-80 rounded-full blur-3xl opacity-40 will-change-transform"
        style={{ 
          background: 'radial-gradient(circle, #a78bfa 0%, #c084fc 50%, transparent 70%)',
          transform: `translateY(${scrollY * 0.3}px)` 
        }}
      />
      
      {/* Blue blob - top right */}
      <div
        className="absolute top-10 right-20 w-96 h-96 rounded-full blur-3xl opacity-40 will-change-transform"
        style={{ 
          background: 'radial-gradient(circle, #60a5fa 0%, #3b82f6 50%, transparent 70%)',
          transform: `translateY(${scrollY * 0.2}px)` 
        }}
      />
      
      {/* Green blob - bottom center */}
      <div
        className="absolute bottom-32 left-1/2 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-30 will-change-transform"
        style={{ 
          background: 'radial-gradient(circle, #34d399 0%, #10b981 50%, transparent 70%)',
          transform: `translateX(-50%) translateY(${scrollY * 0.15}px)` 
        }}
      />
      
      {/* Additional floating blob */}
      <div
        className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-25 will-change-transform"
        style={{ 
          background: 'radial-gradient(circle, #f472b6 0%, #ec4899 50%, transparent 70%)',
          transform: `translateY(${scrollY * 0.25}px)` 
        }}
      />
    </div>
  );
};


const HeroPage = () => {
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
      {/* Hero with Parallax */}
      <section id="home" className="relative overflow-hidden">
        <ParallaxBlobs />
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center py-20 px-6 md:px-10 lg:px-16 xl:px-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 border rounded-full px-3 py-1 bg-white/70 backdrop-blur shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs">Open to opportunities</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Full Stack Developer
              <span className="block text-black/60 text-2xl md:text-3xl mt-2">
                Node.js • Express • React • MongoDB • MySQL
              </span>
            </h1>
            <p className="text-base md:text-lg text-black/70 max-w-xl">
              Enthusiastic and highly motivated Computer Engineering graduate
              passionate about building efficient, scalable software. Strong in
              HTML, CSS, JavaScript, Bootstrap, React, Node, Express, MongoDB &
              MySQL. Based in Vyasarapadi, Chennai.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 shadow-sm bg-black text-white hover:bg-black/90 transition-colors"
              >
                <ExternalLink size={16} /> View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 bg-white/80 hover:bg-white transition-colors"
              >
                <Mail size={16} /> Contact Me
              </a>
              <a
                href="mailto:rajeshkannan1999.rk@gmail.com?subject=Resume%20Request%20-%20Rajesh%20Kannan"
                className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 bg-white/80 hover:bg-white transition-colors"
              >
                <Download size={16} /> Request Resume
              </a>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href="https://github.com/Rajeshjoesph"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 bg-white/70 hover:bg-white/90 transition-colors"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/rajesh-kannan-fullstack-developer"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 bg-white/70 hover:bg-white/90 transition-colors"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl border bg-white/60 backdrop-blur p-2 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="h-full w-full rounded-2xl bg-gradient-to-br from-indigo-200 via-sky-200 to-emerald-200 grid place-items-center">
                <div className="text-center p-6">
                  <div className="text-sm uppercase tracking-widest mb-2">
                    Rajesh Kannan K
                  </div>
                  <div className="text-6xl font-black">RK</div>
                  <div className="mt-4 text-sm text-black/70">
                    Creating reliable backends & delightful UIs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroPage;