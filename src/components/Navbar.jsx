import { C } from "../constants/data";

const s = {
  nav: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "1rem 2rem", background: C.bg, borderBottom: `0.5px solid ${C.border}`,
    position: "sticky", top: 0, zIndex: 100,
  },
  logo:     { fontFamily: "serif", fontSize: 22, color: C.primary, fontWeight: 900, cursor: "pointer" },
  navLinks: { display: "flex", gap: "1.5rem", listStyle: "none", margin: 0, padding: 0 },
  navRight: { display: "flex", alignItems: "center", gap: 12 },
  btnGhost: {
    background: "none", border: `0.5px solid ${C.border}`, padding: "8px 18px",
    borderRadius: 20, fontSize: 13, cursor: "pointer", color: C.text, fontFamily: "inherit",
  },
  btnFill: {
    background: C.primary, border: `0.5px solid ${C.primary}`, padding: "8px 18px",
    borderRadius: 20, fontSize: 13, cursor: "pointer", color: "#fff", fontFamily: "inherit",
  },
  cartBtn: {
    position: "relative", background: C.primaryLight, border: "none", padding: "8px 16px",
    borderRadius: 20, cursor: "pointer", fontSize: 13, color: C.primary,
    fontWeight: 500, fontFamily: "inherit",
  },
  cartCount: {
    position: "absolute", top: -4, right: -4, background: C.primary, color: "#fff",
    borderRadius: "50%", width: 18, height: 18, fontSize: 10,
    display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 500,
  },
};

const links = [
  { label: "Home",        key: "home"        },
  { label: "Restaurants", key: "restaurants" },
  { label: "Offers",      key: "offers"      },
  { label: "Track Order", key: "track-order" },
];

export default function Navbar({ page, setPage, cartCount, onCartOpen, user, onSignOut }) {
  return (
    <nav style={s.nav}>
      <div style={s.logo} onClick={() => setPage("home")}>
        Feast<span style={{ color: C.text }}>ly</span>
      </div>

      <ul style={s.navLinks}>
        {links.map((l) => (
          <li
            key={l.key}
            onClick={() => setPage(l.key)}
            style={{
              fontSize: 14, cursor: "pointer", transition: "color 0.2s",
              color: page === l.key ? C.primary : C.muted,
              fontWeight: page === l.key ? 500 : 400,
            }}
          >
            {l.label}
          </li>
        ))}
      </ul>

      <div style={s.navRight}>
        {user ? (
          <>
            <span style={{ fontSize: 13, color: C.muted }}>
              Hi, <b style={{ color: C.text }}>{user.name}</b>
            </span>
            <button style={s.btnGhost} onClick={onSignOut}>Sign Out</button>
          </>
        ) : (
          <>
            <button style={s.btnGhost} onClick={() => setPage("signin")}>Sign In</button>
            <button style={s.btnFill}  onClick={() => setPage("signup")}>Sign Up</button>
          </>
        )}
        <button style={s.cartBtn} onClick={onCartOpen}>
          🛒 Cart
          <span style={s.cartCount}>{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}