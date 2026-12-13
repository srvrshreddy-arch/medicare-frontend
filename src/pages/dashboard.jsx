import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchAppointments,
  completeAppointmentApi,
  cancelAppointmentApi
} from "../services/api";

function getSuggestedPrescription(appt) {
  const text = `${appt.problem || ""} ${appt.specialization || ""}`.toLowerCase();

  if (text.includes("chest") || text.includes("bp") || text.includes("cardio") || text.includes("heart")) {
    return [
      "1. Tab. Atorvastatin 10mg — 1 tablet at night after dinner (30 days)",
      "2. Tab. Ecosprin (Aspirin) 75mg — 1 tablet daily after breakfast (30 days)",
      "3. Tab. Telmisartan 40mg — 1 tablet morning before breakfast (30 days)",
      "4. Clinical Advice: Daily BP & pulse check, low-salt diet, 30-min brisk walk, review after 2 weeks."
    ].join("\n");
  }
  if (text.includes("skin") || text.includes("rash") || text.includes("acne") || text.includes("derma")) {
    return [
      "1. Tab. Cetirizine 10mg — 1 tablet at bedtime for 5 days",
      "2. Clindamycin 1% Gel — Apply thin layer on affected area at night (15 days)",
      "3. Cetaphil Gentle Skin Cleanser & Hydrating Lotion — Twice daily",
      "4. Clinical Advice: Apply SPF 50+ sunscreen outdoors, avoid harsh soaps & oily cosmetics."
    ].join("\n");
  }
  if (text.includes("joint") || text.includes("back") || text.includes("knee") || text.includes("ortho") || text.includes("pain")) {
    return [
      "1. Tab. Shelcal 500 (Calcium + Vitamin D3) — 1 tablet after lunch (30 days)",
      "2. Tab. Aceclofenac 100mg + Paracetamol 325mg — 1 tablet twice daily after food (5 days)",
      "3. Volini / Diclofenac Gel — Apply gently on affected joint twice daily",
      "4. Clinical Advice: Warm compress 15 mins twice daily, light physiotherapy stretches, avoid heavy lifting."
    ].join("\n");
  }
  if (text.includes("child") || text.includes("fever") || text.includes("cold") || text.includes("pedia")) {
    return [
      "1. Syp. Calpol (Paracetamol 250mg/5ml) — 5 ml every 6 hours if fever > 100°F (3 days)",
      "2. Syp. Levocetirizine 2.5mg/5ml — 5 ml at night for 5 days",
      "3. Electral ORS Powder — 1 sachet dissolved in 1L boiled cooled water (sip frequently)",
      "4. Clinical Advice: Warm fluids, soft light diet, monitor temperature every 6 hours."
    ].join("\n");
  }
  return [
    "1. Cap. Zincovit (Multivitamin & Minerals) — 1 capsule daily after lunch (15 days)",
    "2. Tab. Pan-D (Pantoprazole 40mg + Domperidone) — 1 tablet before breakfast (10 days)",
    "3. Tab. Dolo 650mg — 1 tablet SOS for body ache or mild fever",
    "4. Clinical Advice: Drink 2.5–3 liters of water daily, balanced diet, follow up if symptoms persist."
  ].join("\n");
}

