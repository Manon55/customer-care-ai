"use client";

import { useState, useEffect, useRef } from "react";
import type { ContentItem } from "@/app/lib/types";

type FormData = {
  type: "research" | "trend";
  title: string;
  summary: string;
  link: string;
  tag: string;
};

const emptyForm: FormData = { type: "research", title: "", summary: "", link: "", tag: "" };

export default function AdminPage() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [cronLoading, setCronLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/content").then((r) => r.json()).then(setItems);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title) return;
    setLoading(true);
    setMessage("");

    let pdfUrl: string | undefined;

    if (file) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (res.ok) {
        const data = await res.json();
        pdfUrl = data.url;
      } else {
        const err = await res.json();
        setMessage(`PDF upload failed: ${err.error}`);
        setLoading(false);
        return;
      }
    }

    const res = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, pdfUrl }),
    });

    if (res.ok) {
      const newItem = await res.json();
      setItems((prev) => [newItem, ...prev]);
      setForm(emptyForm);
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      setMessage("Added successfully!");
    } else {
      setMessage("Something went wrong.");
    }
    setLoading(false);
  }

  async function handleDelete(id: string) {
    await fetch("/api/content", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  async function runCron() {
    setCronLoading(true);
    setMessage("");
    const res = await fetch("/api/cron/research");
    const data = await res.json();
    if (res.ok) {
      setMessage(`AI found ${data.added} new item(s).`);
      const updated = await fetch("/api/content").then((r) => r.json());
      setItems(updated);
    } else {
      setMessage(`Error: ${data.error}`);
    }
    setCronLoading(false);
  }

  const inputStyle = {
    width: "100%",
    background: "rgba(13,27,46,0.9)",
    border: "1px solid rgba(45,232,176,0.2)",
    borderRadius: "10px",
    padding: "10px 14px",
    color: "#e8f0fe",
    fontSize: "14px",
    outline: "none",
  } as React.CSSProperties;

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    color: "#7a90b0",
    marginBottom: "6px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#060d1a", padding: "40px 24px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <a href="/" style={{ color: "#2de8b0", fontSize: "13px", textDecoration: "none" }}>
            ← Back to site
          </a>
          <h1 style={{ color: "#e8f0fe", fontSize: "28px", fontWeight: 700, marginTop: "16px", fontFamily: "Georgia, serif" }}>
            Content Manager
          </h1>
          <p style={{ color: "#7a90b0", fontSize: "14px", marginTop: "6px" }}>
            Add research, reports, or trends. Paste a URL or upload a PDF.
          </p>
        </div>

        {/* AI fetch button */}
        <div style={{
          background: "rgba(13,27,46,0.8)",
          border: "1px solid rgba(45,232,176,0.15)",
          borderRadius: "16px",
          padding: "20px 24px",
          marginBottom: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}>
          <div>
            <p style={{ color: "#e8f0fe", fontSize: "14px", fontWeight: 600 }}>
              AI Research Finder
            </p>
            <p style={{ color: "#7a90b0", fontSize: "13px", marginTop: "2px" }}>
              Let Claude search for the latest research automatically. Runs daily at 7am.
            </p>
          </div>
          <button
            onClick={runCron}
            disabled={cronLoading}
            style={{
              background: cronLoading ? "rgba(45,232,176,0.3)" : "#2de8b0",
              color: "#060d1a",
              border: "none",
              borderRadius: "999px",
              padding: "10px 20px",
              fontWeight: 700,
              fontSize: "13px",
              cursor: cronLoading ? "not-allowed" : "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {cronLoading ? "Searching…" : "Run now"}
          </button>
        </div>

        {/* Add form */}
        <form onSubmit={handleSubmit} style={{
          background: "rgba(13,27,46,0.8)",
          border: "1px solid rgba(45,232,176,0.12)",
          borderRadius: "16px",
          padding: "28px",
          marginBottom: "32px",
        }}>
          <h2 style={{ color: "#e8f0fe", fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>
            Add item manually
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div>
              <label style={labelStyle}>Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as "research" | "trend" })}
                style={inputStyle}
              >
                <option value="research">Research / Report</option>
                <option value="trend">Trend / News</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Source / Publisher</label>
              <input
                type="text"
                placeholder="e.g. Gartner, McKinsey"
                value={form.tag}
                onChange={(e) => setForm({ ...form, tag: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Title *</label>
            <input
              type="text"
              placeholder="Report or article title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={labelStyle}>Summary</label>
            <textarea
              placeholder="Key finding or summary (1-2 sentences)"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
            <div>
              <label style={labelStyle}>URL (optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>PDF upload (optional)</label>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                style={{ ...inputStyle, padding: "8px 14px", cursor: "pointer" }}
              />
            </div>
          </div>

          {message && (
            <p style={{
              color: message.startsWith("Error") || message.includes("failed") ? "#f87171" : "#2de8b0",
              fontSize: "13px",
              marginBottom: "12px",
            }}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? "rgba(45,232,176,0.3)" : "#2de8b0",
              color: "#060d1a",
              border: "none",
              borderRadius: "999px",
              padding: "11px 24px",
              fontWeight: 700,
              fontSize: "14px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Adding…" : "Add to site"}
          </button>
        </form>

        {/* Current items */}
        <h2 style={{ color: "#e8f0fe", fontSize: "16px", fontWeight: 600, marginBottom: "16px" }}>
          Dynamic items ({items.length})
        </h2>
        {items.length === 0 && (
          <p style={{ color: "#7a90b0", fontSize: "14px" }}>No items yet. Add one above or run the AI finder.</p>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {items.map((item) => (
            <div key={item.id} style={{
              background: "rgba(13,27,46,0.7)",
              border: "1px solid rgba(45,232,176,0.08)",
              borderRadius: "12px",
              padding: "16px 20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "16px",
            }}>
              <div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "4px" }}>
                  <span style={{
                    fontSize: "11px",
                    color: "#2de8b0",
                    background: "rgba(45,232,176,0.1)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}>{item.tag}</span>
                  <span style={{ fontSize: "11px", color: "#7a90b0" }}>
                    {item.source === "ai" ? "🤖 AI" : "👤 You"} · {item.date}
                  </span>
                </div>
                <p style={{ color: "#e8f0fe", fontSize: "14px", fontWeight: 500 }}>{item.title}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer"
                    style={{ color: "#7a90b0", fontSize: "12px", textDecoration: "none" }}>
                    {item.link.slice(0, 60)}{item.link.length > 60 ? "…" : ""}
                  </a>
                )}
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                style={{
                  background: "none",
                  border: "1px solid rgba(248,113,113,0.3)",
                  color: "#f87171",
                  borderRadius: "8px",
                  padding: "4px 10px",
                  fontSize: "12px",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
