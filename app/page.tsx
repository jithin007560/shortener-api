"use client";
import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleShorten() {
    setError("");
    setShortUrl("");
    if (!url.startsWith("http")) {
      setError("Please enter a valid URL starting with http");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    setLoading(false);
    if (data.short_url) {
      setShortUrl(`${window.location.origin}${data.short_url}`);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main style={{ maxWidth: 480, margin: "4rem auto", padding: "0 1rem", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8, color: "#fff" }}>URL Shortener</h1>
      <p style={{ color: "#aaa", marginBottom: 24 }}>Paste a long URL and get a short one instantly</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="https://your-long-url.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{ flex: 1, padding: "10px 14px", borderRadius: 8, border: "1px solid #444", fontSize: 14, background: "#1a1a1a", color: "#fff" }}
        />
        <button
          onClick={handleShorten}
          style={{ padding: "10px 20px", borderRadius: 8, background: "#fff", color: "#000", border: "none", fontSize: 14, cursor: "pointer", fontWeight: 600 }}
        >
          {loading ? "..." : "Shorten"}
        </button>
      </div>

      {error && <p style={{ color: "#f87171", fontSize: 13 }}>{error}</p>}

      {shortUrl && (
        <div style={{ background: "#1a1a1a", border: "1px solid #444", borderRadius: 10, padding: "1rem 1.25rem" }}>
          <p style={{ fontSize: 12, color: "#aaa", margin: "0 0 6px" }}>Your short URL</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ fontSize: 14, wordBreak: "break-all", color: "#fff" }}>{shortUrl}</span>
            <button
              onClick={handleCopy}
              style={{ padding: "6px 14px", borderRadius: 6, border: "1px solid #444", background: "#333", color: "#fff", fontSize: 13, cursor: "pointer", whiteSpace: "nowrap" }}
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}