function Dashboard() {
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [notes, setNotes] = useState({});
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadAppointments = async () => {
    try {
      const data = await fetchAppointments();
      setAppointments(data);
    } catch {
      setAppointments(JSON.parse(localStorage.getItem("medicareAppointments")) || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("medicareUser"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(storedUser);
    loadAppointments();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("medicareUser");
    navigate("/login");
  };

  const handleComplete = async (appt) => {
    try {
      const prescriptionText =
        notes[appt.id] && notes[appt.id].trim()
          ? notes[appt.id].trim()
          : getSuggestedPrescription(appt);

      await completeAppointmentApi(appt.id, prescriptionText);
      setNotes((prev) => ({ ...prev, [appt.id]: "" }));
      await loadAppointments();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCancel = async (id) => {
    try {
      await cancelAppointmentApi(id);
      await loadAppointments();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!user) return null;

  const visibleAppointments = appointments.filter((appt) => {
    if (user.role === "ADMIN") return true;
    if (user.role === "DOCTOR") return appt.doctorName === user.fullName;
    return appt.patientEmail?.toLowerCase() === user.email?.toLowerCase();
  });

  // Always show real department/problem-matched medicines even on older records
  const getDisplayMedicines = (appt) => {
    if (
      !appt.prescription ||
      appt.prescription.includes("Consultation completed. Follow general care advice.")
    ) {
      return getSuggestedPrescription(appt);
    }
    return appt.prescription;
  };

  return (
    <div style={{ maxWidth: "1050px", margin: "30px auto", padding: "0 20px" }}>
      {/* Print-only stylesheet so printing outputs a clean full-page prescription */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #printable-rx-sheet, #printable-rx-sheet * {
            visibility: visible !important;
          }
          #printable-rx-sheet {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            box-shadow: none !important;
            border: 1px solid #cbd5e1 !important;
            margin: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Header Banner */}
      <div
        className="med-card"
        style={{
          padding: "24px 28px",
          marginBottom: "24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "14px"
        }}
      >
        <div>
          <span
            style={{
              backgroundColor: "#e0f2fe",
              color: "#0369a1",
              padding: "4px 12px",
              borderRadius: "12px",
              fontSize: "12px",
              fontWeight: "700"
            }}
          >
            {user.role} PORTAL
          </span>
          <h1 style={{ color: "#1d3557", fontSize: "24px", marginTop: "8px" }}>
            Welcome, {user.fullName}
          </h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>{user.email}</p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          {user.role === "PATIENT" && (
            <button className="btn" onClick={() => navigate("/doctors")}>
              + Book Appointment
            </button>
          )}
          <button
            onClick={handleLogout}
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1.5px solid #dc2626",
              backgroundColor: "#ffffff",
              color: "#dc2626",
              fontWeight: "700",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Appointments List */}
      <h2 style={{ color: "#1d3557", fontSize: "20px", marginBottom: "16px" }}>
        {user.role === "ADMIN"
          ? `All Hospital Appointments (${visibleAppointments.length})`
          : user.role === "DOCTOR"
          ? `My Patient Schedule (${visibleAppointments.length})`
          : `My Booked Appointments (${visibleAppointments.length})`}
      </h2>

      {loading ? (
        <p style={{ color: "#475569" }}>Loading appointments...</p>
      ) : visibleAppointments.length === 0 ? (
        <div className="med-card" style={{ padding: "32px", textAlign: "center" }}>
          <p style={{ color: "#64748b", marginBottom: "14px" }}>No appointments found yet.</p>
          {user.role === "PATIENT" && (
            <button className="btn" onClick={() => navigate("/doctors")}>
              Browse Doctors
            </button>
          )}
        </div>
      ) : (
        <div style={{ display: "grid", gap: "16px" }}>
          {visibleAppointments.map((appt) => {
            const isCompleted = appt.status === "Completed";
            return (
              <div
                key={appt.id}
                className="med-card"
                style={{
                  padding: "20px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "12px"
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                      <h3 style={{ color: "#1d3557", fontSize: "18px" }}>{appt.doctorName}</h3>
                      <span
                        style={{
                          backgroundColor: isCompleted ? "#dcfce7" : "#fef9c3",
                          color: isCompleted ? "#15803d" : "#a16207",
                          padding: "3px 10px",
                          borderRadius: "12px",
                          fontSize: "12px",
                          fontWeight: "700"
                        }}
                      >
                        {appt.status || "Confirmed"}
                      </span>
                    </div>

                    <p style={{ fontSize: "13.5px", color: "#475569" }}>
                      <strong>Department:</strong> {appt.specialization} •{" "}
                      <strong>Date:</strong> {appt.date} • <strong>Slot:</strong> {appt.time}
                    </p>
                    <p style={{ fontSize: "13.5px", color: "#475569", marginTop: "4px" }}>
                      <strong>Patient:</strong> {appt.patientName} ({appt.patientEmail}) •{" "}
                      <strong>Fee:</strong> ₹{appt.fee}
                    </p>
                    <p
                      style={{
                        fontSize: "13.5px",
                        color: "#1e3a8a",
                        backgroundColor: "#eff6ff",
                        display: "inline-block",
                        padding: "4px 10px",
                        borderRadius: "8px",
                        marginTop: "8px",
                        fontWeight: "600"
                      }}
                    >
                      📋 Reported Problem: {appt.problem || "General Consultation"}
                    </p>
                  </div>

                  {/* Right-Side Action Buttons */}
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    {isCompleted && (
                      <button
                        onClick={() => setSelectedPrescription(appt)}
                        style={{
                          padding: "9px 16px",
                          borderRadius: "8px",
                          border: "none",
                          backgroundColor: "#15803d",
                          color: "#ffffff",
                          fontWeight: "700",
                          fontSize: "13.5px",
                          cursor: "pointer",
                          boxShadow: "0 4px 10px rgba(21, 128, 61, 0.25)"
                        }}
                      >
                        🩺 Show Prescription
                      </button>
                    )}

                    {!isCompleted && (user.role === "PATIENT" || user.role === "ADMIN") && (
                      <button
                        onClick={() => handleCancel(appt.id)}
                        style={{
                          padding: "8px 14px",
                          borderRadius: "8px",
                          border: "1px solid #ef4444",
                          backgroundColor: "#fef2f2",
                          color: "#b91c1c",
                          fontWeight: "700",
                          fontSize: "13px",
                          cursor: "pointer"
                        }}
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>

                {/* DOCTOR VIEW: Automatic Problem-Matched Medicines */}
                {user.role === "DOCTOR" && !isCompleted && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      marginTop: "6px",
                      paddingTop: "12px",
                      borderTop: "1px solid #e2e8f0"
                    }}
                  >
                    <div style={{ fontSize: "12.5px", color: "#475569", fontWeight: "600" }}>
                      💊 Auto-Suggested Medicines for {appt.specialization} (edit if needed, or click Send directly):
                    </div>
                    <textarea
                      rows={3}
                      className="med-input"
                      value={notes[appt.id] !== undefined ? notes[appt.id] : getSuggestedPrescription(appt)}
                      onChange={(e) => setNotes({ ...notes, [appt.id]: e.target.value })}
                      style={{ width: "100%", fontFamily: "inherit", lineHeight: "1.5" }}
                    />
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                      <button
                        onClick={() => handleComplete(appt)}
                        style={{
                          padding: "10px 20px",
                          borderRadius: "10px",
                          border: "none",
                          backgroundColor: "#15803d",
                          color: "#ffffff",
                          fontWeight: "700",
                          fontSize: "13.5px",
                          cursor: "pointer"
                        }}
                      >
                        ✓ Complete & Send Medicines
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Authentic Hospital Prescription Pad Modal */}
      {selectedPrescription && (
        <div
          onClick={() => setSelectedPrescription(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 1000,
            overflowY: "auto"
          }}
        >
          <div
            id="printable-rx-sheet"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              maxWidth: "660px",
              width: "100%",
              boxShadow: "0 25px 50px rgba(15, 23, 42, 0.35)",
              border: "1.5px solid #cbd5e1",
              overflow: "hidden",
              position: "relative",
              fontFamily: "'Inter', 'Segoe UI', sans-serif"
            }}
          >
            {/* Hospital Letterhead Top Band */}
            <div
              style={{
                background: "linear-gradient(135deg, #1d3557 0%, #274c77 100%)",
                color: "#ffffff",
                padding: "20px 26px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    backgroundColor: "#ffffff",
                    color: "#1d3557",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    fontWeight: "900"
                  }}
                >
                  +
                </div>
                <div>
                  <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0, letterSpacing: "0.3px" }}>
                    MediCare Multispeciality Hospital
                  </h2>
                  <p style={{ fontSize: "11.5px", color: "#dbeafe", margin: "2px 0 0 0" }}>
                    24/7 Emergency & Outpatient Care • Reg. No: MC-HYD-2026
                  </p>
                </div>
              </div>

              <div style={{ textAlign: "right", fontSize: "11.5px", color: "#e0f2fe", lineHeight: "1.5" }}>
                <div><strong>Helpline:</strong> +91 98765 43210</div>
                <div><strong>Rx No:</strong> #MC-{selectedPrescription.id}</div>
              </div>
            </div>

            {/* Doctor & Consultation Bar */}
            <div
              style={{
                backgroundColor: "#f1f5f9",
                padding: "12px 26px",
                borderBottom: "1px solid #cbd5e1",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px"
              }}
            >
              <div>
                <div style={{ color: "#1d3557", fontWeight: "800", fontSize: "16px" }}>
                  {selectedPrescription.doctorName}
                </div>
                <div style={{ color: "#475569", fontSize: "12.5px", fontWeight: "600" }}>
                  Consultant — {selectedPrescription.specialization} • MediCare Medical Council
                </div>
              </div>

              <div style={{ textAlign: "right", fontSize: "12.5px", color: "#334155" }}>
                <div><strong>Date:</strong> {selectedPrescription.date}</div>
                <div><strong>Slot:</strong> {selectedPrescription.time}</div>
              </div>
            </div>

            {/* Patient Vitals & Details Grid */}
            <div
              style={{
                padding: "14px 26px",
                borderBottom: "1.5px dashed #cbd5e1",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: "10px",
                fontSize: "13px",
                color: "#1e293b",
                backgroundColor: "#fafcff"
              }}
            >
              <div><strong>Patient Name:</strong> {selectedPrescription.patientName}</div>
              <div><strong>Patient ID / Email:</strong> {selectedPrescription.patientEmail}</div>
              <div><strong>Consultation Fee:</strong> ₹{selectedPrescription.fee} (Paid)</div>
              <div style={{ gridColumn: "1 / -1" }}>
                <strong>Chief Complaint / Diagnosis:</strong>{" "}
                <span style={{ color: "#1d3557", fontWeight: "700" }}>
                  {selectedPrescription.problem || "General Consultation"}
                </span>
              </div>
            </div>

            {/* Main Prescription Body with Watermark & Rx Symbol */}
            <div
              style={{
                padding: "22px 26px",
                minHeight: "220px",
                position: "relative",
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0px, transparent 33px, #f1f5f9 34px)"
              }}
            >
              {/* Faint Medical Watermark */}
              <div
                style={{
                  position: "absolute",
                  right: "28px",
                  top: "24px",
                  fontSize: "96px",
                  fontWeight: "900",
                  color: "rgba(29, 53, 87, 0.05)",
                  pointerEvents: "none",
                  userSelect: "none"
                }}
              >
                ℞
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <span
                  style={{
                    fontSize: "32px",
                    fontWeight: "900",
                    color: "#1d3557",
                    fontFamily: "Georgia, serif",
                    lineHeight: 1
                  }}
                >
                  ℞
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: "#64748b"
                  }}
                >
                  Prescribed Medications & Clinical Instructions
                </span>
              </div>

              <div
                style={{
                  fontSize: "14.5px",
                  color: "#0f172a",
                  lineHeight: "2.15",
                  whiteSpace: "pre-line",
                  fontWeight: "600",
                  paddingLeft: "8px"
                }}
              >
                {getDisplayMedicines(selectedPrescription)}
              </div>
            </div>

            {/* Footer: Hospital Stamp & Doctor Signature */}
            <div
              style={{
                padding: "16px 26px 20px",
                borderTop: "1px solid #e2e8f0",
                backgroundColor: "#f8fafc",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: "16px"
              }}
            >
              {/* Digital Verification Stamp */}
              <div
                style={{
                  border: "2px solid #15803d",
                  borderRadius: "8px",
                  padding: "6px 12px",
                  color: "#15803d",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  transform: "rotate(-2deg)",
                  backgroundColor: "#f0fdf4"
                }}
              >
                ✓ MediCare Verified Digital Rx
                <div style={{ fontSize: "9.5px", fontWeight: "600", marginTop: "2px" }}>
                  Valid for Pharmacy & Diagnostics
                </div>
              </div>

              {/* Doctor Signature Block */}
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                    fontSize: "22px",
                    color: "#1d3557",
                    marginBottom: "2px"
                  }}
                >
                  {selectedPrescription.doctorName}
                </div>
                <div style={{ borderTop: "1px solid #94a3b8", paddingTop: "4px", fontSize: "11.5px", color: "#475569", fontWeight: "600" }}>
                  Authorized Doctor Signature & Seal
                </div>
              </div>
            </div>

            {/* Action Bar (Hidden when Printing) */}
            <div
              className="no-print"
              style={{
                padding: "14px 26px",
                backgroundColor: "#ffffff",
                borderTop: "1px solid #e2e8f0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <span style={{ fontSize: "12px", color: "#64748b" }}>
                Click Print to save as PDF or print a physical copy
              </span>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => window.print()}
                  style={{
                    padding: "9px 18px",
                    borderRadius: "8px",
                    border: "1.5px solid #1d3557",
                    backgroundColor: "#f0f9ff",
                    color: "#1d3557",
                    fontWeight: "700",
                    fontSize: "13.5px",
                    cursor: "pointer"
                  }}
                >
                  🖨️ Print / Save PDF
                </button>
                <button
                  onClick={() => setSelectedPrescription(null)}
                  className="btn"
                  style={{ padding: "9px 18px", fontSize: "13.5px" }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
