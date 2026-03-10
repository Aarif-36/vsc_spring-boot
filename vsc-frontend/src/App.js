import React, { useState, useEffect } from "react";

const API = "http://localhost:8080/api";

// ─── API Helpers ─────────────────────────────────────────────────
const api = {
  // Customers
  getCustomers: () => fetch(`${API}/customers`).then(r => r.json()),
  saveCustomer: (c) => fetch(`${API}/customers`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(c)
  }).then(r => r.json()),
  updateCustomer: (id, c) => fetch(`${API}/customers/${id}`, {
    method: "PUT", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(c)
  }).then(r => r.json()),
  deleteCustomer: (id) => fetch(`${API}/customers/${id}`, { method: "DELETE" }),

  // Vehicles
  getVehicles: () => fetch(`${API}/vehicles`).then(r => r.json()),
  saveVehicle: (v) => fetch(`${API}/vehicles`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(v)
  }).then(r => r.json()),
  updateVehicle: (id, v) => fetch(`${API}/vehicles/${id}`, {
    method: "PUT", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(v)
  }).then(r => r.json()),
  deleteVehicle: (id) => fetch(`${API}/vehicles/${id}`, { method: "DELETE" }),

  // Services
  getServices: () => fetch(`${API}/services`).then(r => r.json()),
  saveService: (s) => fetch(`${API}/services`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(s)
  }).then(r => r.json()),
  updateStatus: (id, status) => fetch(`${API}/services/${id}/status`, {
    method: "PUT", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  }).then(r => r.json()),
  deleteService: (id) => fetch(`${API}/services/${id}`, { method: "DELETE" }),
};

