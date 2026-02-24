"use client";

import Link from "next/link";

const dashboardCards = [
  { href: "/admin/profile", label: "Profile", icon: "👤", description: "Update your name, title, bio, and contact info" },
  { href: "/admin/social-links", label: "Social Links", icon: "🔗", description: "Manage your social media links" },
  { href: "/admin/skills", label: "Skills", icon: "💡", description: "Add and manage your skills" },
  { href: "/admin/tools", label: "Tools", icon: "🛠️", description: "Manage tools you work with" },
  { href: "/admin/services", label: "Services", icon: "💼", description: "Update services you offer" },
  { href: "/admin/projects", label: "Projects", icon: "🎨", description: "Manage your portfolio projects" },
  { href: "/admin/stats", label: "Stats", icon: "📈", description: "Update your achievement stats" },
  { href: "/admin/quick-facts", label: "Quick Facts", icon: "📋", description: "Manage about section facts" },
];

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-violet-500 transition-colors group"
          >
            <div className="text-4xl mb-4">{card.icon}</div>
            <h2 className="text-xl font-semibold mb-2 group-hover:text-violet-400 transition-colors">
              {card.label}
            </h2>
            <p className="text-gray-400 text-sm">{card.description}</p>
          </Link>
        ))}
      </div>
      
      <div className="mt-12 bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-semibold mb-4">Quick Tips</h2>
        <ul className="space-y-2 text-gray-300">
          <li>• Update your profile information first to personalize your portfolio</li>
          <li>• Add social links so visitors can follow you</li>
          <li>• Showcase your best work in the Projects section</li>
          <li>• Keep your skills and tools list up to date</li>
        </ul>
      </div>
    </div>
  );
}
