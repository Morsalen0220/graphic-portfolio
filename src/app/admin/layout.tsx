"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/profile", label: "Profile", icon: "👤" },
  { href: "/admin/social-links", label: "Social Links", icon: "🔗" },
  { href: "/admin/skills", label: "Skills", icon: "💡" },
  { href: "/admin/tools", label: "Tools", icon: "🛠️" },
  { href: "/admin/services", label: "Services", icon: "💼" },
  { href: "/admin/projects", label: "Projects", icon: "🎨" },
  { href: "/admin/stats", label: "Stats", icon: "📈" },
  { href: "/admin/quick-facts", label: "Quick Facts", icon: "📋" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gray-800 border-r border-gray-700 p-4">
        <div className="mb-8">
          <Link href="/" className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            Portfolio Admin
          </Link>
        </div>
        
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-violet-600 text-white"
                    : "text-gray-300 hover:bg-gray-700"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="absolute bottom-4 left-4 right-4">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
          >
            <span>🌐</span>
            <span>View Site</span>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
