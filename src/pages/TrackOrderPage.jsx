import { C } from "../constants/data";

const steps = [
  { label: "Order Placed",         emoji: "✅", done: true  },
  { label: "Restaurant Accepted",  emoji: "👨‍🍳", done: true  },
  { label: "Being Prepared",       emoji: "🍳", done: true  },
  { label: "Out for Delivery",     emoji: "🛵", done: false },
  { label: "Delivered",            emoji: "🏠", done: false },
];

const s = {
  section: { padding: "2.5rem 2rem" },
  title:   { fontFamily: "serif", fontSize: 24, fontWeight: 700, marginBottom: "1.5rem" },
  card:    { background: "#fff", border: `0.5px solid ${C.border}`, borderRadius: 20, padding: "2rem", maxWidth: 480, margin: "0 auto" },
  topInfo: { textAlign: "center", marginBottom: "2rem" },
  orderId: { fontWeight: 600, fontSize: 16 },
  eta:     { color: C.muted, fontSize: 13, marginTop: 4 },
  row:     { display: "flex", alignItems: "flex-start", gap: 16 },
  col:     { display: "flex", flexDirection: "column", alignItems: "center" },
  dot:     (done) => ({
    width: 40, height: 40, borderRadius: "50%",
    background: done ? C.primary : C.surface,
    border: `2px solid ${done ? C.primary : C.border}`,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 18, flexShrink: 0,
  }),
  line:    (done) => ({ width: 2, height: 32, background: done ? C.primary : C.border }),
  label:   (done) => ({ paddingTop: 10, fontSize: 14, fontWeight: done ? 500 : 400, color: done ? C.text : C.muted }),
};

export default function TrackOrderPage() {
  return (
    <div style={s.section}>
      <h2 style={s.title}>Track Your Order</h2>
      <div style={s.card}>
        <div style={s.topInfo}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>🛵</div>
          <div style={s.orderId}>Order #FL2041</div>
          <div style={s.eta}>Estimated delivery: 12 mins</div>
        </div>

        {steps.map((step, i) => (
          <div key={i} style={s.row}>
            <div style={s.col}>
              <div style={s.dot(step.done)}>{step.emoji}</div>
              {i < steps.length - 1 && <div style={s.line(step.done)} />}
            </div>
            <div style={s.label(step.done)}>{step.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}