import { Link } from "react-router-dom";
import { DEPARTMENTS, DOCTORS } from "../data/mockData";

function Home() {
  return (
    <div>
      {/* 1. Slate-Blue Hero Section */}
      <section style={{
        backgroundColor: "#6c879e",
        color: "white",
        padding: "60px 40px 0 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "30px"
      }}>
        {/* Left Text */}
        <div style={{ maxWidth: "520px", paddingBottom: "60px" }}>
          <p style={{ fontSize: "14px", letterSpacing: "1px", marginBottom: "10px", opacity: 0.9 }}>
            1000+ SATISFIED PATIENTS
          </p>
          <h1 style={{ fontSize: "54px", fontWeight: "800", lineHeight: "1.1", marginBottom: "18px" }}>
            MEDICARE
          </h1>
          <p style={{ fontSize: "16px", lineHeight: "1.6", marginBottom: "26px", opacity: 0.95 }}>
            Together, advancing healthcare through compassion, innovation, and patient-centered excellence.
          </p>
          <div style={{ display: "flex", gap: "15px" }}>
            <Link to="/doctors" style={{
              backgroundColor: "#1d3557",
              color: "white",
              padding: "12px 24px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "600"
            }}>
              Book Appointment
            </Link>
            <Link to="/doctors" style={{
              backgroundColor: "rgba(255,255,255,0.2)",
              color: "white",
              padding: "12px 24px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "600"
            }}>
              Explore Doctors
            </Link>
          </div>
        </div>

        {/* Right Doctor Image */}
        <div style={{ alignSelf: "flex-end" }}>
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=450&q=80"
            alt="MediCare Specialist"
            style={{
              width: "360px",
              maxWidth: "100%",
              borderRadius: "16px 16px 0 0",
              display: "block"
            }}
          />
        </div>
      </section>

      {/* 2. Stats & About Section */}
      <section className="container" style={{ padding: "60px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "30px", marginBottom: "40px" }}>
          <div>
            <h2 style={{ fontSize: "48px", color: "#1d3557", fontWeight: "800" }}>25+</h2>
            <p style={{ color: "#64748b", fontSize: "15px" }}>Years of medical excellence</p>
          </div>
          <div style={{ maxWidth: "560px" }}>
            <h3 style={{ fontSize: "24px", color: "#1d3557", marginBottom: "12px" }}>
              Trusted medical professionals united by one purpose — delivering compassionate, quality healthcare.
            </h3>
            <p style={{ color: "#64748b", lineHeight: "1.6", marginBottom: "16px" }}>
              We bring together experienced doctors, modern diagnostics, and easy online appointment booking so every patient receives timely care.
            </p>
            <Link to="/doctors" className="btn" style={{ backgroundColor: "#1d3557" }}>
              Find a Specialist
            </Link>
          </div>
        </div>

        {/* Highlight Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
          <div className="card" style={{ textAlign: "center" }}>
            <h3 style={{ fontSize: "32px", color: "#1d3557" }}>90%</h3>
            <p style={{ color: "#64748b" }}>Patient satisfaction rate</p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <h3 style={{ fontSize: "32px", color: "#1d3557" }}>135+</h3>
            <p style={{ color: "#64748b" }}>Patients successfully treated daily</p>
          </div>
          <div className="card" style={{ textAlign: "center" }}>
            <h3 style={{ fontSize: "32px", color: "#1d3557" }}>24/7</h3>
            <p style={{ color: "#64748b" }}>Emergency & online booking support</p>
          </div>
        </div>
      </section>

      {/* 3. Departments & Available Doctors Section */}
      <section style={{ backgroundColor: "#eef3f8", padding: "60px 20px" }}>
        <div className="container">
          <p style={{ color: "#5c768d", fontWeight: "600", marginBottom: "6px" }}>HEALTHCARE SERVICES</p>
          <h2 style={{ fontSize: "28px", color: "#1d3557", marginBottom: "25px" }}>
            Medical Departments & Doctor Availability
          </h2>

          {/* Department Pills */}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "30px" }}>
            {DEPARTMENTS.map((dept) => (
              <span key={dept.id} style={{
                backgroundColor: "white",
                border: "1px solid #cbd5e1",
                padding: "8px 16px",
                borderRadius: "20px",
                fontSize: "14px",
                color: "#1d3557",
                fontWeight: "600"
              }}>
                {dept.name}
              </span>
            ))}
          </div>

          {/* Featured Doctors */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {DOCTORS.map((doc) => (
              <div key={doc.id} className="card">
                <span style={{ fontSize: "12px", backgroundColor: "#e0f2fe", color: "#0369a1", padding: "4px 10px", borderRadius: "12px", fontWeight: "600" }}>
                  {doc.specialization}
                </span>
                <h3 style={{ marginTop: "12px", marginBottom: "4px", color: "#1d3557" }}>{doc.fullName}</h3>
                <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "8px" }}>{doc.qualification} • {doc.experienceYears} yrs exp</p>
                <p style={{ fontSize: "14px", marginBottom: "15px" }}>{doc.bio}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>₹{doc.consultationFee}</strong>
                  <Link to="/doctors" className="btn" style={{ backgroundColor: "#1d3557", padding: "8px 14px", fontSize: "14px" }}>
                    Book Slot
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
