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

const Projects = () => {
  return (
    <>
      {/* Projects */}
      <Section id="projects" title="Projects" subtitle="Selected work">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Inventory Management */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                Inventory Management System
              </h3>
              <a href="https://inventory-web-application-ty4-git-90c5d9-rajeshjoesphs-projects.vercel.app/">
                <ExternalLink
                  size={18}
                  className="opacity-60 group-hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
            <p className="mt-2 text-sm text-black/70">
              End‑to‑end stock tracking, low‑stock alerts, role‑based access,
              and sales bill generation.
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

          {/* Inventory Management admin */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                Inventory Management System (Admin)
              </h3>
              <a href="https://invix-pro.vercel.app/">
                <ExternalLink
                  size={18}
                  className="opacity-60 group-hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
            <p className="mt-2 text-sm text-black/70">
              A full-stack admin dashboard for managing inventory, purchases,
              sales, and employee operations. The system includes advanced
              controls for stock management, wage handling, and secure
              role-based user access.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>Flutter</Badge>
              <Badge>Node.js</Badge>
              <Badge>Express</Badge>
              <Badge>MongoDB</Badge>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm space-y-1 text-black/80">
              <li>
                Real-time app User Controll and Update App Featurse Settings.
              </li>
              <li>Control User/ Create New Company user.</li>
            </ul>
          </article>

          {/* Ubill */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                UBill – AI Billing & Filing
              </h3>
              <a href="https://ubill.tech/">
                <ExternalLink
                  size={18}
                  className="opacity-60 group-hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
            <p className="mt-2 text-sm text-black/70">
              Streamlines invoicing, tax filing, and financial reporting with
              automation and smart workflows.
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

          {/* Flutter Practicals */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                Flutter Practicals Website
              </h3>
              <a href="https://flutter-sample-project.vercel.app/"></a>
              <ExternalLink
                size={18}
                className="opacity-60 group-hover:opacity-100 transition-opacity"
              />
            </div>
            <p className="mt-2 text-sm text-black/70">
              A learning-focused website built with Flutter Web to practice and
              showcase different UI and API integration concepts. The project
              demonstrates fetching external data and displaying it in a
              card-based layout along with a responsive dashboard UI.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>Flutter</Badge>
              <Badge>Dart</Badge>
              <Badge>REST API</Badge>
              <Badge>Material Design</Badge>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm space-y-1 text-black/80">
              <li>
                Fetched external API data and displayed using custom card
                widgets.
              </li>
              <li>
                Built a clean, interactive dashboard UI with charts and tables.
              </li>
              <li>
                Implemented responsive layouts for web and mobile screens.
              </li>
              <li>Practiced modular code structure for better scalability.</li>
              <li>
                Enhanced Flutter Web experience with real-world practicals.
              </li>
            </ul>
          </article>

          {/* WhatsApp Attendance */}
          <article className="group rounded-3xl border bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                WhatsApp Attendance → Sheets
              </h3>
              <ExternalLink
                size={18}
                className="opacity-60 group-hover:opacity-100 transition-opacity"
              />
            </div>
            <p className="mt-2 text-sm text-black/70">
              Automated attendance logging by parsing WhatsApp group messages
              and writing to Google Sheets via API.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge>Node.js</Badge>
              <Badge>whatsapp-web.js</Badge>
              <Badge>Google Sheets API</Badge>
            </div>
            <ul className="mt-4 list-disc pl-5 text-sm space-y-1 text-black/80">
              <li>
                Parsed login/logout messages & organized by employee/date.
              </li>
              <li>Reduced manual HR effort & improved accuracy.</li>
            </ul>
          </article>
        </div>
      </Section>

      {/* CTA Band with subtle parallax look */}
      <section className="relative py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-100 via-sky-100 to-emerald-100" />
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-16 xl:px-24">
          <div className="rounded-3xl border bg-white/70 backdrop-blur p-8 md:p-12 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
            <h3 className="text-2xl md:text-3xl font-bold">
              Need a developer who ships?
            </h3>
            <p className="mt-2 text-black/70">
              I love building solid backends and clean, responsive interfaces.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl border px-5 py-2 bg-black text-white hover:bg-black/90 transition-colors"
              >
                <Mail size={16} /> Get in touch
              </a>
              <a
                href="https://github.com/Rajeshjoesph"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border px-5 py-2 bg-white hover:bg-gray-50 transition-colors"
              >
                <Github size={16} /> See GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
