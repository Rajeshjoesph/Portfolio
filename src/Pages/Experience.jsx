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

const Experience = () => {
  return (
    <>
      {/* Experience */}
      <Section
        id="experience"
        title="Experience"
        subtitle="Roles & contributions"
      >
        <div className="space-y-6">
          {/* Ecfile */}
          <div className="rounded-3xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="text-xl font-semibold">
                Backend Developer — Ecfile Solution Pvt Ltd
              </div>
              <div className="text-sm text-black/60">Dec 2024 – Present</div>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-black/80">
              <li>
                Core backend contributor for{" "}
                <strong>Ubill Web Application</strong>.
              </li>
              <li>
                Built and maintained robust <strong>RESTful APIs</strong> with
                Node.js & Express.
              </li>
              <li>
                Integrated third-party services (e.g.,{" "}
                <strong>Master India</strong>) to automate workflows.
              </li>
              <li>
                Worked with <strong>MongoDB</strong> & <strong>MySQL</strong>{" "}
                optimizing queries for performance.
              </li>
              <li>
                Collaborated closely with frontend, QA, and stakeholders to ship
                features.
              </li>
            </ul>
          </div>
          {/* Why Global */}
          <div className="rounded-3xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="text-xl font-semibold">
                Fullstack Developer Intern — Why Global Services
              </div>
              <div className="text-sm text-black/60">Apr 2024 – Present</div>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-black/80">
              <li>
                Developed and maintained <strong>REST APIs</strong> with Node.js
                & Express.
              </li>
              <li>
                Integrated <strong>MySQL</strong> and <strong>MongoDB</strong>{" "}
                for robust data storage.
              </li>
              <li>
                Used <strong>Git/GitHub</strong> for version control and
                collaborative workflows.
              </li>
              <li>
                Managed dependencies with <strong>npm</strong> and followed best
                practices.
              </li>
            </ul>
          </div>
          {/* Mac's Anchor */}
          <div className="rounded-3xl border p-6 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="text-xl font-semibold">
                Support Staff — IT — Mac's Anchor Enterprise Pvt. Ltd
              </div>
              <div className="text-sm text-black/60">Apr 2023 – May 2024</div>
            </div>
            <ul className="list-disc pl-5 mt-3 space-y-2 text-black/80">
              <li>
                Diagnosed and resolved POS & inventory software issues to
                minimize downtime.
              </li>
              <li>
                Partnered with IT & store staff for effective, timely solutions.
              </li>
              <li>
                Adapted quickly to new tools and troubleshooting methodologies.
              </li>
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Experience;
 