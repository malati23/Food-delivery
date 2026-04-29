import { useState } from "react";
import { C } from "../constants/data";

const s = {
  wrap:    { minHeight: "calc(100vh - 65px)", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#FAECE7 0%,#FFF8F2 100%)", padding: "2rem" },
  card:    { background: "#fff", border: `0.5px solid ${C.border}`, borderRadius: 20, padding: "2.5rem", width: "100%", maxWidth: 400, display: "flex", flexDirection: "column" },
  logo:    { fontFamily: "serif", fontSize: 28, color: C.primary, fontWeight: 900, marginBottom: "1.5rem" },
  heading: { fontSize: 22, fontWeight: 700, marginBottom: "0.25rem" },
  subtext: { color: C.muted, fontSize: 14, marginBottom: "1.5rem" },
  label:   { fontSize: 13, color: C.muted, marginBottom: 4, marginTop: 12 },
  input:   { border: `0.5px solid ${C.border}`, borderRadius: 10, padding: "10px 14px", fontSize: 14, outline: "none", fontFamily: "inherit", color: C.text, width: "100%", boxSizing: "border-box" },
  btn:     { marginTop: "1.5rem", background: C.primary, color: "#fff", border: "none", padding: "12px 0", borderRadius: 12, fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", width: "100%" },
  error:   { background: "#FCEBEB", color: "#A32D2D", border: "0.5px solid #F09595", borderRadius: 10, padding: "10px 14px", fontSize: 13, marginBottom: 8 },
  linkRow: { textAlign: "center", fontSize: 13, color: C.muted, marginTop: "1rem" },
  link:    { color: C.primary, cursor: "pointer", fontWeight: 500 },
};

export default function SignUpPage({ setPage, setUser }) {
  const [form, setForm]   = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  function handleSignUp() {
    if (!form.name || !form.email || !form.password || !form.confirm) { setError("Please fill in all fields."); return; }
    if (!form.email.includes("@"))       { setError("Enter a valid email."); return; }
    if (form.password.length < 6)        { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm)  { setError("Passwords do not match."); return; }
    setUser({ name: form.name, email: form.email });
    setPage("home");
  }

  return (
    <div style={s.wrap}>
      <div style={s.card}>
        <div style={s.logo}>Feast<span style={{ color: C.text }}>ly</span></div>
        <h2 style={s.heading}>Create account</h2>
        <p style={s.subtext}>Join Feástly and start ordering!</p>

        {error && <div style={s.error}>{error}</div>}

        <label style={s.label}>Full Name</label>
        <input style={s.input} type="text" placeholder="John Doe"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <label style={s.label}>Email</label>
        <input style={s.input} type="email" placeholder="you@example.com"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <label style={s.label}>Password</label>
        <input style={s.input} type="password" placeholder="••••••••"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <label style={s.label}>Confirm Password</label>
        <input style={s.input} type="password" placeholder="••••••••"
          value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />

        <button style={s.btn} onClick={handleSignUp}>Create Account</button>

        <p style={s.linkRow}>
          Already have an account?{" "}
          <span style={s.link} onClick={() => setPage("signin")}>Sign In</span>
        </p>
      </div>
    </div>
  );
}