const footerLinks = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "#" },
      { label: "About", href: "#about" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web Design", href: "#" },
      { label: "UI/UX Design", href: "#" },
      { label: "Brand Identity", href: "#" },
      { label: "Mobile Design", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Dribbble", href: "#" },
      { label: "Behance", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "Twitter", href: "#" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800/50 overflow-hidden">
      {/* Animated Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-violet-600/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-16 h-16 border border-violet-500/10 rotate-45 animate-float" />
        <div className="absolute top-20 right-20 w-24 h-24 border border-fuchsia-500/10 rounded-full animate-float-delayed" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <a
              href="#"
              className="group relative inline-block text-2xl font-bold"
            >
              <span className="gradient-text">Alex.design</span>
              <span className="absolute -inset-2 bg-gradient-to-r from-violet-600/0 to-fuchsia-600/0 group-hover:from-violet-600/20 group-hover:to-fuchsia-600/20 blur-lg transition-all duration-300 rounded-full" />
            </a>
            <p className="mt-4 text-slate-400 max-w-sm">
              Creating beautiful digital experiences that help brands connect with 
              their audience. Let&apos;s build something amazing together.
            </p>
            
            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-sm font-medium text-white mb-3">
                Subscribe to my newsletter
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-xl glass text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-200 text-sm"
                />
                <button className="group relative px-5 py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl text-sm font-medium overflow-hidden hover-lift">
                  <span className="relative z-10">Subscribe</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, sectionIndex) => (
            <div key={section.title} style={{ animationDelay: `${sectionIndex * 0.1}s` }}>
              <h4 className="text-white font-medium mb-4 relative inline-block">
                {section.title}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 group-hover:w-full transition-all duration-300" />
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={link.label} style={{ animationDelay: `${linkIndex * 0.05}s` }}>
                    <a
                      href={link.href}
                      className="group/link text-slate-400 hover:text-white transition-colors duration-200 text-sm inline-flex items-center gap-1"
                    >
                      <span className="animated-underline">{link.label}</span>
                      <svg
                        className="w-3 h-3 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">
            © {currentYear} Alex Morgan. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors duration-200 text-sm animated-underline">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-violet-400 transition-colors duration-200 text-sm animated-underline">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
