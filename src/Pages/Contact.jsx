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
import { Progress, Section, Badge } from "./Portfolio";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    // Create mailto link with form data
    const mailtoLink = `mailto:rajeshkannan1999.rk@gmail.com?subject=${encodeURIComponent(
      formData.subject || "Contact from Portfolio"
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <>
      {/* Contact */}
      <Section
        id="contact"
        title="Contact"
        subtitle="Let's build something great together"
      >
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
                <Mail size={16} /> Send Message
              </button>
            </div>
          </div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm space-y-4 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3">
              <Phone size={18} />{" "}
              <a href="tel:+917358495178" className="hover:underline">
                +91 73584 95178
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} />{" "}
              <a
                href="mailto:rajeshkannan1999.rk@gmail.com"
                className="hover:underline"
              >
                rajeshkannan1999.rk@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18} /> Vyasarapadi, Chennai, India
            </div>
            <div className="pt-2">
              <div className="text-sm font-medium mb-2">Social</div>
              <div className="flex flex-wrap gap-2">
                <a
                  className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 hover:bg-gray-50 transition-colors"
                  href="https://github.com/Rajeshjoesph"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} /> GitHub
                </a>
                <a
                  className="inline-flex items-center gap-2 border rounded-xl px-3 py-1.5 hover:bg-gray-50 transition-colors"
                  href="https://linkedin.com/in/rajesh-kannan-fullstack-developer"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Contact;
