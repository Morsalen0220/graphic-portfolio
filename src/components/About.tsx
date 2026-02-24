"use client";

import { useRef, useState } from "react";

export function About() {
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
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 rounded-full blur-3xl animate-morph" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-indigo-600/10 to-violet-600/10 rounded-full blur-3xl animate-float-slow" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-32 h-32 border border-violet-500/10 rounded-full animate-spin-slow" />
        <div className="absolute bottom-40 left-20 w-20 h-20 border border-fuchsia-500/10 rotate-45 animate-float" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side with 3D effect */}
          <div
            ref={cardRef}
            className="relative"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: "1000px" }}
          >
            <div
              className="relative aspect-square max-w-md mx-auto preserve-3d transition-transform duration-200 ease-out"
              style={{
                transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
              }}
            >
              {/* Animated glow ring */}
              <div className="absolute -inset-4 rounded-3xl animate-pulse-glow opacity-50" />
              
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/30 to-fuchsia-600/30 rounded-3xl blur-2xl animate-pulse" />
              <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-violet-500/40 rounded-2xl animate-float" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-2 border-fuchsia-500/40 rounded-2xl animate-float-delayed" />
              
              {/* Corner accents */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-violet-400 rounded-tl-lg" />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-fuchsia-400 rounded-tr-lg" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-fuchsia-400 rounded-bl-lg" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-violet-400 rounded-br-lg" />
              
              {/* Main Image Container */}
              <div className="relative aspect-square rounded-3xl glass overflow-hidden group">
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-fuchsia-600/20 group-hover:from-violet-600/30 group-hover:to-fuchsia-600/30 transition-all duration-500" />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 animate-shimmer opacity-50" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    {/* 3D Avatar */}
                    <div className="relative">
                      <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-5xl font-bold text-white shadow-2xl shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-shadow duration-300">
                        <span className="drop-shadow-lg">AM</span>
                      </div>
                      {/* Animated ring */}
                      <div className="absolute inset-0 rounded-full border-2 border-violet-400/50 animate-ping" />
                      <div className="absolute -inset-2 rounded-full border border-fuchsia-400/30 animate-spin-slow" />
                    </div>
                    <p className="mt-4 text-slate-400 text-sm">Profile Photo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            <div className="animate-slide-up">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-violet-400 font-medium text-sm uppercase tracking-wider">
                About Me
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Passionate about creating{" "}
              <span className="gradient-text">digital experiences</span>
            </h2>
            
            <div className="space-y-4 text-slate-300 text-lg animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <p>
                I&apos;m a web designer with over 8 years of experience creating beautiful, 
                functional websites and applications. My passion lies in the intersection 
                of design and technology, where I bring creative visions to life.
              </p>
              <p>
                I believe that great design is more than just aesthetics—it&apos;s about 
                solving problems and creating seamless experiences that users love. Every 
                project I take on is an opportunity to push boundaries and deliver 
                something exceptional.
              </p>
              <p>
                When I&apos;m not designing, you&apos;ll find me exploring new design trends, 
                contributing to the design community, or enjoying a good cup of coffee 
                while sketching new ideas.
              </p>
            </div>

            {/* Quick Facts with 3D cards */}
            <div className="grid grid-cols-2 gap-4 pt-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              {[
                { icon: "📍", label: "Location", value: "San Francisco, CA" },
                { icon: "💼", label: "Experience", value: "8+ Years" },
                { icon: "🎓", label: "Education", value: "MFA in Design" },
                { icon: "🌐", label: "Languages", value: "English, Spanish" },
              ].map((fact, index) => (
                <div
                  key={fact.label}
                  className="group p-4 rounded-xl glass hover-lift card-3d"
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl group-hover:scale-110 transition-transform duration-200">{fact.icon}</span>
                      <span className="text-sm text-slate-400">{fact.label}</span>
                    </div>
                    <span className="font-medium text-white">{fact.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Download CV Button */}
            <div className="pt-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <a
                href="#"
                className="group inline-flex items-center gap-3 px-6 py-3 glass rounded-full font-medium hover-lift"
              >
                <svg
                  className="w-5 h-5 group-hover:animate-bounce"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span className="animated-underline">Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
