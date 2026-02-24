"use client";

import { useEffect, useRef, useState } from "react";

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / 50,
          y: (e.clientY - rect.top - rect.height / 2) / 50,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Animated Mesh Background */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />

      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary orb */}
        <div
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-violet-600/40 to-fuchsia-600/40 rounded-full blur-3xl animate-morph animate-float-slow"
          style={{
            transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)`,
          }}
        />
        {/* Secondary orb */}
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-fuchsia-600/40 to-pink-600/40 rounded-full blur-3xl animate-morph animate-float-slow"
          style={{
            animationDelay: "-4s",
            transform: `translate(${-mousePosition.x * 2}px, ${-mousePosition.y * 2}px)`,
          }}
        />
        {/* Center orb */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-indigo-600/20 to-violet-600/20 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(calc(-50% + ${mousePosition.x}px), calc(-50% + ${mousePosition.y}px))`,
          }}
        />
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-violet-400/30 rounded-full animate-float"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${4 + i}s`,
            }}
          />
        ))}
      </div>

      {/* Grid Pattern with perspective */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [transform:perspective(500px)_rotateX(60deg)] opacity-50" />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay" />

      {/* 3D Floating shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-20 w-20 h-20 border-2 border-violet-500/20 rounded-2xl animate-rotate-3d"
          style={{ transform: `rotate(${mousePosition.x}deg)` }}
        />
        <div
          className="absolute bottom-40 right-20 w-32 h-32 border-2 border-fuchsia-500/20 rounded-full animate-spin-slow"
        />
        <div
          className="absolute top-40 right-40 w-16 h-16 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 rounded-xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-60 left-40 w-24 h-24 border border-pink-500/20 rounded-2xl rotate-45 animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge with 3D effect */}
        <div
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass animate-pulse-glow mb-8 animate-slide-up"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400" />
          </span>
          <span className="text-sm text-slate-300 font-medium">Available for freelance work</span>
        </div>

        {/* Main Heading with 3D text effect */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="text-white drop-shadow-2xl">Hi, I&apos;m </span>
          <span className="relative inline-block">
            <span className="gradient-text">Alex Morgan</span>
            <span className="absolute -inset-2 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 blur-2xl -z-10" />
          </span>
        </h1>

        {/* Subtitle with typing effect */}
        <p
          className="text-xl sm:text-2xl md:text-3xl text-slate-400 mb-4 animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          Web Designer & UI/UX Specialist
        </p>

        {/* Description */}
        <p
          className="max-w-2xl mx-auto text-slate-400 text-lg mb-10 animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          I craft beautiful, user-centered digital experiences that help brands stand out 
          and connect with their audience. Let&apos;s bring your vision to life.
        </p>

        {/* CTA Buttons with 3D effect */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
          style={{ animationDelay: "0.5s" }}
        >
          <a
            href="#portfolio"
            className="group relative px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full font-medium text-lg overflow-hidden btn-3d animate-pulse-glow"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="#contact"
            className="group px-8 py-4 glass rounded-full font-medium text-lg hover-lift"
          >
            <span className="flex items-center gap-2">
              Get In Touch
              <svg
                className="w-5 h-5 group-hover:rotate-12 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L5 20l-.627-3.727A8.975 8.975 0 013.5 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </span>
          </a>
        </div>

        {/* Stats with 3D cards */}
        <div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto animate-slide-up"
          style={{ animationDelay: "0.6s" }}
        >
          {[
            { number: "8+", label: "Years Experience", icon: "calendar" },
            { number: "150+", label: "Projects Completed", icon: "folder" },
            { number: "50+", label: "Happy Clients", icon: "heart" },
            { number: "12", label: "Awards Won", icon: "trophy" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="group relative p-4 rounded-2xl glass hover-lift card-3d"
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative">
                <div className="text-3xl sm:text-4xl font-bold gradient-text">
                  {stat.number}
                </div>
                <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator with animation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-scroll">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-slate-500 uppercase tracking-widest">Scroll</span>
            <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center p-1">
              <div className="w-1.5 h-3 bg-violet-400 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
