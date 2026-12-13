const API_BASE = "https://medicare-backend-h5mw.onrender.com/api";

export async function registerPatientApi(fullName, email, password) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registration failed");
  return data;
}

export async function loginUserApi(email, password, role) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, role })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Invalid credentials");
  return data;
}

export async function fetchDoctors() {
  const res = await fetch(`${API_BASE}/doctors`);
  if (!res.ok) throw new Error("Failed to load doctors");
  return res.json();
}

export async function fetchAppointments() {
  const res = await fetch(`${API_BASE}/appointments`);
  if (!res.ok) throw new Error("Failed to load appointments");
  return res.json();
}

export async function createAppointmentApi(payload) {
  const res = await fetch(`${API_BASE}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to book appointment");
  return data;
}

export async function completeAppointmentApi(id) {
  const res = await fetch(`${API_BASE}/appointments/${id}/complete`, {
    method: "PUT"
  });
  if (!res.ok) throw new Error("Failed to update appointment");
  return res.json();
}

export async function cancelAppointmentApi(id) {
  const res = await fetch(`${API_BASE}/appointments/${id}`, {
    method: "DELETE"
  });
  if (!res.ok) throw new Error("Failed to cancel appointment");
  return res.json();
}
