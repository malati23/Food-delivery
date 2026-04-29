import { useState } from "react";
import { C, foods, categories } from "../constants/data";
import FoodCard from "../components/FoodCard";

const s = {
  hero:        { background: "linear-gradient(135deg,#FAECE7 0%,#FFF8F2 60%,#FAC775 100%)", padding: "4rem 2rem", display: "flex", gap: "3rem", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" },
  heroText:    { flex: 1, minWidth: 280, maxWidth: 480 },
  heroTag:     { display: "inline-block", background: C.tagBg, color: C.tagText, fontSize: 12, fontWeight: 500, padding: "4px 12px", borderRadius: 20, marginBottom: "1rem" },
  heroH1:      { fontFamily: "serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 900, lineHeight: 1.1, marginBottom: "1rem" },
  heroP:       { fontSize: 15, color: C.muted, lineHeight: 1.7, marginBottom: "1.5rem", fontWeight: 300 },
  searchBar:   { display: "flex", alignItems: "center", background: "#fff", border: `0.5px solid ${C.border}`, borderRadius: 28, padding: "10px 16px", gap: 8, maxWidth: 380 },
  searchInput: { border: "none", outline: "none", fontSize: 14, color: C.text, background: "none", flex: 1, fontFamily: "inherit" },
  searchBtn:   { background: C.primary, color: "#fff", border: "none", borderRadius: 20, padding: "6px 16px", cursor: "pointer", fontSize: 13, fontFamily: "inherit" },
  heroImg:     { width: 200, height: 200, borderRadius: "50%", background: "linear-gradient(135deg,#F0997B,#D85A30)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, flexShrink: 0 },
  section:     { padding: "2.5rem 2rem" },
  sectionTitle:{ fontFamily: "serif", fontSize: 24, fontWeight: 700, marginBottom: "1.5rem" },
  cats:        { display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 },
  cat:         { display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", flexShrink: 0 },
  catIcon:     (a) => ({ width: 64, height: 64, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, background: a ? C.primaryLight : C.surface, border: a ? `1px solid ${C.primary}` : `0.5px solid ${C.border}`, transition: "all 0.2s" }),
  catLabel:    (a) => ({ fontSize: 12, color: a ? C.primary : C.muted, fontWeight: a ? 500 : 400 }),
  promo:       { margin: "0 2rem 2.5rem", background: "linear-gradient(120deg,#D85A30,#993C1D)", borderRadius: 20, padding: "1.5rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff", gap: 16, flexWrap: "wrap" },
  promoH3:     { fontFamily: "serif", fontSize: 22, fontWeight: 700, marginBottom: 4 },
  promoP:      { fontSize: 13, opacity: 0.85, fontWeight: 300 },
  promoBtn:    { background: "#fff", color: C.primary, border: "none", padding: "10px 22px", borderRadius: 20, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", fontSize: 13, whiteSpace: "nowrap" },
  badgeNew:    { display: "inline-block", background: "#E1F5EE", color: "#0F6E56", fontSize: 11, padding: "2px 8px", borderRadius: 10, marginLeft: 6, fontWeight: 500 },
  foodGrid:    { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16 },
};

export default function HomePage({ cart, setCart, showToast }) {
  const [activeCat, setActiveCat] = useState("all");
  const filtered = activeCat === "all" ? foods : foods.filter((f) => f.cat === activeCat);

  function addToCart(id) {
    const food = foods.find((f) => f.id === id);
    setCart((prev) => ({ ...prev, [id]: { ...food, qty: (prev[id]?.qty || 0) + 1 } }));
    showToast(`${food.emoji} ${food.name} added to cart!`);
  }

  return (
    <>
      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroText}>
          <span style={s.heroTag}>🔥 Free delivery on first order</span>
          <h1 style={s.heroH1}>
            Order food you <span style={{ color: C.primary }}>love</span>,<br />delivered fast
          </h1>
          <p style={s.heroP}>
            From local favourites to trending bites — fresh meals at your door in 30 minutes or less.
          </p>
          <div style={s.searchBar}>
            <span>📍</span>
            <input style={s.searchInput} placeholder="Enter your delivery address..." />
            <button style={s.searchBtn}>Search</button>
          </div>
        </div>
        <div style={s.heroImg}>🍕</div>
      </section>

      {/* CATEGORIES */}
      <section style={s.section}>
        <h2 style={s.sectionTitle}>Browse Categories</h2>
        <div style={s.cats}>
          {categories.map((c) => (
            <div key={c.key} style={s.cat} onClick={() => setActiveCat(c.key)}>
              <div style={s.catIcon(activeCat === c.key)}>{c.emoji}</div>
              <span style={s.catLabel(activeCat === c.key)}>{c.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROMO BANNER */}
      <div style={s.promo}>
        <div>
          <h3 style={s.promoH3}>Weekend Special 🎉</h3>
          <p style={s.promoP}>Get 20% off all orders above ₹499. Use code FEAST20</p>
        </div>
        <span style={{ fontSize: 52 }}>🌶️</span>
        <button style={s.promoBtn}>Claim Offer</button>
      </div>

      {/* FOOD GRID */}
      <section style={s.section}>
        <h2 style={s.sectionTitle}>
          Popular Near You <span style={s.badgeNew}>Fresh</span>
        </h2>
        <div style={s.foodGrid}>
          {filtered.map((food) => (
            <FoodCard key={food.id} food={food} onAdd={addToCart} />
          ))}
        </div>
      </section>
    </>
  );
}