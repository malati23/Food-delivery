import React from "react";
import { styles } from "../styles/styles";

function Categories({ categories, activeCat, setActiveCat }) {
  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>Browse Categories</h2>

      <div style={styles.cats}>
        {categories.map((c) => (
          <div
            key={c.key}
            style={styles.cat(activeCat === c.key)}
            onClick={() => setActiveCat(c.key)}
          >
            <div style={styles.catIcon(activeCat === c.key)}>
              {c.emoji}
            </div>
            <span style={styles.catLabel(activeCat === c.key)}>
              {c.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;