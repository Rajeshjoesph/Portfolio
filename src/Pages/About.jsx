import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Download } from "lucide-react";


const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs md:text-sm font-medium bg-white/60 backdrop-blur border-black/10 shadow-sm">
    {children}
  </span>
);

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


const About= () => {
    return (
        <>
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
        </>
    )
}

export default About;