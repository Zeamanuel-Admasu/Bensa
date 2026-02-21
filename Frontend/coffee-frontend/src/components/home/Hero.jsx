import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      style={{
        padding: "90px 20px 60px",
        background: "radial-gradient(1200px 600px at 20% 10%, rgba(255,245,210,0.12), transparent 60%), linear-gradient(180deg, #07070a, #0b0b10)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ color: "rgba(255,255,255,0.75)", marginBottom: 14 }}
        >
          Ethiopian Coffee Export • Traceable Lots • Quality Focused
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            color: "white",
            fontSize: "clamp(34px, 5vw, 56px)",
            lineHeight: 1.05,
            letterSpacing: "-0.5px",
            margin: 0,
          }}
        >
          Specialty Ethiopian Coffee <br /> for Global Buyers
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          style={{
            color: "rgba(255,255,255,0.78)",
            marginTop: 16,
            maxWidth: 640,
            fontSize: 16,
            lineHeight: 1.6,
          }}
        >
          Export-ready lots, clear documentation, and consistent quality control — built for roasters and importers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}
        >
          <a
            href="/contact"
            style={{
              background: "rgba(255, 245, 210, 0.95)",
              color: "#0b0b0d",
              padding: "12px 16px",
              borderRadius: 12,
              textDecoration: "none",
              fontWeight: 800,
            }}
          >
            Request a Quote
          </a>
          <a
            href="/coffees"
            style={{
              border: "1px solid rgba(255,255,255,0.18)",
              color: "rgba(255,255,255,0.9)",
              padding: "12px 16px",
              borderRadius: 12,
              textDecoration: "none",
              fontWeight: 700,
              background: "rgba(255,255,255,0.04)",
            }}
          >
            View Coffees
          </a>
        </motion.div>
      </div>
    </section>
  );
}
