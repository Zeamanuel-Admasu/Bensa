import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import "./navbar.css";

export default function Navbar() {
  return (
    <header className="navWrap">
      <motion.div
        className="navInner"
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="brand">
          <span className="brandMark">DB</span>
          <span className="brandName">Daye Bensa</span>
        </div>

        <nav className="navLinks">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/coffees">Coffees</NavLink>
          <NavLink to="/export-process">Export Process</NavLink>
          <NavLink to="/impact">Impact</NavLink>
          <NavLink to="/contact" className="cta">Request Quote</NavLink>
        </nav>
      </motion.div>
    </header>
  );
}
