"use client";

import { useState, useRef } from "react";

const categories = ["All", "Web Design", "UI/UX", "Branding", "Mobile"];

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Design",
    description: "A modern e-commerce platform with seamless user experience",
    image: "gradient-1",
    tags: ["Figma", "React", "Tailwind"],
    color: "from-violet-600 to-indigo-600",
  },
  {
    id: 2,
    title: "Finance App Dashboard",
    category: "UI/UX",
    description: "Clean and intuitive dashboard for financial management",
    image: "gradient-2",
    tags: ["UI Design", "Prototyping", "User Research"],
    color: "from-fuchsia-600 to-pink-600",
  },
  {
    id: 3,
    title: "Creative Agency Brand",
    category: "Branding",
    description: "Complete brand identity for a creative agency",
    image: "gradient-3",
    tags: ["Logo Design", "Brand Guidelines", "Identity"],
    color: "from-cyan-600 to-blue-600",
  },
  {
    id: 4,
    title: "Health & Fitness App",
    category: "Mobile",
    description: "Mobile app design for health tracking and fitness goals",
    image: "gradient-4",
    tags: ["Mobile UI", "iOS", "Android"],
    color: "from-emerald-600 to-teal-600",
  },
  {
    id: 5,
    title: "SaaS Landing Page",
    category: "Web Design",
    description: "High-converting landing page for a SaaS product",
    image: "gradient-5",
    tags: ["Landing Page", "Conversion", "Webflow"],
    color: "from-orange-600 to-red-600",
  },
  {
    id: 6,
    title: "Travel Booking Platform",
    category: "UI/UX",
    description: "End-to-end travel booking experience redesign",
    image: "gradient-6",
    tags: ["UX Research", "Wireframing", "Testing"],
    color: "from-violet-600 to-fuchsia-600",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.left - rect.width / 2) / 10,
        y: (e.clientY - rect.top - rect.height / 2) / 10,
      });
    }
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className="group relative rounded-2xl overflow-hidden glass hover-lift"
      style={{
        perspective: "1000px",
        animationDelay: `${index * 0.1}s`,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated border gradient */}
      <div
        className={`absolute inset-0 rounded-2xl transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "linear-gradient(135deg, rgba(139, 92, 246, 0.5), rgba(217, 70, 239, 0.5), rgba(236, 72, 153, 0.5))",
          padding: "2px",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
        }}
      />

      <div
        className="relative preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
        }}
      >
        {/* Project Image */}
        <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]" />
          </div>
          
          {/* Floating shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-4 right-4 w-20 h-20 border border-white/20 rounded-full animate-spin-slow" />
            <div className="absolute bottom-4 left-4 w-16 h-16 border border-white/20 rotate-45 animate-float" />
          </div>

          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-white/30 text-7xl font-bold drop-shadow-2xl">
              {project.id.toString().padStart(2, "0")}
            </div>
          </div>

          {/* Hover Overlay with 3D effect */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6"
          >
            <button
              className="px-6 py-3 bg-white text-slate-900 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-white/20"
              style={{ transform: `translateY(${isHovered ? "0" : "20px"}) translateZ(30px)` }}
            >
              View Project
            </button>
          </div>

          {/* Shimmer effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute inset-0 animate-shimmer" />
          </div>
        </div>

        {/* Project Info */}
        <div className="p-6 relative">
          {/* Glow effect on hover */}
          <div
            className={`absolute inset-0 bg-gradient-to-r from-violet-600/10 to-fuchsia-600/10 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 text-xs text-violet-400 font-medium uppercase tracking-wider bg-violet-500/10 rounded-full">
                {project.category}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-fuchsia-400 transition-all duration-300">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm mb-4">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded-full group-hover:bg-slate-700 transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-fuchsia-600/15 to-pink-600/15 rounded-full blur-3xl animate-morph" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-violet-600/15 to-indigo-600/15 rounded-full blur-3xl animate-morph" style={{ animationDelay: "-7s" }} />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-10 w-24 h-24 border border-violet-500/10 rounded-full animate-float" />
        <div className="absolute bottom-20 right-10 w-16 h-16 border border-fuchsia-500/10 rotate-45 animate-float-delayed" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-violet-400 font-medium text-sm uppercase tracking-wider mb-4 animate-slide-up">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 mb-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Featured{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg animate-slide-up" style={{ animationDelay: "0.2s" }}>
            A selection of my recent work across web design, UI/UX, branding, and mobile design.
          </p>
        </div>

        {/* Category Filter with 3D effect */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 overflow-hidden ${
                activeCategory === category
                  ? "text-white"
                  : "glass text-slate-300 hover:text-white hover:border-violet-500/50"
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {activeCategory === category && (
                <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 animate-gradient-shift" />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <a
            href="#"
            className="group inline-flex items-center gap-3 px-8 py-4 glass rounded-full font-medium hover-lift"
          >
            <span>View All Projects</span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
