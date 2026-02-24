"use client";

import { useState, useEffect } from "react";

interface SocialLink {
  id: number;
  platform: string;
  url: string;
  icon: string;
  order: number;
  isVisible: boolean;
}

const platformOptions = [
  { value: "Dribbble", icon: "dribbble" },
  { value: "Behance", icon: "behance" },
  { value: "LinkedIn", icon: "linkedin" },
  { value: "Twitter", icon: "twitter" },
  { value: "Instagram", icon: "instagram" },
  { value: "GitHub", icon: "github" },
  { value: "YouTube", icon: "youtube" },
  { value: "Facebook", icon: "facebook" },
];

export default function SocialLinksAdmin() {
  const [links, setLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    platform: "",
    url: "",
    icon: "",
    order: 0,
    isVisible: true,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const res = await fetch("/api/social-links");
      const data = await res.json();
      setLinks(data);
    } catch (error) {
      console.error("Error fetching social links:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      const method = editingId ? "PUT" : "POST";
      const body = editingId ? { ...formData, id: editingId } : formData;

      const res = await fetch("/api/social-links", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setMessage(editingId ? "Link updated!" : "Link added!");
        setFormData({ platform: "", url: "", icon: "", order: 0, isVisible: true });
        setEditingId(null);
        fetchLinks();
      } else {
        setMessage("Error saving link");
      }
    } catch (error) {
      setMessage("Error saving link");
    }
  };

  const handleEdit = (link: SocialLink) => {
    setEditingId(link.id);
    setFormData({
      platform: link.platform,
      url: link.url,
      icon: link.icon,
      order: link.order,
      isVisible: link.isVisible,
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this link?")) return;

    try {
      const res = await fetch(`/api/social-links?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessage("Link deleted!");
        fetchLinks();
      }
    } catch (error) {
      setMessage("Error deleting link");
    }
  };

  const handlePlatformChange = (platform: string) => {
    const selected = platformOptions.find((p) => p.value === platform);
    setFormData({
      ...formData,
      platform,
      icon: selected?.icon || platform.toLowerCase(),
    });
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Social Links</h1>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${message.includes("Error") ? "bg-red-900/50 text-red-300" : "bg-green-900/50 text-green-300"}`}>
          {message}
        </div>
      )}

      {/* Add/Edit Form */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Edit Link" : "Add New Link"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Platform</label>
              <select
                value={formData.platform}
                onChange={(e) => handlePlatformChange(e.target.value)}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-violet-500"
              >
                <option value="">Select platform</option>
                {platformOptions.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.value}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">URL</label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-violet-500"
                placeholder="https://..."
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Order</label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-violet-500"
              />
            </div>
            <div className="flex items-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isVisible}
                  onChange={(e) => setFormData({ ...formData, isVisible: e.target.checked })}
                  className="w-5 h-5 rounded"
                />
                <span>Visible</span>
              </label>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-medium transition-colors"
            >
              {editingId ? "Update" : "Add"} Link
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormData({ platform: "", url: "", icon: "", order: 0, isVisible: true });
                }}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Links List */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium">Platform</th>
              <th className="px-6 py-3 text-left text-sm font-medium">URL</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Order</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Visible</th>
              <th className="px-6 py-3 text-right text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {links.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                  No social links yet. Add your first one above!
                </td>
              </tr>
            ) : (
              links.map((link) => (
                <tr key={link.id} className="hover:bg-gray-700/50">
                  <td className="px-6 py-4">{link.platform}</td>
                  <td className="px-6 py-4 text-gray-400 truncate max-w-xs">{link.url}</td>
                  <td className="px-6 py-4">{link.order}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${link.isVisible ? "bg-green-900/50 text-green-300" : "bg-gray-700 text-gray-400"}`}>
                      {link.isVisible ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleEdit(link)}
                      className="text-violet-400 hover:text-violet-300 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(link.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