// ─── Styles ──────────────────────────────────────────────────────
const s = {
  app:        { fontFamily: "'Segoe UI', sans-serif", minHeight: "100vh", background: "#f0f4f8" },
  navbar:     { background: "#1e3a5f", color: "#fff", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  navTitle:   { fontWeight: 700, fontSize: 20 },
  navLinks:   { display: "flex", gap: 8 },
  navBtn:     { background: "none", border: "none", color: "#fff", cursor: "pointer", padding: "8px 14px", borderRadius: 6, fontSize: 14, fontWeight: 600 },
  navBtnActive: { background: "rgba(255,255,255,0.2)" },
  main:       { padding: 32 },
  pageTitle:  { fontSize: 22, fontWeight: 700, color: "#1e3a5f", marginBottom: 20 },
  topBar:     { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },

  // Cards
  cards:      { display: "flex", gap: 20, marginBottom: 28, flexWrap: "wrap" },
  card:       { background: "#fff", borderRadius: 10, padding: "22px 28px", flex: 1, minWidth: 160, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", borderLeft: "4px solid #1e3a5f" },
  cardNum:    { fontSize: 38, fontWeight: 700, color: "#1e3a5f" },
  cardLabel:  { fontSize: 13, color: "#666", marginTop: 4 },

  // Buttons
  btn:        { padding: "10px 20px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600 },
  btnPrimary: { background: "#1e3a5f", color: "#fff" },
  btnGray:    { background: "#e2e8f0", color: "#444" },
  btnDanger:  { background: "#fdecea", color: "#e74c3c" },
  btnGreen:   { background: "#d1fae5", color: "#065f46" },
  btnBlue:    { background: "#dbeafe", color: "#1d4ed8" },

  // Table
  tableWrap:  { background: "#fff", borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", overflow: "hidden" },
  th:         { padding: "13px 16px", background: "#1e3a5f", color: "#fff", textAlign: "left", fontSize: 13 },
  td:         { padding: "13px 16px", borderBottom: "1px solid #f0f4f8", fontSize: 14, color: "#2d3748" },

  // Form / Modal
  overlay:    { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100 },
  modal:      { background: "#fff", borderRadius: 12, padding: 32, width: 460, boxShadow: "0 8px 32px rgba(0,0,0,0.15)", maxHeight: "90vh", overflowY: "auto" },
  modalTitle: { fontSize: 18, fontWeight: 700, color: "#1e3a5f", marginBottom: 20 },
  label:      { display: "block", fontSize: 13, fontWeight: 600, color: "#444", marginBottom: 5 },
  input:      { width: "100%", padding: "10px 12px", border: "1px solid #dde1e7", borderRadius: 8, fontSize: 14, marginBottom: 16, boxSizing: "border-box", fontFamily: "inherit" },
  modalBtns:  { display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 },

  // Badge
  badge:      { padding: "3px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, display: "inline-block" },

  // Quick actions
  quickLinks: { display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 },
};

// status badge colors
const statusStyle = {
  "Pending":     { background: "#fef3c7", color: "#d97706" },
  "In Progress": { background: "#dbeafe", color: "#1d4ed8" },
  "Completed":   { background: "#d1fae5", color: "#065f46" },
};
const vehicleTypeColor = {
  "Car": "#dbeafe", "Bike": "#d1fae5", "Truck": "#fee2e2", "Auto": "#fef3c7"
};

// ─── Navbar ──────────────────────────────────────────────────────
function Navbar({ page, setPage }) {
  const links = ["Dashboard", "Customers", "Vehicles", "Services"];
  return (
    <div style={s.navbar}>
      <div style={s.navTitle}>🔧 Vehicle Service Center</div>
      <div style={s.navLinks}>
        {links.map(l => (
          <button key={l}
            style={{ ...s.navBtn, ...(page === l ? s.navBtnActive : {}) }}
            onClick={() => setPage(l)}>{l}</button>
        ))}
      </div>
    </div>
  );
}

// ─── Confirm Modal ────────────────────────────────────────────────
function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div style={s.overlay}>
      <div style={{ ...s.modal, width: 360 }}>
        <div style={s.modalTitle}>⚠️ Confirm</div>
        <p style={{ color: "#666", fontSize: 14, marginBottom: 20 }}>{message}</p>
        <div style={s.modalBtns}>
          <button style={{ ...s.btn, ...s.btnGray }} onClick={onCancel}>Cancel</button>
          <button style={{ ...s.btn, ...s.btnDanger, background: "#e74c3c", color: "#fff" }} onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────
function Dashboard({ setPage, customers, vehicles, services }) {
  const pending    = services.filter(s => s.status === "Pending").length;
  const inProgress = services.filter(s => s.status === "In Progress").length;
  const completed  = services.filter(s => s.status === "Completed").length;

  return (
    <div style={s.main}>
      <div style={s.pageTitle}>📊 Dashboard</div>

      <div style={s.cards}>
        <div style={{ ...s.card, borderLeftColor: "#1e3a5f" }}>
          <div style={s.cardNum}>{customers.length}</div>
          <div style={s.cardLabel}>👤 Total Customers</div>
        </div>
        <div style={{ ...s.card, borderLeftColor: "#27ae60" }}>
          <div style={{ ...s.cardNum, color: "#27ae60" }}>{vehicles.length}</div>
          <div style={s.cardLabel}>🚗 Registered Vehicles</div>
        </div>
        <div style={{ ...s.card, borderLeftColor: "#e67e22" }}>
          <div style={{ ...s.cardNum, color: "#e67e22" }}>{services.length}</div>
          <div style={s.cardLabel}>🔧 Total Services</div>
        </div>
        <div style={{ ...s.card, borderLeftColor: "#e74c3c" }}>
          <div style={{ ...s.cardNum, color: "#e74c3c" }}>{pending}</div>
          <div style={s.cardLabel}>⏳ Pending</div>
        </div>
        <div style={{ ...s.card, borderLeftColor: "#2980b9" }}>
          <div style={{ ...s.cardNum, color: "#2980b9" }}>{inProgress}</div>
          <div style={s.cardLabel}>🔄 In Progress</div>
        </div>
        <div style={{ ...s.card, borderLeftColor: "#27ae60" }}>
          <div style={{ ...s.cardNum, color: "#27ae60" }}>{completed}</div>
          <div style={s.cardLabel}>✅ Completed</div>
        </div>
      </div>

      <div style={{ ...s.pageTitle, fontSize: 16, marginBottom: 12 }}>Quick Actions</div>
      <div style={s.quickLinks}>
        <button style={{ ...s.btn, ...s.btnPrimary }} onClick={() => setPage("Customers")}>+ Add Customer</button>
        <button style={{ ...s.btn, ...s.btnPrimary }} onClick={() => setPage("Vehicles")}>+ Register Vehicle</button>
        <button style={{ ...s.btn, ...s.btnPrimary }} onClick={() => setPage("Services")}>+ Book Service</button>
        <button style={{ ...s.btn, ...s.btnGray }}    onClick={() => setPage("Services")}>View All Services</button>
      </div>
    </div>
  );
}

// ─── CUSTOMERS ───────────────────────────────────────────────────
function Customers({ customers, reload }) {
  const [modal, setModal]     = useState(null); // null | "add" | customer obj
  const [confirm, setConfirm] = useState(null);
  const [form, setForm]       = useState({ name: "", phone: "", email: "" });

  const openAdd  = () => { setForm({ name: "", phone: "", email: "" }); setModal("add"); };
  const openEdit = (c) => { setForm({ name: c.name, phone: c.phone, email: c.email }); setModal(c); };

  const handleSave = async () => {
    if (modal === "add") await api.saveCustomer(form);
    else await api.updateCustomer(modal.id, form);
    setModal(null); reload();
  };

  const handleDelete = async () => {
    await api.deleteCustomer(confirm);
    setConfirm(null); reload();
  };

  return (
    <div style={s.main}>
      <div style={s.topBar}>
        <div style={s.pageTitle}>👤 Customers ({customers.length})</div>
        <button style={{ ...s.btn, ...s.btnPrimary }} onClick={openAdd}>+ Add Customer</button>
      </div>

      <div style={s.tableWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["#", "Name", "Phone", "Email", "Actions"].map(h => (
                <th key={h} style={s.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customers.length === 0 ? (
              <tr><td colSpan={5} style={{ ...s.td, textAlign: "center", color: "#999", padding: 28 }}>
                No customers yet. Add one!
              </td></tr>
            ) : customers.map((c, i) => (
              <tr key={c.id} style={{ cursor: "default" }}>
                <td style={s.td}>{i + 1}</td>
                <td style={{ ...s.td, fontWeight: 600 }}>{c.name}</td>
                <td style={s.td}>{c.phone}</td>
                <td style={s.td}>{c.email || "—"}</td>
                <td style={s.td}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={{ ...s.btn, ...s.btnGray, padding: "6px 14px", fontSize: 13 }} onClick={() => openEdit(c)}>Edit</button>
                    <button style={{ ...s.btn, ...s.btnDanger, padding: "6px 14px", fontSize: 13 }} onClick={() => setConfirm(c.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <div style={s.modalTitle}>{modal === "add" ? "➕ Add Customer" : "✏️ Edit Customer"}</div>
            <label style={s.label}>Name</label>
            <input style={s.input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
            <label style={s.label}>Phone</label>
            <input style={s.input} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Mobile number" />
            <label style={s.label}>Email</label>
            <input style={s.input} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email address" />
            <div style={s.modalBtns}>
              <button style={{ ...s.btn, ...s.btnGray }} onClick={() => setModal(null)}>Cancel</button>
              <button style={{ ...s.btn, ...s.btnPrimary }} onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}

      {confirm && <ConfirmModal message="Delete this customer?" onConfirm={handleDelete} onCancel={() => setConfirm(null)} />}
    </div>
  );
}

// ─── VEHICLES ────────────────────────────────────────────────────
function Vehicles({ vehicles, customers, reload }) {
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);
  const emptyForm = { vehicleNumber: "", brand: "", model: "", type: "Car", customerId: "" };
  const [form, setForm]       = useState(emptyForm);

  const openAdd  = () => { setForm(emptyForm); setModal("add"); };
  const openEdit = (v) => {
    setForm({ vehicleNumber: v.vehicleNumber, brand: v.brand, model: v.model, type: v.type,
              customerId: v.customer ? v.customer.id : "" });
    setModal(v);
  };

  const handleSave = async () => {
    const payload = { ...form, customer: { id: parseInt(form.customerId) } };
    if (modal === "add") await api.saveVehicle(payload);
    else await api.updateVehicle(modal.id, payload);
    setModal(null); reload();
  };

  const handleDelete = async () => {
    await api.deleteVehicle(confirm);
    setConfirm(null); reload();
  };

  return (
    <div style={s.main}>
      <div style={s.topBar}>
        <div style={s.pageTitle}>🚗 Vehicles ({vehicles.length})</div>
        <button style={{ ...s.btn, ...s.btnPrimary }} onClick={openAdd}>+ Register Vehicle</button>
      </div>

      <div style={s.tableWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["#", "Vehicle No.", "Brand", "Model", "Type", "Owner", "Actions"].map(h => (
                <th key={h} style={s.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {vehicles.length === 0 ? (
              <tr><td colSpan={7} style={{ ...s.td, textAlign: "center", color: "#999", padding: 28 }}>
                No vehicles yet. Register one!
              </td></tr>
            ) : vehicles.map((v, i) => (
              <tr key={v.id}>
                <td style={s.td}>{i + 1}</td>
                <td style={{ ...s.td, fontWeight: 700 }}>{v.vehicleNumber}</td>
                <td style={s.td}>{v.brand}</td>
                <td style={s.td}>{v.model}</td>
                <td style={s.td}>
                  <span style={{ ...s.badge, background: vehicleTypeColor[v.type] || "#f0f4f8", color: "#2d3748" }}>
                    {v.type}
                  </span>
                </td>
                <td style={s.td}>{v.customer ? v.customer.name : "—"}</td>
                <td style={s.td}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button style={{ ...s.btn, ...s.btnGray, padding: "6px 14px", fontSize: 13 }} onClick={() => openEdit(v)}>Edit</button>
                    <button style={{ ...s.btn, ...s.btnDanger, padding: "6px 14px", fontSize: 13 }} onClick={() => setConfirm(v.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <div style={s.modalTitle}>{modal === "add" ? "🚗 Register Vehicle" : "✏️ Edit Vehicle"}</div>
            <label style={s.label}>Vehicle Number</label>
            <input style={s.input} value={form.vehicleNumber} onChange={e => setForm({ ...form, vehicleNumber: e.target.value })} placeholder="e.g. TN01AB1234" />
            <label style={s.label}>Brand</label>
            <input style={s.input} value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} placeholder="e.g. Honda, Maruti" />
            <label style={s.label}>Model</label>
            <input style={s.input} value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} placeholder="e.g. City, Swift" />
            <label style={s.label}>Type</label>
            <select style={s.input} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              {["Car", "Bike", "Truck", "Auto"].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <label style={s.label}>Owner (Customer)</label>
            <select style={s.input} value={form.customerId} onChange={e => setForm({ ...form, customerId: e.target.value })}>
              <option value="">-- Select Customer --</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
            </select>
            <div style={s.modalBtns}>
              <button style={{ ...s.btn, ...s.btnGray }} onClick={() => setModal(null)}>Cancel</button>
              <button style={{ ...s.btn, ...s.btnPrimary }} onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}

      {confirm && <ConfirmModal message="Delete this vehicle?" onConfirm={handleDelete} onCancel={() => setConfirm(null)} />}
    </div>
  );
}

// ─── SERVICES ────────────────────────────────────────────────────
function Services({ services, vehicles, reload }) {
  const [modal, setModal]     = useState(false);
  const [confirm, setConfirm] = useState(null);
  const emptyForm = { vehicleId: "", serviceType: "", description: "" };
  const [form, setForm]       = useState(emptyForm);

  const pending    = services.filter(s => s.status === "Pending").length;
  const inProgress = services.filter(s => s.status === "In Progress").length;
  const completed  = services.filter(s => s.status === "Completed").length;

  const handleBook = async () => {
    await api.saveService({
      vehicle: { id: parseInt(form.vehicleId) },
      serviceType: form.serviceType,
      description: form.description,
      bookingDate: new Date().toISOString().split("T")[0],
      status: "Pending"
    });
    setModal(false); setForm(emptyForm); reload();
  };

  const handleStatus = async (id, status) => {
    await api.updateStatus(id, status);
    reload();
  };

  const handleDelete = async () => {
    await api.deleteService(confirm);
    setConfirm(null); reload();
  };

  const serviceTypes = ["Oil Change", "Tyre Service", "Battery Check", "Full Service", "AC Service", "Brake Service", "Other"];

  return (
    <div style={s.main}>
      <div style={s.topBar}>
        <div style={s.pageTitle}>🔧 Service Requests</div>
        <button style={{ ...s.btn, ...s.btnPrimary }} onClick={() => setModal(true)}>+ Book Service</button>
      </div>

      {/* Status Summary */}
      <div style={s.cards}>
        <div style={{ ...s.card, borderLeftColor: "#e67e22" }}>
          <div style={{ ...s.cardNum, color: "#e67e22" }}>{pending}</div>
          <div style={s.cardLabel}>⏳ Pending</div>
        </div>
        <div style={{ ...s.card, borderLeftColor: "#2980b9" }}>
          <div style={{ ...s.cardNum, color: "#2980b9" }}>{inProgress}</div>
          <div style={s.cardLabel}>🔄 In Progress</div>
        </div>
        <div style={{ ...s.card, borderLeftColor: "#27ae60" }}>
          <div style={{ ...s.cardNum, color: "#27ae60" }}>{completed}</div>
          <div style={s.cardLabel}>✅ Completed</div>
        </div>
      </div>

      <div style={s.tableWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["#", "Vehicle", "Owner", "Service Type", "Description", "Date", "Status", "Actions"].map(h => (
                <th key={h} style={s.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.length === 0 ? (
              <tr><td colSpan={8} style={{ ...s.td, textAlign: "center", color: "#999", padding: 28 }}>
                No service requests yet. Book one!
              </td></tr>
            ) : services.map((sr, i) => (
              <tr key={sr.id}>
                <td style={s.td}>{i + 1}</td>
                <td style={{ ...s.td, fontWeight: 700 }}>{sr.vehicle ? sr.vehicle.vehicleNumber : "—"}</td>
                <td style={s.td}>{sr.vehicle && sr.vehicle.customer ? sr.vehicle.customer.name : "—"}</td>
                <td style={s.td}>{sr.serviceType}</td>
                <td style={{ ...s.td, color: "#666", fontSize: 13 }}>{sr.description || "—"}</td>
                <td style={s.td}>{sr.bookingDate}</td>
                <td style={s.td}>
                  <span style={{ ...s.badge, ...(statusStyle[sr.status] || {}) }}>{sr.status}</span>
                </td>
                <td style={s.td}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {sr.status === "Pending" && (
                      <button style={{ ...s.btn, ...s.btnBlue, padding: "5px 12px", fontSize: 12 }}
                        onClick={() => handleStatus(sr.id, "In Progress")}>Start</button>
                    )}
                    {sr.status === "In Progress" && (
                      <button style={{ ...s.btn, ...s.btnGreen, padding: "5px 12px", fontSize: 12 }}
                        onClick={() => handleStatus(sr.id, "Completed")}>Complete</button>
                    )}
                    <button style={{ ...s.btn, ...s.btnDanger, padding: "5px 12px", fontSize: 12 }}
                      onClick={() => setConfirm(sr.id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Book Service Modal */}
      {modal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <div style={s.modalTitle}>🔧 Book Service</div>
            <label style={s.label}>Select Vehicle</label>
            <select style={s.input} value={form.vehicleId} onChange={e => setForm({ ...form, vehicleId: e.target.value })}>
              <option value="">-- Select Vehicle --</option>
              {vehicles.map(v => (
                <option key={v.id} value={v.id}>
                  {v.vehicleNumber} - {v.brand} {v.model}
                </option>
              ))}
            </select>
            <label style={s.label}>Service Type</label>
            <select style={s.input} value={form.serviceType} onChange={e => setForm({ ...form, serviceType: e.target.value })}>
              <option value="">-- Select Service --</option>
              {serviceTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <label style={s.label}>Description / Notes</label>
            <textarea style={{ ...s.input, height: 80, resize: "vertical" }}
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the issue or request..." />
            <p style={{ fontSize: 12, color: "#888", marginTop: -12, marginBottom: 16 }}>
              📅 Booking date will be set to today automatically.
            </p>
            <div style={s.modalBtns}>
              <button style={{ ...s.btn, ...s.btnGray }} onClick={() => setModal(false)}>Cancel</button>
              <button style={{ ...s.btn, ...s.btnPrimary }} onClick={handleBook}>Book Service</button>
            </div>
          </div>
        </div>
      )}

      {confirm && <ConfirmModal message="Delete this service request?" onConfirm={handleDelete} onCancel={() => setConfirm(null)} />}
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]           = useState("Dashboard");
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles]   = useState([]);
  const [services, setServices]   = useState([]);
  const [loading, setLoading]     = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [c, v, s] = await Promise.all([
        api.getCustomers(),
        api.getVehicles(),
        api.getServices(),
      ]);
      setCustomers(c);
      setVehicles(v);
      setServices(s);
    } catch (err) {
      console.error("API Error — is Spring Boot running?", err);
    }
    setLoading(false);
  };

  useEffect(() => { loadAll(); }, []);

  if (loading) {
    return (
      <div style={{ ...s.app, display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <div style={{ textAlign: "center", color: "#1e3a5f" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔧</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Loading VSC...</div>
          <div style={{ fontSize: 13, color: "#888", marginTop: 6 }}>Connecting to Spring Boot API</div>
        </div>
      </div>
    );
  }

  return (
    <div style={s.app}>
      <Navbar page={page} setPage={setPage} />
      {page === "Dashboard" && <Dashboard setPage={setPage} customers={customers} vehicles={vehicles} services={services} />}
      {page === "Customers" && <Customers customers={customers} reload={loadAll} />}
      {page === "Vehicles"  && <Vehicles  vehicles={vehicles} customers={customers} reload={loadAll} />}
      {page === "Services"  && <Services  services={services} vehicles={vehicles} reload={loadAll} />}
    </div>
  );
}