"use client";

import { useState } from "react";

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

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative">
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-violet-400 font-medium text-sm uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg">
            A selection of my recent work across web design, UI/UX, branding, and mobile design.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white"
                  : "bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-all duration-300"
            >
              {/* Project Image */}
              <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white/30 text-6xl font-bold">
                    {project.id.toString().padStart(2, "0")}
                  </div>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="px-6 py-3 bg-white text-slate-900 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Project
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-violet-400 font-medium uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-full font-medium hover:bg-slate-800 transition-all duration-200 hover:border-slate-600"
          >
            View All Projects
            <svg
              className="w-5 h-5"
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
