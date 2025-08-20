import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

// ---------------- Section Wrapper ----------------
const Section = ({ id, title, subtitle, children }) => (
  <section
    id={id}
    className="relative w-full py-20 px-6 md:px-10 lg:px-16 xl:px-24"
  >
    <div className="max-w-6xl mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-base md:text-lg text-gray-600">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

// ---------------- Badge ----------------
const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs md:text-sm font-medium bg-white/60 backdrop-blur border-black/10 shadow-sm">
    {children}
  </span>
);

// ---------------- Progress Bar ----------------
const Progress = ({ value, label }) => {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start({
        width: `${value}%`,
        transition: { duration: 1.2, ease: "easeOut" },
      });
    }
  }, [inView, controls, value]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-gray-600">{value}%</span>
      </div>
      <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={controls}
          className="h-full rounded-full bg-black/80"
        />
      </div>
    </div>
  );
};

// ---------------- Skills Section ----------------
const Skills = () => {
  const skillSet = [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "REST APIs",
    "Git/GitHub",
    "npm",
    "VS Code",
    "Figma",
  ];

  // Animation variants for scattered → ordered effect
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: () => Math.random() * 200 - 100, // scatter horizontally
      y: () => Math.random() * 120 - 60, // scatter vertically
      rotate: () => Math.random() * 40 - 20,
      scale: 0.8,
    },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <Section
      id="skills"
      title="Technical Skills"
      subtitle="Core technologies & tools"
    >
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column → Badges */}
         <div className="space-y-2">
        <div className="flex flex-wrap gap-2">
          <motion.div
            className="flex flex-wrap gap-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {skillSet.map((s) => (
              <motion.div key={s} variants={itemVariants}>
                <Badge>{s}</Badge>
              </motion.div>
            ))}
          </motion.div>
        </div>
        </div>
        {/* Right Column → Progress Bars */}
        <div className="space-y-6">
          <Progress label="Backend (Node/Express)" value={85} />
          <Progress label="Frontend (React/HTML/CSS)" value={80} />
          <Progress label="Databases (MongoDB/MySQL)" value={75} />
          <Progress label="API Design & Integration" value={80} />
        </div>
      </div>
    </Section>
  );
};

export default Skills;
