import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerPatientApi, loginUserApi } from "../services/api";

function Login() {
  const [role, setRole] = useState("PATIENT");
  const [isRegistering, setIsRegistering] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRoleSwitch = (newRole) => {
    setRole(newRole);
    setIsRegistering(false);
    setError("");
    setEmail("");
    setPassword("");
    setFullName("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let userData;
      if (role === "PATIENT" && isRegistering) {
        if (!fullName.trim()) {
          setError("Please enter your full name.");
          setLoading(false);
          return;
        }
        userData = await registerPatientApi(fullName, email, password);
        localStorage.setItem("medicareUser", JSON.stringify(userData));
        navigate("/doctors");
      } else {
        userData = await loginUserApi(email, password, role);
        localStorage.setItem("medicareUser", JSON.stringify(userData));
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 18px",
        background: "linear-gradient(135deg, #d7e3ec 0%, #c4d5e3 100%)"
      }}
    >
      {/* Main Split Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "960px",
          backgroundColor: "#ffffff",
          borderRadius: "24px",
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.16)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          overflow: "hidden",
          border: "1px solid rgba(255, 255, 255, 0.8)"
        }}
      >
        {/* LEFT PANEL: Navy Blue Sign-In / Register Card */}
        <div
          style={{
            padding: "34px 30px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            backgroundColor: "#f8fafc"
          }}
        >
          {/* Brand Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #1d3557 0%, #3b82f6 100%)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "900",
                fontSize: "18px"
              }}
            >
              +
            </div>
            <span style={{ fontSize: "20px", fontWeight: "800", color: "#1d3557" }}>
              MediCare
            </span>
          </div>

          {/* Navy Form Box */}
          <div
            style={{
              background: "linear-gradient(160deg, #1d3557 0%, #274c77 100%)",
              borderRadius: "20px",
              padding: "28px 24px",
              color: "#ffffff",
              boxShadow: "0 14px 30px rgba(29, 53, 87, 0.25)"
            }}
          >
            <h2 style={{ fontSize: "22px", fontWeight: "700", textAlign: "center", marginBottom: "6px" }}>
              {role === "PATIENT" && isRegistering ? "Create Account" : "Sign In"}
            </h2>
            <p style={{ fontSize: "13px", color: "#cbd5e1", textAlign: "center", marginBottom: "18px" }}>
              {role === "PATIENT" && isRegistering
                ? "Register as a new MediCare patient"
                : `Access your ${role.toLowerCase()} portal`}
            </p>

            {/* Role Pill Switcher */}
            <div
              style={{
                display: "flex",
                gap: "6px",
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                padding: "4px",
                borderRadius: "10px",
                marginBottom: "18px"
              }}
            >
              {["PATIENT", "DOCTOR", "ADMIN"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleSwitch(r)}
                  style={{
                    flex: 1,
                    padding: "8px 6px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: role === r ? "#ffffff" : "transparent",
                    color: role === r ? "#1d3557" : "#e2e8f0",
                    fontWeight: "700",
                    fontSize: "12px",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            {error && (
              <div
                style={{
                  backgroundColor: "rgba(254, 226, 226, 0.95)",
                  color: "#991b1b",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  fontSize: "12.5px",
                  fontWeight: "600",
                  marginBottom: "14px"
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {role === "PATIENT" && isRegistering && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: "#ffffff",
                    color: "#0f172a",
                    fontSize: "14px",
                    outline: "none"
                  }}
                />
              )}

              <input
                type="email"
                placeholder={
                  role === "ADMIN"
                    ? "admin@medicare.com"
                    : role === "DOCTOR"
                    ? "ananya@medicare.com"
                    : "Email Address"
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#ffffff",
                  color: "#0f172a",
                  fontSize: "14px",
                  outline: "none"
                }}
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#ffffff",
                  color: "#0f172a",
                  fontSize: "14px",
                  outline: "none"
                }}
              />

              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: "6px",
                  width: "100%",
                  padding: "12px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "#ffffff",
                  color: "#1d3557",
                  fontWeight: "800",
                  fontSize: "15px",
                  cursor: loading ? "not-allowed" : "pointer",
                  boxShadow: "0 6px 16px rgba(15, 23, 42, 0.18)"
                }}
              >
                {loading
                  ? "Please wait..."
                  : role === "PATIENT" && isRegistering
                  ? "Register"
                  : "Log In"}
              </button>
            </form>

            {role === "PATIENT" && (
              <p style={{ textAlign: "center", fontSize: "13px", color: "#e2e8f0", marginTop: "16px" }}>
                {isRegistering ? "Already have an account?" : "Can't access your account?"}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegistering(!isRegistering);
                    setError("");
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#93c5fd",
                    fontWeight: "700",
                    cursor: "pointer",
                    textDecoration: "underline"
                  }}
                >
                  {isRegistering ? "Sign In" : "Register Here"}
                </button>
              </p>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Doctor Showcase & Floating Badges */}
        <div
          style={{
            position: "relative",
            background: "linear-gradient(145deg, #e0f2fe 0%, #bae6fd 45%, #3b82f6 100%)",
            padding: "32px 26px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden"
          }}
        >
          {/* Decorative Warm Accent Blob Behind Doctor */}
          <div
            style={{
              position: "absolute",
              width: "260px",
              height: "260px",
              borderRadius: "36% 64% 58% 42% / 44% 38% 62% 56%",
              background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
              opacity: 0.9,
              zIndex: 1
            }}
          />

          {/* Top-Right Status Pill */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "linear-gradient(135deg, #f97316 0%, #fb923c 100%)",
              color: "#ffffff",
              padding: "6px 14px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "700",
              boxShadow: "0 6px 14px rgba(249, 115, 22, 0.3)",
              zIndex: 3
            }}
          >
            24/7 Care Portal
          </div>

          {/* Doctor Image */}
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80"
            alt="MediCare Specialist"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=700";
            }}
            style={{
              position: "relative",
              zIndex: 2,
              width: "100%",
              maxWidth: "300px",
              height: "330px",
              objectFit: "cover",
              objectPosition: "top center",
              borderRadius: "20px",
              boxShadow: "0 16px 34px rgba(15, 23, 42, 0.22)",
              border: "3px solid rgba(255, 255, 255, 0.9)"
            }}
          />

          {/* Floating Badge 1: 50k+ Patients */}
          <div
            style={{
              position: "absolute",
              right: "22px",
              bottom: "96px",
              zIndex: 3,
              backgroundColor: "#ffffff",
              padding: "10px 14px",
              borderRadius: "14px",
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.16)",
              display: "flex",
              alignItems: "center",
              gap: "8px"
            }}
          >
            <span style={{ fontSize: "18px" }}>🩺</span>
            <div>
              <strong style={{ display: "block", fontSize: "13px", color: "#1d3557" }}>
                50k+ Patients
              </strong>
              <span style={{ fontSize: "11px", color: "#64748b" }}>Trusted Specialists</span>
            </div>
          </div>

          {/* Floating Badge 2: Connect with a Doctor */}
          <div
            style={{
              position: "absolute",
              left: "24px",
              bottom: "28px",
              zIndex: 3,
              backgroundColor: "#ffffff",
              padding: "11px 16px",
              borderRadius: "14px",
              boxShadow: "0 12px 26px rgba(15, 23, 42, 0.18)",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}
          >
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "10px",
                backgroundColor: "#dbeafe",
                color: "#1d3557",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "17px"
              }}
            >
              📅
            </div>
            <div>
              <strong style={{ display: "block", fontSize: "13.5px", color: "#1d3557" }}>
                Connect with a Doctor
              </strong>
              <span style={{ fontSize: "11.5px", color: "#64748b" }}>
                Instant slot booking & voice help
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
