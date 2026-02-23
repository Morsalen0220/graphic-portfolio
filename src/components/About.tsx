export function About() {
  return (
    <section id="about" className="py-24 relative">
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 rounded-3xl blur-2xl" />
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-violet-500/30 rounded-2xl" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-fuchsia-500/30 rounded-2xl" />
              
              {/* Main Image Placeholder */}
              <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-5xl font-bold text-white">
                      AM
                    </div>
                    <p className="mt-4 text-slate-400 text-sm">Profile Photo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="text-violet-400 font-medium text-sm uppercase tracking-wider">
              About Me
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 mb-6">
              Passionate about creating{" "}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                digital experiences
              </span>
            </h2>
            
            <div className="space-y-4 text-slate-300 text-lg">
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

            {/* Quick Facts */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: "📍", label: "Location", value: "San Francisco, CA" },
                { icon: "💼", label: "Experience", value: "8+ Years" },
                { icon: "🎓", label: "Education", value: "MFA in Design" },
                { icon: "🌐", label: "Languages", value: "English, Spanish" },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span>{fact.icon}</span>
                    <span className="text-sm text-slate-400">{fact.label}</span>
                  </div>
                  <span className="font-medium text-white">{fact.value}</span>
                </div>
              ))}
            </div>

            {/* Download CV Button */}
            <div className="mt-8">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 border border-slate-700 rounded-full font-medium hover:bg-slate-800 transition-all duration-200 hover:border-slate-600"
              >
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
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
