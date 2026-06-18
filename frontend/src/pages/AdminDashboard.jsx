import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, Users, Power, LogOut, CheckCircle, XCircle } from "lucide-react";
import API from "../api/axios";

const AdminDashboard = () => {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const res = await API.get("/clients");
      setClients(res.data);
    } catch (err) {
      console.error("Failed to load client directory.");
    }
  };

  const handleCreateClient = async (e) => {
    e.preventDefault();
    try {
      await API.post("/clients", { name, email, password });
      setMessage("🎉 Client workspace initialized safely!");
      setName("");
      setEmail("");
      setPassword("");
      fetchClients();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to provision workspace.");
    }
  };

  const toggleStatus = async (id) => {
    try {
      await API.patch(`/clients/${id}/status`);
      fetchClients();
    } catch (err) {
      console.error("Failed to modify user state lock.");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={styles.layout}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div>
          <div style={styles.adminBadge}>ADMIN PANEL</div>
          <p style={styles.adminName}>System Management</p>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          <LogOut size={18} style={{ marginRight: "10px" }} /> Log Out
        </button>
      </div>

      {/* Main Container */}
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <h1 style={styles.mainTitle}>Client Registry & Governance</h1>
          <p style={styles.subTitle}>Provision client workspaces and monitor cloud access rules</p>
        </div>

        {/* Dynamic Grid System */}
        <div style={styles.grid}>
          {/* Creation Section Form */}
          <div style={styles.panelCard}>
            <div style={styles.cardHeader}>
              <UserPlus size={20} style={{ color: "#3b82f6", marginRight: "10px" }} />
              <h3 style={styles.cardTitle}>Provision Client Account</h3>
            </div>
            
            {message && <div style={styles.alertBox}>{message}</div>}

            <form onSubmit={handleCreateClient} style={styles.formLayout}>
              <div style={styles.fieldRow}>
                <label style={styles.formLabel}>Corporate Company Name</label>
                <input type="text" placeholder="Acme Corporation Inc." value={name} onChange={(e) => setName(e.target.value)} required style={styles.formInput} />
              </div>
              <div style={styles.fieldRow}>
                <label style={styles.formLabel}>Authorized Email Address</label>
                <input type="email" placeholder="billing@acme.com" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.formInput} />
              </div>
              <div style={styles.fieldRow}>
                <label style={styles.formLabel}>Initial Account Password</label>
                <input type="password" placeholder="••••••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.formInput} />
              </div>
              <button type="submit" style={styles.submitBtn}>Initialize Client Space</button>
            </form>
          </div>

          {/* Table Listing Directory View */}
          <div style={styles.panelCard}>
            <div style={styles.cardHeader}>
              <Users size={20} style={{ color: "#10b981", marginRight: "10px" }} />
              <h3 style={styles.cardTitle}>Active Client Directory ({clients.length})</h3>
            </div>
            
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thRow}>
                    <th style={styles.th}>Company Name</th>
                    <th style={styles.th}>Access Gateway Email</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.thAction}>Action Toggle</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((client) => (
                    <tr key={client._id} style={styles.tr}>
                      <td style={styles.tdName}>{client.name}</td>
                      <td style={styles.tdEmail}>{client.email}</td>
                      <td style={styles.td}>
                        {client.isActive ? (
                          <span style={styles.statusActive}><CheckCircle size={14} style={{ marginRight: "4px" }} /> Active</span>
                        ) : (
                          <span style={styles.statusDeactive}><XCircle size={14} style={{ marginRight: "4px" }} /> Frozen</span>
                        )}
                      </td>
                      <td style={styles.tdAction}>
                        <button onClick={() => toggleStatus(client._id)} style={client.isActive ? styles.btnDeactivate : styles.btnActivate}>
                          <Power size={14} style={{ marginRight: "6px" }} /> {client.isActive ? "Suspend" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  layout: { display: "flex", minHeight: "100vh", background: "#0b0f19", color: "#f1f5f9", fontFamily: "'Inter', sans-serif" },
  sidebar: { width: "260px", background: "#111827", padding: "30px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", borderRight: "1px solid #1f2937" },
  adminBadge: { background: "#1e3a8a", color: "#3b82f6", padding: "6px 12px", borderRadius: "6px", display: "inline-block", fontSize: "12px", fontWeight: "700", letterSpacing: "1px" },
  adminName: { color: "#9ca3af", fontSize: "14px", marginTop: "10px" },
  logoutBtn: { display: "flex", alignItems: "center", background: "none", border: "1px solid #374151", color: "#f3f4f6", padding: "10px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "14px", transition: "all 0.2s" },
  mainContent: { flex: 1, padding: "40px" },
  header: { marginBottom: "32px" },
  mainTitle: { fontSize: "28px", fontWeight: "700", color: "#f8fafc", margin: "0 0 6px 0" },
  subTitle: { color: "#6b7280", margin: 0, fontSize: "15px" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "30px" },
  panelCard: { background: "#111827", borderRadius: "12px", border: "1px solid #1f2937", padding: "24px" },
  cardHeader: { display: "flex", alignItems: "center", marginBottom: "20px", borderBottom: "1px solid #1f2937", paddingBottom: "12px" },
  cardTitle: { margin: 0, fontSize: "18px", fontWeight: "600", color: "#e5e7eb" },
  formLayout: { display: "flex", flexDirection: "column", gap: "16px" },
  fieldRow: { display: "flex", flexDirection: "column", gap: "6px" },
  formLabel: { fontSize: "13px", color: "#9ca3af", fontWeight: "500" },
  formInput: { padding: "11px 14px", background: "#1f2937", border: "1px solid #374151", borderRadius: "8px", color: "#f3f4f6", outline: "none", fontSize: "14px" },
  submitBtn: { background: "#3b82f6", color: "#fff", border: "none", padding: "12px", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer", marginTop: "8px" },
  alertBox: { padding: "12px", background: "rgba(59, 130, 246, 0.1)", border: "1px solid #3b82f6", borderRadius: "8px", color: "#60a5fa", fontSize: "14px", marginBottom: "16px" },
  tableWrapper: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  thRow: { borderBottom: "2px solid #1f2937" },
  th: { padding: "12px", color: "#9ca3af", fontSize: "13px", fontWeight: "600" },
  thAction: { padding: "12px", color: "#9ca3af", fontSize: "13px", fontWeight: "600", textAlign: "right" },
  tr: { borderBottom: "1px solid #1f2937" },
  td: { padding: "14px 12px", fontSize: "14px" },
  tdName: { padding: "14px 12px", fontSize: "14px", fontWeight: "600", color: "#f3f4f6" },
  tdEmail: { padding: "14px 12px", fontSize: "14px", color: "#9ca3af" },
  tdAction: { padding: "14px 12px", textAlign: "right" },
  statusActive: { display: "inline-flex", alignItems: "center", color: "#34d399", background: "rgba(52, 211, 153, 0.1)", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "500" },
  statusDeactive: { display: "inline-flex", alignItems: "center", color: "#f87171", background: "rgba(248, 113, 113, 0.1)", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", fontWeight: "500" },
  btnDeactivate: { background: "rgba(248, 113, 113, 0.1)", border: "1px solid rgba(248, 113, 113, 0.2)", color: "#f87171", padding: "6px 12px", borderRadius: "6px", fontSize: "13px", cursor: "pointer", display: "inline-flex", alignItems: "center" },
  btnActivate: { background: "rgba(52, 211, 153, 0.1)", border: "1px solid rgba(52, 211, 153, 0.2)", color: "#34d399", padding: "6px 12px", borderRadius: "6px", fontSize: "13px", cursor: "pointer", display: "inline-flex", alignItems: "center" }
};

export default AdminDashboard;