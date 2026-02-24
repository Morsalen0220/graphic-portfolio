"use client";

import { useState, useRef, useEffect } from "react";

const skills = [
  {
    category: "Design Tools",
    icon: "🎨",
    items: [
      { name: "Figma", level: 95 },
      { name: "Adobe XD", level: 90 },
      { name: "Photoshop", level: 85 },
      { name: "Illustrator", level: 88 },
      { name: "Sketch", level: 82 },
    ],
  },
  {
    category: "Development",
    icon: "💻",
    items: [
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 85 },
      { name: "React", level: 80 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Next.js", level: 78 },
    ],
  },
  {
    category: "UI/UX Skills",
    icon: "🎯",
    items: [
      { name: "User Research", level: 90 },
      { name: "Wireframing", level: 95 },
      { name: "Prototyping", level: 92 },
      { name: "Usability Testing", level: 85 },
      { name: "Design Systems", level: 88 },
    ],
  },
];

const tools = [
  { name: "Figma", icon: "🎨", color: "from-violet-500 to-purple-500" },
  { name: "Sketch", icon: "💎", color: "from-orange-500 to-yellow-500" },
  { name: "Adobe XD", icon: "🔷", color: "from-pink-500 to-rose-500" },
  { name: "Photoshop", icon: "📷", color: "from-blue-500 to-cyan-500" },
  { name: "Illustrator", icon: "✏️", color: "from-orange-500 to-amber-500" },
  { name: "After Effects", icon: "🎬", color: "from-purple-500 to-indigo-500" },
  { name: "Framer", icon: "🖼️", color: "from-blue-500 to-violet-500" },
  { name: "Webflow", icon: "🌐", color: "from-cyan-500 to-teal-500" },
  { name: "VS Code", icon: "💻", color: "from-blue-500 to-indigo-500" },
  { name: "Notion", icon: "📝", color: "from-slate-500 to-slate-600" },
  { name: "Slack", icon: "💬", color: "from-purple-500 to-pink-500" },
  { name: "GitHub", icon: "🐙", color: "from-slate-600 to-slate-700" },
];

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Web Design",
    description: "Beautiful, responsive websites that convert visitors into customers.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Mobile Design",
    description: "Intuitive mobile experiences that users love to interact with.",
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: "Brand Identity",
    description: "Memorable brand identities that tell your unique story.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "UI/UX Strategy",
    description: "User-centered design strategies that drive business results.",
    color: "from-emerald-500 to-teal-500",
  },
];

function AnimatedProgressBar({ level, name }: { level: number; name: string }) {
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={barRef}>
      <div className="flex justify-between mb-2">
        <span className="text-slate-300 font-medium">{name}</span>
        <span className="text-slate-400 text-sm">{level}%</span>
      </div>
      <div className="h-2.5 bg-slate-700/50 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 rounded-full relative overflow-hidden transition-all duration-1000 ease-out"
          style={{ width: isVisible ? `${level}%` : "0%" }}
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 animate-shimmer" />
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </div>
  );
}

function SkillCard({ skillGroup, index }: { skillGroup: typeof skills[0]; index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.left - rect.width / 2) / 20,
        y: (e.clientY - rect.top - rect.height / 2) / 20,
      });
    }
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      className="group relative p-6 rounded-2xl glass hover-lift overflow-hidden"
      style={{
        perspective: "1000px",
        animationDelay: `${index * 0.1}s`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated gradient background on hover */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* 3D inner content */}
      <div
        className="relative preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
            {skillGroup.icon}
          </div>
          <h3 className="text-xl font-bold text-white">{skillGroup.category}</h3>
        </div>

        {/* Skills */}
        <div className="space-y-4">
          {skillGroup.items.map((skill, i) => (
            <AnimatedProgressBar key={skill.name} level={skill.level} name={skill.name} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ToolCard({ tool, index }: { tool: typeof tools[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative flex items-center gap-3 px-5 py-3 rounded-xl glass hover-lift cursor-pointer overflow-hidden"
      style={{ animationDelay: `${index * 0.05}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${tool.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
      />

      <span
        className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300"
        style={{ transform: isHovered ? "scale(1.25) rotate(12deg)" : "scale(1) rotate(0deg)" }}
      >
        {tool.icon}
      </span>
      <span className="text-slate-300 font-medium group-hover:text-white transition-colors duration-200">
        {tool.name}
      </span>
    </div>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.left - rect.width / 2) / 20,
        y: (e.clientY - rect.top - rect.height / 2) / 20,
      });
    }
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      className="group relative p-6 rounded-2xl glass hover-lift overflow-hidden"
      style={{
        perspective: "1000px",
        animationDelay: `${index * 0.1}s`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated gradient border */}
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        style={{
          background: `linear-gradient(135deg, ${service.color.includes("violet") ? "rgba(139, 92, 246, 0.3)" : service.color.includes("fuchsia") ? "rgba(217, 70, 239, 0.3)" : service.color.includes("cyan") ? "rgba(6, 182, 212, 0.3)" : "rgba(16, 185, 129, 0.3)"}, transparent)`,
        }}
      />

      <div
        className="relative preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
        }}
      >
        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} bg-opacity-20 flex items-center justify-center text-white mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
          style={{
            boxShadow: `0 0 20px ${service.color.includes("violet") ? "rgba(139, 92, 246, 0.3)" : service.color.includes("fuchsia") ? "rgba(217, 70, 239, 0.3)" : service.color.includes("cyan") ? "rgba(6, 182, 212, 0.3)" : "rgba(16, 185, 129, 0.3)"}`,
          }}
        >
          {service.icon}
        </div>

        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-fuchsia-400 transition-all duration-300">
          {service.title}
        </h4>
        <p className="text-slate-400 text-sm">{service.description}</p>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-gradient-to-br from-indigo-600/15 to-violet-600/15 rounded-full blur-3xl animate-morph" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-violet-600/15 to-fuchsia-600/15 rounded-full blur-3xl animate-morph" style={{ animationDelay: "-5s" }} />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-40 h-40 border border-indigo-500/10 rounded-full animate-spin-slow" />
        <div className="absolute bottom-40 left-10 w-24 h-24 border border-violet-500/10 rotate-45 animate-float" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-violet-400 font-medium text-sm uppercase tracking-wider mb-4 animate-slide-up">
            Skills & Tools
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 mb-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            My{" "}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg animate-slide-up" style={{ animationDelay: "0.2s" }}>
            A combination of design skills and technical knowledge that allows me to create 
            complete digital experiences.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {skills.map((skillGroup, index) => (
            <SkillCard key={skillGroup.category} skillGroup={skillGroup} index={index} />
          ))}
        </div>

        {/* Tools Section */}
        <div className="text-center mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 animate-slide-up">
            Tools I Work With
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool, index) => (
              <ToolCard key={tool.name} tool={tool} index={index} />
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-white text-center mb-8 animate-slide-up">
            What I Can Do For You
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.title} service={service} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
