"use client";
import { useEffect, useState } from "react";

export default function SeoAdminPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    slug: "",
    seoTitle: "",
    seoDescription: "",
    seoKeywords: "",
    seoImage: "",
    canonical: "",
  });

  const token = typeof window !== "undefined" ? document.cookie.split("; ").find(c => c.startsWith("admin="))?.split("=")[1] : "";

  const headers = { "Content-Type": "application/json", "x-admin-token": token || "" };

  const loadAll = async () => {
    const res = await fetch("/api/seo", { cache: "no-store" });
    const data = await res.json();
    if (data.success) setItems(data.items);
  };

  const loadOne = async (slug) => {
    const res = await fetch(`/api/seo/${slug}`);
    const data = await res.json();
    if (data?.item) {
      setForm({
        slug: data.item.slug,
        seoTitle: data.item.seoTitle,
        seoDescription: data.item.seoDescription,
        seoKeywords: (data.item.seoKeywords || []).join(", "),
        seoImage: data.item.seoImage || "",
        canonical: data.item.canonical || "",
      });
    }
  };

  const save = async () => {
    const res = await fetch("/api/seo", {
      method: "POST",
      headers,
      body: JSON.stringify(form),
    });
    if (res.ok) { await loadAll(); alert("Saved"); }
    else alert("Save failed");
  };

  const del = async (slug) => {
    if (!confirm(`Delete SEO for "${slug}"?`)) return;
    const res = await fetch(`/api/seo/${slug}`, { method: "DELETE", headers });
    if (res.ok) { await loadAll(); alert("Deleted"); }
    else alert("Delete failed");
  };

  useEffect(() => { loadAll(); }, []);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-bold">SEO Dashboard</h1>

      {/* Editor */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border rounded p-4 space-y-3">
          <h2 className="font-semibold">Create / Edit</h2>

          <input className="w-full border p-2 rounded" placeholder="slug (e.g. baleno)" value={form.slug}
            onChange={e => setForm({ ...form, slug: e.target.value })} />

          <input className="w-full border p-2 rounded" placeholder="SEO Title" value={form.seoTitle}
            onChange={e => setForm({ ...form, seoTitle: e.target.value })} />

          <textarea className="w-full border p-2 rounded" rows={4} placeholder="SEO Description" value={form.seoDescription}
            onChange={e => setForm({ ...form, seoDescription: e.target.value })} />

          <input className="w-full border p-2 rounded" placeholder="Keywords (comma separated)" value={form.seoKeywords}
            onChange={e => setForm({ ...form, seoKeywords: e.target.value })} />

          <input className="w-full border p-2 rounded" placeholder="OG/Twitter Image URL" value={form.seoImage}
            onChange={e => setForm({ ...form, seoImage: e.target.value })} />

          <input className="w-full border p-2 rounded" placeholder="Canonical URL (optional)" value={form.canonical}
            onChange={e => setForm({ ...form, canonical: e.target.value })} />

          <button onClick={save} className="bg-black text-white px-4 py-2 rounded">Save</button>
        </div>

        {/* List */}
        <div className="border rounded p-4">
          <h2 className="font-semibold mb-3">Pages</h2>
          <div className="space-y-2 max-h-[460px] overflow-auto">
            {items.map(it => (
              <div key={it._id} className="flex items-center justify-between border p-2 rounded">
                <div>
                  <div className="font-medium">{it.slug}</div>
                  <div className="text-xs text-gray-500 line-clamp-1">{it.seoTitle}</div>
                </div>
                <div className="space-x-2">
                  <button className="px-3 py-1 border rounded" onClick={() => loadOne(it.slug)}>Edit</button>
                  <button className="px-3 py-1 border rounded text-red-600" onClick={() => del(it.slug)}>Delete</button>
                </div>
              </div>
            ))}
            {!items?.length && <div className="text-sm text-gray-500">No entries yet.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
