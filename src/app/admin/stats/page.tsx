"use client";

import { useState, useEffect } from "react";

interface Stat {
  id: number;
  label: string;
  value: string;
  order: number;
  isVisible: boolean;
}

export default function StatsAdmin() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    label: "",
    value: "",
    order: 0,
    isVisible: true,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/stats");
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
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

      const res = await fetch("/api/stats", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setMessage(editingId ? "Stat updated!" : "Stat added!");
        setFormData({ label: "", value: "", order: 0, isVisible: true });
        setEditingId(null);
        fetchStats();
      } else {
        setMessage("Error saving stat");
      }
    } catch (error) {
      setMessage("Error saving stat");
    }
  };

  const handleEdit = (stat: Stat) => {
    setEditingId(stat.id);
    setFormData({
      label: stat.label,
      value: stat.value,
      order: stat.order,
      isVisible: stat.isVisible,
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this stat?")) return;

    try {
      const res = await fetch(`/api/stats?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessage("Stat deleted!");
        fetchStats();
      }
    } catch (error) {
      setMessage("Error deleting stat");
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Stats</h1>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${message.includes("Error") ? "bg-red-900/50 text-red-300" : "bg-green-900/50 text-green-300"}`}>
          {message}
        </div>
      )}

      {/* Add/Edit Form */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Edit Stat" : "Add New Stat"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Label</label>
              <input
                type="text"
                value={formData.label}
                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-violet-500"
                placeholder="e.g., Years Experience"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Value</label>
              <input
                type="text"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-violet-500"
                placeholder="e.g., 8+"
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
            <div className="flex items-center pt-6">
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
              {editingId ? "Update" : "Add"} Stat
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormData({ label: "", value: "", order: 0, isVisible: true });
                }}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Stats List */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium">Value</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Label</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Order</th>
              <th className="px-6 py-3 text-left text-sm font-medium">Visible</th>
              <th className="px-6 py-3 text-right text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {stats.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                  No stats yet. Add your first one above!
                </td>
              </tr>
            ) : (
              stats.map((stat) => (
                <tr key={stat.id} className="hover:bg-gray-700/50">
                  <td className="px-6 py-4 text-2xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                    {stat.value}
                  </td>
                  <td className="px-6 py-4">{stat.label}</td>
                  <td className="px-6 py-4">{stat.order}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${stat.isVisible ? "bg-green-900/50 text-green-300" : "bg-gray-700 text-gray-400"}`}>
                      {stat.isVisible ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleEdit(stat)}
                      className="text-violet-400 hover:text-violet-300 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(stat.id)}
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