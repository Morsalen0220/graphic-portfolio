"use client";

import { useState, useRef } from "react";

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "hello@alexmorgan.design",
    href: "mailto:hello@alexmorgan.design",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Location",
    value: "San Francisco, CA",
    href: "#",
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
    color: "from-cyan-500 to-blue-500",
  },
];

const socialLinks = [
  {
    name: "Dribbble",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.626 0 12 0zm7.369 5.958a10.198 10.198 0 012.416 6.29c-.353-.07-3.883-.79-7.44-.343a15.36 15.36 0 00-.463-1.025c-.132-.297-.27-.593-.415-.883 3.916-1.597 5.694-3.886 5.902-4.14zM12 1.823c2.67 0 5.112 1.015 6.963 2.678-.17.226-1.785 2.36-5.556 3.786A54.744 54.744 0 009.21 2.08a10.186 10.186 0 012.79-.256zM7.346 2.75a52.593 52.593 0 014.19 6.028c-5.28 1.403-9.932 1.38-10.436 1.374a10.218 10.218 0 016.246-7.402zM1.823 12v-.26c.495.01 5.88.086 11.516-1.598.32.628.626 1.268.908 1.908-.116.033-.236.068-.353.106-5.89 1.902-9.023 7.092-9.247 7.468a10.175 10.175 0 01-2.824-7.624zm10.177 10.177a10.166 10.166 0 01-6.29-2.166c.18-.356 2.484-4.822 8.9-7.056l.026-.009c1.59 4.125 2.244 7.58 2.412 8.588a10.166 10.166 0 01-5.048.643zm6.8-2.012c-.114-.68-.713-3.987-2.19-8.052 3.37-.538 6.323.343 6.694.458a10.19 10.19 0 01-4.504 7.594z" />
      </svg>
    ),
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "Behance",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM6.545 9.64c.55 0 .996-.138 1.35-.407.35-.27.518-.69.518-1.27 0-.32-.06-.58-.174-.78-.115-.2-.27-.35-.467-.46-.2-.108-.41-.18-.64-.218-.23-.04-.46-.054-.69-.054H3.15v3.19h3.395zm.13 5.166c.26 0 .51-.024.75-.075.24-.05.46-.14.64-.27.18-.13.32-.3.43-.51.11-.21.16-.49.16-.83 0-.66-.2-1.13-.59-1.41-.39-.28-.9-.41-1.54-.41H3.15v3.51h3.525zm8.084-6.147h5.29v1.36h-5.29v-1.36zm4.69 9.09c.6 0 1.07-.15 1.41-.45.34-.3.57-.67.69-1.11h2.11c-.27 1.06-.74 1.86-1.41 2.4-.67.54-1.53.81-2.58.81-.69 0-1.32-.11-1.87-.34-.56-.23-1.03-.55-1.41-.97-.38-.42-.67-.92-.87-1.51-.2-.59-.3-1.24-.3-1.96 0-.69.1-1.33.3-1.92.2-.59.49-1.1.86-1.52.37-.43.83-.76 1.38-.99.55-.24 1.17-.36 1.86-.36.77 0 1.44.15 2 .44.56.29 1.02.69 1.38 1.19.36.5.62 1.08.78 1.74.16.66.22 1.36.18 2.11h-6.29c0 .75.2 1.35.6 1.8.4.44.93.67 1.58.67zm1.35-5.47c-.35-.36-.84-.54-1.47-.54-.41 0-.76.07-1.04.21-.28.14-.5.32-.68.54-.18.22-.3.46-.38.72-.08.26-.13.51-.14.74h4.17c-.08-.68-.32-1.24-.67-1.6l.21-.07z" />
      </svg>
    ),
    color: "from-blue-500 to-indigo-500",
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "from-sky-500 to-blue-500",
  },
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    color: "from-slate-400 to-slate-500",
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    color: "from-pink-500 via-purple-500 to-orange-500",
  },
];

function ContactCard({ info, index }: { info: typeof contactInfo[0]; index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    <a
      ref={cardRef}
      key={info.label}
      href={info.href}
      className="group flex items-center gap-4 p-4 rounded-xl glass hover-lift overflow-hidden"
      style={{
        perspective: "1000px",
        animationDelay: `${index * 0.1}s`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${info.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
      />

      <div
        className="relative flex items-center gap-4 preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)`,
        }}
      >
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} bg-opacity-20 flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
          {info.icon}
        </div>
        <div>
          <div className="text-sm text-slate-400">{info.label}</div>
          <div className="text-white font-medium">{info.value}</div>
        </div>
      </div>
    </a>
  );
}

function SocialButton({ social, index }: { social: typeof socialLinks[0]; index: number }) {
  return (
    <a
      key={social.name}
      href={social.href}
      className="group relative w-12 h-12 rounded-xl glass flex items-center justify-center overflow-hidden hover-lift"
      style={{ animationDelay: `${index * 0.05}s` }}
      aria-label={social.name}
    >
      {/* Animated gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
      />
      <span className="relative z-10 text-slate-400 group-hover:text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
        {social.icon}
      </span>
    </a>
  );
}

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-violet-600/15 to-indigo-600/15 rounded-full blur-3xl animate-morph" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-fuchsia-600/15 to-pink-600/15 rounded-full blur-3xl animate-morph" style={{ animationDelay: "-5s" }} />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-20 w-20 h-20 border border-violet-500/10 rounded-full animate-float" />
        <div className="absolute bottom-20 right-20 w-32 h-32 border border-fuchsia-500/10 rotate-45 animate-float-delayed" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-violet-400 font-medium text-sm uppercase tracking-wider mb-4 animate-slide-up">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 mb-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Let&apos;s Work{" "}
            <span className="gradient-text">Together</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Have a project in mind? I&apos;d love to hear about it. Send me a message 
            and let&apos;s create something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-2xl font-bold text-white mb-6">
              Get in Touch
            </h3>
            <p className="text-slate-400 mb-8">
              I&apos;m always open to discussing new projects, creative ideas, or 
              opportunities to be part of your vision. Feel free to reach out through 
              any of the channels below.
            </p>

            {/* Contact Cards */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <ContactCard key={info.label} info={info} index={index} />
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-medium text-white mb-4">
                Follow Me
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <SocialButton key={social.name} social={social} index={index} />
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className="p-8 rounded-2xl glass animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            {submitted ? (
              <div className="text-center py-12 animate-scale-in">
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 animate-pulse-glow" />
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-400">
                  Thank you for reaching out. I&apos;ll get back to you soon!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2 text-violet-400 hover:text-violet-300 transition-colors animated-underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="relative">
                    <label
                      htmlFor="name"
                      className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
                        focusedField === "name" ? "text-violet-400" : "text-slate-300"
                      }`}
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-200"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="relative">
                    <label
                      htmlFor="email"
                      className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
                        focusedField === "email" ? "text-violet-400" : "text-slate-300"
                      }`}
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full px-4 py-3 rounded-xl glass text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-200"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
                      focusedField === "subject" ? "text-violet-400" : "text-slate-300"
                    }`}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    onFocus={() => setFocusedField("subject")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className="w-full px-4 py-3 rounded-xl glass text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-200"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
                      focusedField === "message" ? "text-violet-400" : "text-slate-300"
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl glass text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-200 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-medium text-lg overflow-hidden btn-3d disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg
                          className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
