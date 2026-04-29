import { C, restaurants } from "../constants/data";

const s = {
  section:  { padding: "2.5rem 2rem" },
  title:    { fontFamily: "serif", fontSize: 24, fontWeight: 700, marginBottom: "1.5rem" },
  grid:     { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 },
  card:     { background: "#fff", border: `0.5px solid ${C.border}`, borderRadius: 16, overflow: "hidden", cursor: "pointer", transition: "transform 0.2s" },
  cardImg:  { height: 120, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60, background: C.surface },
  cardInfo: { padding: "12px 14px" },
  cardName: { fontSize: 15, fontWeight: 500, marginBottom: 4 },
  cardMeta: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 },
  cuisine:  { fontSize: 12, color: C.muted },
  rating:   { fontSize: 12, color: C.tagText, background: C.tagBg, padding: "2px 7px", borderRadius: 10 },
  details:  { display: "flex", gap: 12, fontSize: 12, color: C.muted },
};

export default function RestaurantsPage() {
  return (
    <div style={s.section}>
      <h2 style={s.title}>All Restaurants</h2>
      <div style={s.grid}>
        {restaurants.map((r) => (
          <div key={r.name} style={s.card}>
            <div style={s.cardImg}>{r.emoji}</div>
            <div style={s.cardInfo}>
              <div style={s.cardName}>{r.name}</div>
              <div style={s.cardMeta}>
                <span style={s.cuisine}>{r.cuisine}</span>
                <span style={s.rating}>⭐ {r.rating}</span>
              </div>
              <div style={s.details}>
                <span>⏱ {r.time}</span>
                <span>Min. ₹{r.min}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}