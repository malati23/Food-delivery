import { C } from "../constants/data";

export default function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24,
      background: C.text, color: "#fff",
      padding: "12px 20px", borderRadius: 12,
      fontSize: 14, zIndex: 999,
      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
    }}>
      {msg}
    </div>
  );
}