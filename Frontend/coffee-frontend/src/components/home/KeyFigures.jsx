import { motion } from "framer-motion";

const items = [
  { label: "Export Experience", value: "10+ Years" },
  { label: "Lots Per Season", value: "50+ Lots" },
  { label: "Traceability", value: "Farm to Export" },
  { label: "Destinations", value: "Global" },
];

export default function KeyFigures() {
  return (
    <section style={{ padding: "50px 20px", background: "#0b0b10" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ color: "white", margin: 0, fontSize: 22 }}>Key Figures</h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginTop: 10, maxWidth: 650 }}>
          Replace these placeholders with real numbers once you confirm the company statistics.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14, marginTop: 18 }}>
          {items.map((it) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              style={{
                padding: 18,
                borderRadius: 14,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 13 }}>{it.label}</div>
              <div style={{ color: "white", marginTop: 8, fontSize: 20, fontWeight: 800 }}>{it.value}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
