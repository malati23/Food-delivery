import { useState } from "react";
import { C, offers } from "../constants/data";

const s = {
  section: { padding: "2.5rem 2rem" },
  title:   { fontFamily: "serif", fontSize: 24, fontWeight: 700, marginBottom: "1.5rem" },
  grid:    { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 },
  card:    { background: "#fff", border: `0.5px solid ${C.border}`, borderRadius: 16, padding: "1.25rem", display: "flex", flexDirection: "column", gap: 8 },
  emoji:   { fontSize: 36 },
  code:    { fontWeight: 600, fontSize: 18, color: C.primary, letterSpacing: 1 },
  desc:    { fontSize: 14, color: C.text },
  expiry:  { fontSize: 12, color: C.muted },
};

export default function OffersPage() {
  const [copied, setCopied] = useState(null);

  function copy(code) {
    setCopied(code);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div style={s.section}>
      <h2 style={s.title}>Today's Offers</h2>
      <div style={s.grid}>
        {offers.map((o) => (
          <div key={o.code} style={s.card}>
            <div style={s.emoji}>{o.emoji}</div>
            <div style={s.code}>{o.code}</div>
            <div style={s.desc}>{o.desc}</div>
            <div style={s.expiry}>Valid till: {o.expiry}</div>
            <button
              onClick={() => copy(o.code)}
              style={{
                marginTop: 8,
                background: copied === o.code ? "#E1F5EE" : C.primaryLight,
                color:      copied === o.code ? "#0F6E56"  : C.primary,
                border: "none", borderRadius: 10, padding: "8px 0",
                cursor: "pointer", fontWeight: 500, fontSize: 13, fontFamily: "inherit",
              }}
            >
              {copied === o.code ? "✓ Copied!" : "Copy Code"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}