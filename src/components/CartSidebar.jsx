import { C } from "../constants/data";

const s = {
  overlay:    { position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 200 },
  sidebar:    (open) => ({
    position: "fixed", right: open ? 0 : -400, top: 0, bottom: 0, width: 360,
    background: "#fff", zIndex: 201, transition: "right 0.3s ease",
    display: "flex", flexDirection: "column", borderLeft: `0.5px solid ${C.border}`,
  }),
  header:     { padding: "1.25rem 1.5rem", borderBottom: `0.5px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" },
  title:      { fontFamily: "serif", fontSize: 20, fontWeight: 700 },
  closeBtn:   { background: "none", border: "none", fontSize: 22, cursor: "pointer", color: C.muted },
  itemsWrap:  { flex: 1, overflowY: "auto", padding: "1.25rem 1.5rem" },
  emptyCart:  { textAlign: "center", padding: "3rem 1rem", color: C.muted },
  cartItem:   { display: "flex", gap: 12, marginBottom: "1rem", paddingBottom: "1rem", borderBottom: `0.5px solid ${C.border}` },
  ciEmoji:    { fontSize: 28, background: C.surface, width: 44, height: 44, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  ciName:     { fontSize: 14, fontWeight: 500, marginBottom: 2 },
  ciPrice:    { fontSize: 13, color: C.muted },
  ciQty:      { display: "flex", alignItems: "center", gap: 8, marginTop: 6 },
  qtyBtn:     { background: C.primaryLight, color: C.primary, border: "none", width: 24, height: 24, borderRadius: 6, cursor: "pointer", fontSize: 16, fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "center" },
  qtyNum:     { fontSize: 14, fontWeight: 500, minWidth: 20, textAlign: "center" },
  footer:     { padding: "1.25rem 1.5rem", borderTop: `0.5px solid ${C.border}` },
  total:      { display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 500, marginBottom: "1rem" },
  checkoutBtn:{ width: "100%", background: C.primary, color: "#fff", border: "none", padding: 14, borderRadius: 12, fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" },
};

export default function CartSidebar({ open, onClose, cart, changeQty, checkout }) {
  const items = Object.values(cart).filter((i) => i.qty > 0);
  const total = items.reduce((a, i) => a + i.price * i.qty, 0);

  return (
    <>
      {open && <div style={s.overlay} onClick={onClose} />}
      <div style={s.sidebar(open)}>
        <div style={s.header}>
          <h3 style={s.title}>Your Cart</h3>
          <button style={s.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div style={s.itemsWrap}>
          {items.length === 0 ? (
            <div style={s.emptyCart}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
              <p>Your cart is empty</p>
              <p style={{ fontSize: 13, marginTop: 6, color: C.muted }}>Add some delicious items!</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} style={s.cartItem}>
                <div style={s.ciEmoji}>{item.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={s.ciName}>{item.name}</div>
                  <div style={s.ciPrice}>₹{item.price} each</div>
                  <div style={s.ciQty}>
                    <button style={s.qtyBtn} onClick={() => changeQty(item.id, -1)}>−</button>
                    <span style={s.qtyNum}>{item.qty}</span>
                    <button style={s.qtyBtn} onClick={() => changeQty(item.id, +1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div style={s.footer}>
            <div style={s.total}>
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button style={s.checkoutBtn} onClick={checkout}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}