import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download } from "lucide-react";

// ---------- Utility Components ----------
const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="relative w-full py-20 px-6 md:px-10 lg:px-16 xl:px-24">
    <div className="max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-base md:text-lg text-gray-600">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs md:text-sm font-medium bg-white/60 backdrop-blur border-black/10 shadow-sm">
    {children}
  </span>
);

const Progress = ({ value, label }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-sm">
      <span className="font-medium">{label}</span>
      <span className="text-gray-600">{value}%</span>
    </div>
    <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
      <div className="h-full rounded-full bg-black/80 transition-all duration-1000 ease-out" style={{ width: `${value}%` }} />
    </div>
  </div>
);

// ---------- Parallax Background Blobs ----------
const ParallaxBlobs = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl opacity-60 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.3}px)` }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
          <path fill="#a78bfa" d="M47.8,-58.8C62.1,-48.7,74.4,-34.1,77.8,-18.3C81.2,-2.6,75.8,14.4,66,26.8C56.2,39.3,42.1,47.3,28.8,58.5C15.6,69.8,3.1,84.4,-12.2,88.8C-27.5,93.2,-45.7,87.5,-60.6,76.2C-75.5,64.9,-87.1,48,-90.9,29.4C-94.8,10.9,-90.8,-9.2,-82.8,-26.4C-74.8,-43.6,-62.7,-57.8,-48.1,-68.3C-33.4,-78.8,-16.7,-85.6,-0.4,-85C15.9,-84.3,31.7,-76.8,47.8,-58.8Z" transform="translate(100 100)" />
        </svg>
      </div>
      <div
        className="absolute top-10 right-0 h-96 w-96 rounded-full blur-3xl opacity-60 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * -0.18}px)` }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
          <path fill="#60a5fa" d="M50.7,-66.2C64.7,-58.8,74.6,-43.5,79,-27.4C83.3,-11.3,82.1,5.7,76.6,20.6C71.1,35.4,61.2,48,48.8,58.2C36.5,68.4,21.8,76.1,6.1,80.5C-9.6,84.9,-25.2,85.9,-40.4,81.3C-55.6,76.7,-70.3,66.4,-77.1,52.6C-83.8,38.8,-82.6,21.5,-79.1,5.9C-75.6,-9.7,-69.8,-24.7,-60.6,-36.9C-51.4,-49.1,-38.9,-58.5,-25.4,-66.1C-12,-73.7,2.5,-79.3,17.3,-78.6C32.1,-78,46.2,-71.1,50.7,-66.2Z" transform="translate(100 100)" />
        </svg>
      </div>
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-50 transition-transform duration-75 ease-out"
        style={{ transform: `translateX(-50%) translateY(${scrollY * -0.45}px)` }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
          <path fill="#34d399" d="M43.6,-60.6C56.6,-53.2,67.4,-42.3,73.6,-29.2C79.9,-16.1,81.6,-0.9,75.7,10.7C69.8,22.2,56.4,30.1,45.4,41.3C34.5,52.6,25.9,67.2,13.5,73.3C1.2,79.4,-14.8,77,-29.1,70.8C-43.4,64.6,-56.1,54.7,-63.6,41.3C-71.2,27.9,-73.6,11,-71.6,-5.2C-69.6,-21.4,-63.2,-36.8,-52.7,-46.7C-42.2,-56.6,-27.5,-61,-13.6,-64.7C0.2,-68.4,14.3,-71.5,26.7,-68.7C39.1,-65.9,49.8,-57.9,43.6,-60.6Z" transform="translate(100 100)" />
        </svg>
      </div>
    </div>
  );
};

