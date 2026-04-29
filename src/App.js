import { useState } from "react";
import { C } from "./constants/data";

// Components
import Navbar      from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";
import Toast       from "./components/Toast";

// Pages
import HomePage        from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import OffersPage      from "./pages/OffersPage";
import TrackOrderPage  from "./pages/TrackOrderPage";
import SignInPage      from "./pages/SignInPage";
import SignUpPage      from "./pages/SignUpPage";

export default function App() {
  const [page, setPage]             = useState("home");
  const [cart, setCart]             = useState({});
  const [cartOpen, setCartOpen]     = useState(false);
  const [toast, setToast]           = useState(null);
  const [toastTimer, setToastTimer] = useState(null);
  const [user, setUser]             = useState(null);

  const cartItems = Object.values(cart).filter((i) => i.qty > 0);
  const cartCount = cartItems.reduce((a, i) => a + i.qty, 0);

  function showToast(msg) {
    setToast(msg);
    if (toastTimer) clearTimeout(toastTimer);
    const t = setTimeout(() => setToast(null), 2500);
    setToastTimer(t);
  }

  function changeQty(id, delta) {
    setCart((prev) => {
      const qty = (prev[id]?.qty || 0) + delta;
      if (qty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: { ...prev[id], qty } };
    });
  }

  function checkout() {
    setCart({});
    setCartOpen(false);
    showToast("🎉 Order placed successfully!");
  }

  function signOut() {
    setUser(null);
    setPage("home");
    showToast("👋 Signed out successfully!");
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: C.bg, color: C.text, minHeight: "100vh" }}>
      <Navbar
        page={page}
        setPage={setPage}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        user={user}
        onSignOut={signOut}
      />

      {page === "home"        && <HomePage cart={cart} setCart={setCart} showToast={showToast} />}
      {page === "restaurants" && <RestaurantsPage />}
      {page === "offers"      && <OffersPage />}
      {page === "track-order" && <TrackOrderPage />}
      {page === "signin"      && <SignInPage setPage={setPage} setUser={setUser} />}
      {page === "signup"      && <SignUpPage setPage={setPage} setUser={setUser} />}

      <CartSidebar
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        changeQty={changeQty}
        checkout={checkout}
      />

      <Toast msg={toast} />
    </div>
  );
}