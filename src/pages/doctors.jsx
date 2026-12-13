import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DEPARTMENTS, DOCTORS as FALLBACK_DOCTORS } from "../data/mockData";
import { fetchDoctors, fetchAppointments, createAppointmentApi } from "../services/api";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedDept, setSelectedDept] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const [docsData, apptsData] = await Promise.all([
        fetchDoctors(),
        fetchAppointments()
      ]);
      setDoctors(docsData.length > 0 ? docsData : FALLBACK_DOCTORS);
      setAppointments(apptsData);
    } catch {
      setDoctors(FALLBACK_DOCTORS);
      setAppointments(JSON.parse(localStorage.getItem("medicareAppointments")) || []);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const isSlotBooked = (doctorName, slot) => {
    const timeRange = `${slot.startTime} - ${slot.endTime}`;
    return appointments.some(
      (appt) =>
        appt.doctorName === doctorName &&
        appt.date === slot.date &&
        appt.time === timeRange
    );
  };

  const handleInstantBook = async (doctor, slot) => {
    const user = JSON.parse(localStorage.getItem("medicareUser"));
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== "PATIENT") {
      alert("Only Patients can book appointments. Please login with a Patient account.");
      return;
    }

    const timeRange = `${slot.startTime} - ${slot.endTime}`;
    try {
      await createAppointmentApi({
        patientName: user.fullName,
        patientEmail: user.email,
        doctorName: doctor.fullName,
        specialization: doctor.specialization,
        fee: doctor.consultationFee,
        date: slot.date,
        time: timeRange
      });

      setBookingMessage(`Confirmed with ${doctor.fullName} at ${timeRange}! Redirecting...`);
      await loadData();
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      alert(err.message);
      await loadData();
    }
  };

  const filteredDoctors = doctors.filter((doc) => {
    const matchesDept = selectedDept === "All" || doc.specialization === selectedDept;
    const matchesSearch =
      doc.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div style={{ maxWidth: "1120px", margin: "28px auto", padding: "0 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "14px", marginBottom: "22px" }}>
        <div>
          <h1 style={{ color: "#1d3557", fontSize: "26px" }}>Find & Book Specialists</h1>
          <p style={{ color: "#64748b", fontSize: "14.5px" }}>
            Click any open time slot to confirm your appointment immediately
          </p>
        </div>

        <input
          type="text"
          className="med-input"
          placeholder="Search doctor or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: "280px" }}
        />
      </div>

      {bookingMessage && (
        <div style={{ backgroundColor: "#dcfce7", color: "#166534", padding: "12px 16px", borderRadius: "10px", fontWeight: "700", marginBottom: "18px" }}>
          ✅ {bookingMessage}
        </div>
      )}

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "24px" }}>
        <button
          onClick={() => setSelectedDept("All")}
          style={{
            padding: "8px 16px",
            borderRadius: "20px",
            border: "1.5px solid #1d3557",
            backgroundColor: selectedDept === "All" ? "#1d3557" : "#ffffff",
            color: selectedDept === "All" ? "#ffffff" : "#1d3557",
            fontWeight: "600",
            cursor: "pointer"
          }}
        >
          All Departments ({doctors.length})
        </button>
        {DEPARTMENTS.map((dept) => (
          <button
            key={dept.id}
            onClick={() => setSelectedDept(dept.name)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "1.5px solid #1d3557",
              backgroundColor: selectedDept === dept.name ? "#1d3557" : "#ffffff",
              color: selectedDept === dept.name ? "#ffffff" : "#1d3557",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            {dept.name}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: "20px" }}>
        {filteredDoctors.map((doctor) => {
          const openCount = doctor.slots.filter((s) => !isSlotBooked(doctor.fullName, s)).length;

          return (
            <div
              key={doctor.id}
              className="doctor-card"
              style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <div>
                    <span style={{ backgroundColor: "#e0f2fe", color: "#0369a1", padding: "3px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "700" }}>
                      {doctor.specialization}
                    </span>
                    <h3 style={{ color: "#1d3557", marginTop: "8px", fontSize: "18px" }}>{doctor.fullName}</h3>
                  </div>
                  <strong style={{ color: "#1d3557", fontSize: "17px" }}>₹{doctor.consultationFee}</strong>
                </div>

                <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "8px" }}>
                  {doctor.qualification} • {doctor.experienceYears} yrs experience
                </p>
                <p style={{ fontSize: "13.5px", color: "#334155", lineHeight: "1.5", marginBottom: "14px" }}>
                  {doctor.bio}
                </p>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", fontWeight: "700", color: "#475569", marginBottom: "8px" }}>
                  <span>Available Slots ({doctor.slots[0]?.date})</span>
                  <span style={{ color: openCount > 0 ? "#15803d" : "#b91c1c" }}>
                    {openCount} / {doctor.slots.length} Open
                  </span>
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {doctor.slots.map((slot) => {
                    const booked = isSlotBooked(doctor.fullName, slot);
                    return (
                      <button
                        key={slot.id}
                        disabled={booked}
                        onClick={() => handleInstantBook(doctor, slot)}
                        style={{
                          padding: "7px 11px",
                          borderRadius: "8px",
                          border: booked ? "1px solid #e2e8f0" : "1.5px solid #1d3557",
                          backgroundColor: booked ? "#f1f5f9" : "#ffffff",
                          color: booked ? "#94a3b8" : "#1d3557",
                          fontSize: "12.5px",
                          fontWeight: "700",
                          cursor: booked ? "not-allowed" : "pointer",
                          textDecoration: booked ? "line-through" : "none"
                        }}
                      >
                        {slot.startTime} {booked ? "(Booked)" : "Book"}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Doctors;
