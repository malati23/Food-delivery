import { C } from "../constants/data";

const s = {
  card:     { background: "#fff", border: `0.5px solid ${C.border}`, borderRadius: 16, overflow: "hidden", cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s" },
  img:      { height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, background: C.surface },
  info:     { padding: "12px 14px" },
  name:     { fontSize: 15, fontWeight: 500, marginBottom: 4 },
  meta:     { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  rest:     { fontSize: 12, color: C.muted },
  rating:   { fontSize: 12, color: C.tagText, background: C.tagBg, padding: "2px 7px", borderRadius: 10 },
  footer:   { display: "flex", alignItems: "center", justifyContent: "space-between" },
  price:    { fontSize: 16, fontWeight: 500 },
  time:     { fontSize: 11, color: C.muted },
  addBtn:   {
    background: C.primary, color: "#fff", border: "none",
    width: 30, height: 30, borderRadius: "50%",
    fontSize: 20, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "inherit", lineHeight: 1,
  },
};

export default function FoodCard({ food, onAdd }) {
  return (
    <div style={s.card}>
      <div style={s.img}>{food.emoji}</div>
      <div style={s.info}>
        <div style={s.name}>{food.name}</div>
        <div style={s.meta}>
          <span style={s.rest}>{food.rest}</span>
          <span style={s.rating}>⭐ {food.rating}</span>
        </div>
        <div style={s.footer}>
          <div>
            <div style={s.price}>₹{food.price}</div>
            <div style={s.time}>⏱ {food.time}</div>
          </div>
          <button style={s.addBtn} onClick={() => onAdd(food.id)}>+</button>
        </div>
      </div>
    </div>
  );
}