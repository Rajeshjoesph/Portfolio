import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download } from "lucide-react";
import Portfolio from "./Pages/Main.jsx";

// // ---------- Utility Components ----------
// const Section = ({ id, title, subtitle, children }) => (
//   <section id={id} className="relative w-full py-20 px-6 md:px-10 lg:px-20">
//     <div className="max-w-6xl mx-auto">
//       <div className="text-center mb-16">
//         <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">{title}</h2>
//         <p className="text-lg text-gray-300">{subtitle}</p>
//       </div>
//       {children}
//     </div>
//   </section>
// );

// const Card = ({ children }) => (
//   <motion.div
//     whileHover={{ scale: 1.05 }}
//     className="bg-gray-900 rounded-2xl shadow-lg p-6 border border-gray-800 hover:border-gray-600 transition-colors duration-300"
//   >
//     {children}
//   </motion.div>
// );

// // ---------- Hero Section ----------
// const Hero = () => {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
// // import logo from './logo.svg';
//   return (
//     <section ref={ref} className="relative h-screen flex items-center justify-center text-center bg-gradient-to-b from-gray-950 via-gray-900 to-black overflow-hidden">
//       <motion.div style={{ y }} className="absolute inset-0 bg-white-500 bg-cover bg-center opacity-20" />
//       <div className="relative z-10">
//         <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">Rajesh Kannan</h1>
//         <p className="text-xl md:text-2xl text-gray-300 mb-8">Backend Developer | MERN Stack Enthusiast</p>
//         <div className="flex justify-center gap-6">
//           <a href="#projects" className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition">View Projects</a>
//           <a href="/resume.pdf" download className="px-6 py-3 bg-gray-800 text-white rounded-full font-medium hover:bg-gray-700 transition flex items-center gap-2">
//             <Download size={20} /> Resume
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// // ---------- About Section ----------
// const About = () => (
//   <Section id="about" title="About Me" subtitle="Get to know me better">
//     <div className="grid md:grid-cols-2 gap-12 items-center">
//       <img src="/profile.jpg" alt="Profile" className="rounded-2xl shadow-lg w-full object-cover" />
//       <div>
//         <p className="text-lg text-gray-300 leading-relaxed mb-6">
//           Hi, I’m Rajesh, a passionate Backend Developer with 6 months of experience. Skilled in Node.js, Express, MongoDB, and React.js. I love building scalable web apps and solving real-world problems.
//         </p>
//         <a href="/resume.pdf" download className="inline-flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
//           <Download size={20} className="mr-2" /> Download Resume
//         </a>
//       </div>
//     </div>
//   </Section>
// );

// // ---------- Projects Section ----------
// const Projects = () => (
//   <Section id="projects" title="Projects" subtitle="Some of my work">
//     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//       {[1, 2, 3].map((project) => (
//         <Card key={project}>
//           <img src={`/project-${project}.jpg`} alt={`Project ${project}`} className="rounded-lg mb-4 w-full h-48 object-cover" />
//           <h3 className="text-2xl font-semibold text-white mb-2">Project {project}</h3>
//           <p className="text-gray-400 mb-4">Description of project {project}. Built with React, Node.js, and MongoDB.</p>
//           <a href="#" className="inline-flex items-center text-blue-500 hover:text-blue-400">
//             <ExternalLink size={18} className="mr-2" /> View Project
//           </a>
//         </Card>
//       ))}
//     </div>
//   </Section>
// );

// // ---------- Contact Section ----------
// const Contact = () => (
//   <Section id="contact" title="Contact" subtitle="Let’s connect">
//     <div className="grid md:grid-cols-2 gap-12">
//       <div>
//         <h3 className="text-xl font-semibold text-white mb-6">Get in touch</h3>
//         <ul className="space-y-4 text-gray-300">
//           <li className="flex items-center gap-3"><Mail className="text-blue-500" /> rajesh@example.com</li>
//           <li className="flex items-center gap-3"><Phone className="text-blue-500" /> +91 9876543210</li>
//           <li className="flex items-center gap-3"><MapPin className="text-blue-500" /> Chennai, India</li>
//         </ul>
//       </div>
//       <form className="space-y-6">
//         <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500" />
//         <input type="email" placeholder="Your Email" className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500" />
//         <textarea rows="5" placeholder="Your Message" className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500" />
//         <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">Send Message</button>
//       </form>
//     </div>
//   </Section>
// );

// // ---------- Footer ----------
// const Footer = () => (
//   <footer className="bg-black py-6 border-t border-gray-800 text-center text-gray-400">
//     <div className="flex justify-center gap-6 mb-4">
//       <a href="https://github.com/rajesh" target="_blank" rel="noopener noreferrer" className="hover:text-white"><Github /></a>
//       <a href="https://linkedin.com/in/rajesh" target="_blank" rel="noopener noreferrer" className="hover:text-white"><Linkedin /></a>
//     </div>
//     <p>© {new Date().getFullYear()} Rajesh Kannan. All rights reserved.</p>
//   </footer>
// );

// // ---------- App Component ----------
const App = () => (
  <div className="bg-gray-950 text-gray-200">
    {/* <Hero />
    <About />
    <Projects />
    <Contact />
    <Footer /> */}
    <Portfolio />
  </div>
);

export default App;
