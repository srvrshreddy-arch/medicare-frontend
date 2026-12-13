import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 40px",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e5e9f0",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      {/* Left Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: "#1d3557", fontWeight: "bold", fontSize: "22px" }}>
        <span style={{ backgroundColor: "#5c768d", color: "white", padding: "2px 8px", borderRadius: "6px" }}>+</span>
        MediCare
      </Link>

      {/* Center Links (Your MediCare navigation) */}
      <div style={{ display: "flex", gap: "28px", fontSize: "15px", fontWeight: "500" }}>
        <Link to="/" style={{ color: "#334155", textDecoration: "none" }}>Home</Link>
        <Link to="/doctors" style={{ color: "#334155", textDecoration: "none" }}>Doctors</Link>
        <Link to="/dashboard" style={{ color: "#334155", textDecoration: "none" }}>Dashboard</Link>
        <Link to="/login" style={{ color: "#334155", textDecoration: "none" }}>Login</Link>
      </div>

      {/* Right CTA Button like Heltro */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <span style={{ fontSize: "13px", color: "#64748b" }}>📞 +91 98765 43210</span>
        <Link to="/doctors" style={{
          backgroundColor: "#1d3557",
          color: "white",
          padding: "10px 18px",
          borderRadius: "6px",
          textDecoration: "none",
          fontSize: "14px",
          fontWeight: "600"
        }}>
          Appointment
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
