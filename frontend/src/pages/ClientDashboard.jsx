import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, FileText, Download, HardDrive, LogOut } from "lucide-react";
import API from "../api/axios";

const ClientDashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");
  
  const clientName = localStorage.getItem("userName") || "Client Workspace";
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyDocs();
  }, []);

  const fetchMyDocs = async () => {
    try {
      const res = await API.get("/documents");
      setDocuments(res.data);
    } catch (err) {
      console.error("Failed to sync structural repository assets.");
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setMsg("Please choose a file first.");

    setUploading(true);
    setMsg("");
    
    const formData = new FormData();
    formData.append("title", title);
    formData.append("file", file);

    try {
      await API.post("/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMsg("⚡ File dispatched and tracked inside vault successfully!");
      setTitle("");
      setFile(null);
      // Reset html field explicitly
      document.getElementById("file-input").value = "";
      fetchMyDocs();
    } catch (err) {
      setMsg("System rejection parameter mismatch.");
    } finally {
      setUploading(false);
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={styles.layout}>
      {/* Top Banner Control Header */}
      <div style={styles.navbar}>
        <div style={styles.brandRow}>
          <div style={styles.navLogo}>DMS</div>
          <span style={styles.navClientName}>{clientName} Vault Space</span>
        </div>
        <button onClick={handleLogout} style={styles.logoutLink}>
          <LogOut size={16} style={{ marginRight: "6px" }} /> Exit Space
        </button>
      </div>

      <div style={styles.contentContainer}>
        {/* Metric Banner Card */}
        <div style={styles.metricCard}>
          <HardDrive size={24} style={{ color: "#3b82f6", marginRight: "12px" }} />
          <div>
            <h4 style={{ margin: 0, fontSize: "16px", color: "#f1f5f9" }}>Cloud Vault Tracking Data</h4>
            <p style={{ margin: "2px 0 0 0", fontSize: "13px", color: "#64748b" }}>You have secure ownership of {documents.length} structured files.</p>
          </div>
        </div>

        <div style={styles.actionGrid}>
          {/* Upload Form Panel Layout */}
          <div style={styles.actionCard}>
            <h3 style={styles.panelTitle}>Upload Core Asset</h3>
            {msg && <div style={styles.statusLabel}>{msg}</div>}
            
            <form onSubmit={handleUpload} style={styles.uploadForm}>
              <div style={styles.inputStack}>
                <label style={styles.fieldLabel}>Document Display Title</label>
                <input type="text" placeholder="e.g., Audit Report Q2" value={title} onChange={(e) => setTitle(e.target.value)} style={styles.textField} />
              </div>

              <div style={styles.fileDropArea}>
                <UploadCloud size={32} style={{ color: "#475569", marginBottom: "10px" }} />
                <label htmlFor="file-input" style={styles.filePickBtn}>Select Local Asset</label>
                <input id="file-input" type="file" onChange={handleFileChange} required style={{ display: "none" }} />
                {file && <span style={styles.chosenFileName}>{file.name}</span>}
              </div>

              <button type="submit" disabled={uploading} style={styles.executeUploadBtn}>
                {uploading ? "Securing Stream..." : "Dispatch Document"}
              </button>
            </form>
          </div>

          {/* Asset Viewer Container List */}
          <div style={styles.actionCard}>
            <h3 style={styles.panelTitle}>Indexed Document Stream</h3>
            <div style={styles.fileStreamList}>
              {documents.length === 0 ? (
                <p style={styles.emptyText}>No repository tracking vectors found in this directory slice.</p>
              ) : (
                documents.map((doc) => (
                  <div key={doc._id} style={styles.fileListItem}>
                    <div style={styles.fileMetaDetails}>
                      <div style={styles.iconCircle}><FileText size={18} style={{ color: "#60a5fa" }} /></div>
                      <div style={{ marginLeft: "14px" }}>
                        <div style={styles.docTitle}>{doc.title}</div>
                        <div style={styles.docSub}>{formatSize(doc.fileSize)} • {new Date(doc.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                    {/* Access point to request assets through backend exposed path link */}
                    <a href={`http://localhost:5000/${doc.filePath}`} target="_blank" rel="noreferrer" style={styles.downloadIconLink}>
                      <Download size={18} />
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  layout: { minHeight: "100vh", background: "#090d16", color: "#f8fafc", fontFamily: "'Inter', sans-serif" },
  navbar: { height: "70px", background: "#111827", borderBottom: "1px solid #1f2937", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px" },
  brandRow: { display: "flex", alignItems: "center", gap: "16px" },
  navLogo: { background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", color: "#fff", fontWeight: "700", padding: "6px 12px", borderRadius: "6px", fontSize: "14px" },
  navClientName: { fontSize: "16px", fontWeight: "600", color: "#e2e8f0" },
  logoutLink: { display: "flex", alignItems: "center", background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "14px", fontWeight: "500" },
  contentContainer: { maxWidth: "1200px", margin: "0 auto", padding: "40px" },
  metricCard: { background: "#111827", border: "1px solid #1f2937", borderRadius: "12px", padding: "20px", display: "flex", alignItems: "center", marginBottom: "30px" },
  actionGrid: { display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "30px" },
  actionCard: { background: "#111827", border: "1px solid #1f2937", borderRadius: "12px", padding: "26px" },
  panelTitle: { margin: "0 0 20px 0", fontSize: "18px", fontWeight: "600", color: "#f1f5f9" },
  uploadForm: { display: "flex", flexDirection: "column", gap: "20px" },
  inputStack: { display: "flex", flexDirection: "column", gap: "6px" },
  fieldLabel: { fontSize: "13px", color: "#94a3b8" },
  textField: { padding: "12px", background: "#1f2937", border: "1px solid #374151", borderRadius: "8px", color: "#f8fafc", outline: "none", fontSize: "14px" },
  fileDropArea: { border: "2px dashed #374151", borderRadius: "8px", padding: "30px", display: "flex", flexDirection: "column", alignItems: "center", background: "#0f172a" },
  filePickBtn: { background: "#1f2937", padding: "8px 16px", borderRadius: "6px", fontSize: "13px", color: "#cbd5e1", cursor: "pointer", border: "1px solid #374151", fontWeight: "500" },
  chosenFileName: { marginTop: "10px", fontSize: "13px", color: "#34d399", textAlign: "center" },
  executeUploadBtn: { background: "#2563eb", color: "#fff", border: "none", padding: "12px", borderRadius: "8px", fontWeight: "600", cursor: "pointer", fontSize: "15px" },
  statusLabel: { padding: "10px", background: "rgba(37, 99, 235, 0.1)", color: "#60a5fa", border: "1px solid rgba(37, 99, 235, 0.2)", borderRadius: "6px", fontSize: "13px" },
  fileStreamList: { display: "flex", flexDirection: "column", gap: "12px", maxHvh: "500px", overflowY: "auto" },
  fileListItem: { background: "#1f2937", border: "1px solid #2d3748", borderRadius: "8px", padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  fileMetaDetails: { display: "flex", alignItems: "center" },
  iconCircle: { width: "38px", height: "38px", background: "#111827", borderRadius: "8px", display: "flex", alignItems: "center", justifyContext: "center", justifyContent:"center" },
  docTitle: { fontSize: "14px", fontWeight: "600", color: "#f1f5f9" },
  docSub: { fontSize: "12px", color: "#64748b", marginTop: "2px" },
  downloadIconLink: { color: "#94a3b8", transition: "color 0.2s", display: "flex", alignItems: "center", cursor: "pointer" },
  emptyText: { color: "#475569", fontSize: "14px", textAlign: "center", padding: "40px 0" }
};

export default ClientDashboard;