// ---------- Main Page ----------
export default function Portfolio() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    // Create mailto link with form data
    const mailtoLink = `mailto:rajeshkannan1999.rk@gmail.com?subject=${encodeURIComponent(formData.subject || 'Contact from Portfolio')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="min-h-screen text-black bg-gradient-to-b from-white to-slate-50">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-black/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6 md:px-10 lg:px-16 xl:px-24">
          <a href="#home" className="font-extrabold tracking-tight text-lg">Rajesh <span className="text-black/60">Kannan</span></a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
            <a href="#skills" className="hover:opacity-70 transition-opacity">Skills</a>
            <a href="#experience" className="hover:opacity-70 transition-opacity">Experience</a>
            <a href="#projects" className="hover:opacity-70 transition-opacity">Projects</a>
            <a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a>
          </nav>
          <a href="#contact" className="md:hidden inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 text-sm bg-white/70">Contact</a>
        </div>
      </header>

      {/* Hero with Parallax */}
      <section id="home" className="relative overflow-hidden">
        <ParallaxBlobs />
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center py-24 px-6 md:px-10 lg:px-16 xl:px-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 border rounded-full px-3 py-1 bg-white/70 backdrop-blur shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs">Open to opportunities</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Full Stack Developer
              <span className="block text-black/60 text-2xl md:text-3xl mt-2">Node.js • Express • React • MongoDB • MySQL</span>
            </h1>
            <p className="text-base md:text-lg text-black/70 max-w-xl">
              Enthusiastic and highly motivated Computer Engineering graduate passionate about building efficient, scalable software. Strong in HTML, CSS, JavaScript, Bootstrap, React, Node, Express, MongoDB & MySQL. Based in Vyasarapadi, Chennai.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 shadow-sm bg-black text-white hover:bg-black/90 transition-colors">
                <ExternalLink size={16} /> View Projects
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2 bg-white/80 hover:bg-white transition-colors">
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
              <a href="https://github.com/rajesh-kannan" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 bg-white/70 hover:bg-white/90 transition-colors"><Github size={16}/> GitHub</a>
              <a href="https://linkedin.com/in/rajesh-kannan" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 bg-white/70 hover:bg-white/90 transition-colors"><Linkedin size={16}/> LinkedIn</a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl border bg-white/60 backdrop-blur p-2 shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="h-full w-full rounded-2xl bg-gradient-to-br from-indigo-200 via-sky-200 to-emerald-200 grid place-items-center">
                <div className="text-center p-6">
                  <div className="text-sm uppercase tracking-widest mb-2">Rajesh Kannan K</div>
                  <div className="text-6xl font-black">RK</div>
                  <div className="mt-4 text-sm text-black/70">Creating reliable backends & delightful UIs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About" subtitle="A quick intro">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 text-black/80 leading-relaxed">
            <p>
              I'm a Full Stack Developer focused on building practical, scalable apps. I love turning requirements into reliable APIs and clean UIs, collaborating with teams, and shipping features that solve real problems.
            </p>
            <p>
              Education: B.E. in Computer Science (2017–2021), Sri Venkateswara College of Engineering & Technology. HSC (2016–2017), The Salvation Army Mat. Hr. Sec. School.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge>Problem Solving</Badge>
              <Badge>Collaboration</Badge>
              <Badge>Empathy</Badge>
              <Badge>Adaptability</Badge>
              <Badge>UI/UX Figma</Badge>
            </div>
          </div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-4 hover:shadow-md transition-shadow duration-300">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-600 mb-1">Location</div>
                <div className="flex items-center gap-2"><MapPin size={16}/> Vyasarapadi, Chennai</div>
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1">Phone</div>
                <div className="flex items-center gap-2"><Phone size={16}/> +91 73584 95178</div>
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1">Email</div>
                <a className="flex items-center gap-2 hover:underline" href="mailto:rajeshkannan1999.rk@gmail.com"><Mail size={16}/> rajeshkannan1999.rk@gmail.com</a>
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-1">Links</div>
                <div className="flex gap-2">
                  <a className="inline-flex items-center gap-1 border rounded-lg px-2 py-1 hover:bg-gray-50 transition-colors" href="https://github.com/rajesh-kannan" target="_blank" rel="noreferrer"><Github size={14}/>GitHub</a>
                  <a className="inline-flex items-center gap-1 border rounded-lg px-2 py-1 hover:bg-gray-50 transition-colors" href="https://linkedin.com/in/rajesh-kannan" target="_blank" rel="noreferrer"><Linkedin size={14}/>LinkedIn</a>
                </div>
              </div>
            </div>
            <div className="pt-2 text-sm text-black/70">
              Certifications: Full Stack Development (WhyTap), Desktop Publishing (Adobe InDesign & CorelDRAW), Junior Diploma in Graphic Animation.
            </div>
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Technical Skills" subtitle="Core technologies & tools">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {[
                "HTML5","CSS3","JavaScript (ES6+)","React.js","Node.js","Express.js","MongoDB","MySQL","REST APIs","Git/GitHub","npm","VS Code","Figma"
              ].map((s) => (<Badge key={s}>{s}</Badge>))}
            </div>
          </div>
          <div className="space-y-4">
            <Progress label="Backend (Node/Express)" value={85} />
            <Progress label="Frontend (React/HTML/CSS)" value={80} />
            <Progress label="Databases (MongoDB/MySQL)" value={75} />
            <Progress label="API Design & Integration" value={80} />
          </div>
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" title="Experience" subtitle="Roles & contributions">
        <div className="space-y-6">
          {/* Ecfile */}
          <div className="rounded-3xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="text-xl font-semibold">Backend Developer — Ecfile Solution Pvt Ltd</div>
              <div className="text-sm text-black/60">Dec 2024 – Present</div>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-black/80">
              <li>Core backend contributor for <strong>Ubill Web Application</strong>.</li>
              <li>Built and maintained robust <strong>RESTful APIs</strong> with Node.js & Express.</li>
              <li>Integrated third-party services (e.g., <strong>Master India</strong>) to automate workflows.</li>
              <li>Worked with <strong>MongoDB</strong> & <strong>MySQL</strong> optimizing queries for performance.</li>
              <li>Collaborated closely with frontend, QA, and stakeholders to ship features.</li>
            </ul>
          </div>
          {/* Why Global */}
          <div className="rounded-3xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="text-xl font-semibold">Fullstack Developer Intern — Why Global Services</div>
              <div className="text-sm text-black/60">Apr 2024 – Present</div>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-black/80">
              <li>Developed and maintained <strong>REST APIs</strong> with Node.js & Express.</li>
              <li>Integrated <strong>MySQL</strong> and <strong>MongoDB</strong> for robust data storage.</li>
              <li>Used <strong>Git/GitHub</strong> for version control and collaborative workflows.</li>
              <li>Managed dependencies with <strong>npm</strong> and followed best practices.</li>
            </ul>
          </div>
          {/* Mac's Anchor */}
          <div className="rounded-3xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="text-xl font-semibold">Support Staff — IT — Mac's Anchor Enterprise Pvt. Ltd</div>
              <div className="text-sm text-black/60">Apr 2023 – May 2024</div>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-black/80">
              <li>Diagnosed and resolved POS & inventory software issues to minimize downtime.</li>
              <li>Partnered with IT & store staff for effective, timely solutions.</li>
              <li>Adapted quickly to new tools and troubleshooting methodologies.</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" subtitle="Selected work">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* WhatsApp Attendance */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">WhatsApp Attendance → Sheets</h3>
              <ExternalLink size={18} className="opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="mt-2 text-sm text-black/70">
              Automated attendance logging by parsing WhatsApp group messages and writing to Google Sheets via API.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>Node.js</Badge>
              <Badge>whatsapp-web.js</Badge>
              <Badge>Google Sheets API</Badge>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm space-y-1 text-black/80">
              <li>Parsed login/logout messages & organized by employee/date.</li>
              <li>Reduced manual HR effort & improved accuracy.</li>
            </ul>
          </article>

          {/* Inventory Management */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Inventory Management System</h3>
              <ExternalLink size={18} className="opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="mt-2 text-sm text-black/70">
              End‑to‑end stock tracking, low‑stock alerts, role‑based access, and sales bill generation.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>React</Badge>
              <Badge>Node.js</Badge>
              <Badge>Express</Badge>
              <Badge>MongoDB</Badge>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm space-y-1 text-black/80">
              <li>Real‑time stock updates with secure role access.</li>
              <li>Sales module with automatic stock adjustments.</li>
            </ul>
          </article>

          {/* Ubill */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">UBill – AI Billing & Filing</h3>
              <ExternalLink size={18} className="opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="mt-2 text-sm text-black/70">
              Streamlines invoicing, tax filing, and financial reporting with automation and smart workflows.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>Node.js</Badge>
              <Badge>Express</Badge>
              <Badge>APIs</Badge>
              <Badge>MongoDB/MySQL</Badge>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm space-y-1 text-black/80">
              <li>Generates balance sheets, P&L, cash flow statements.</li>
              <li>Tracks unpaid invoices & automates reminders.</li>
            </ul>
          </article>
        </div>
      </Section>

      {/* CTA Band with subtle parallax look */}
      <section className="relative py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-100 via-sky-100 to-emerald-100" />
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16 xl:px-24">
          <div className="rounded-3xl border bg-white/70 backdrop-blur p-8 md:p-12 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
            <h3 className="text-2xl md:text-3xl font-bold">Need a developer who ships?</h3>
            <p className="mt-2 text-black/70">I love building solid backends and clean, responsive interfaces.</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border px-5 py-2 bg-black text-white hover:bg-black/90 transition-colors"><Mail size={16}/> Get in touch</a>
              <a href="https://github.com/rajesh-kannan" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border px-5 py-2 bg-white hover:bg-gray-50 transition-colors"><Github size={16}/> See GitHub</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <Section id="contact" title="Contact" subtitle="Let's build something great together">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input 
                  className="w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black/20 transition-all" 
                  placeholder="Your name" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                <input 
                  className="w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black/20 transition-all" 
                  placeholder="Email" 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              <input 
                className="w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black/20 transition-all" 
                placeholder="Subject" 
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
              />
              <textarea 
                className="w-full rounded-xl border px-4 py-2 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-black/20 transition-all resize-vertical" 
                placeholder="Message" 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
              />
              <button 
                className="inline-flex items-center gap-2 rounded-2xl border px-5 py-2 bg-black text-white hover:bg-black/90 transition-colors" 
                type="button"
                onClick={handleSubmit}
              >
                <Mail size={16}/> Send Message
              </button>
            </div>
          </div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-4 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3">
              <Phone size={18}/> <a href="tel:+917358495178" className="hover:underline">+91 73584 95178</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18}/> <a href="mailto:rajeshkannan1999.rk@gmail.com" className="hover:underline">rajeshkannan1999.rk@gmail.com</a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18}/> Vyasarapadi, Chennai, India
            </div>
            <div className="pt-2">
              <div className="text-sm font-medium mb-2">Social</div>
              <div className="flex flex-wrap gap-2">
                <a className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 hover:bg-gray-50 transition-colors" href="https://github.com/rajesh-kannan" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
                <a className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 hover:bg-gray-50 transition-colors" href="https://linkedin.com/in/rajesh-kannan" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-black/10 py-8 text-center text-sm text-black/60">
        © {new Date().getFullYear()} Rajesh Kannan • Built with React & Tailwind • Smooth scroll animations
      </footer>
    </div>
  );
}