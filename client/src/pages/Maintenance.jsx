
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { ArrowLeft, Wrench, RefreshCw } from "lucide-react";

function Maintenance() {
  const navigate = useNavigate();

  const [equipment, setEquipment] = useState([]);
  const [reports, setReports] = useState([]);
  const [equipmentId, setEquipmentId] = useState("");
  const [issueTitle, setIssueTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [equipmentResponse, reportResponse] = await Promise.all([
        API.get("/equipment"),
        API.get("/maintenance"),
      ]);

      const equipmentList = equipmentResponse.data.equipment || [];
      setEquipment(equipmentList);
      setReports(reportResponse.data.reports || []);

      if (equipmentList.length > 0 && !equipmentId) {
        setEquipmentId(equipmentList[0]._id);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load maintenance information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!equipmentId) {
      setError("Please select equipment.");
      return;
    }

    try {
      setSubmitting(true);

      await API.post("/maintenance", {
        equipment: equipmentId,
        issueTitle,
        description,
        priority,
      });

      setMessage("Maintenance report submitted successfully!");

      setIssueTitle("");
      setDescription("");
      setPriority("medium");

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to submit maintenance report."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      <button style={styles.backButton} onClick={() => navigate("/student")}>
        <ArrowLeft size={17} /> Back to Dashboard
      </button>

      <h1>Equipment Maintenance</h1>
      <p style={styles.subtitle}>
        Report equipment problems and track maintenance progress.
      </p>

      <section style={styles.card}>
        <h2>Report an Equipment Issue</h2>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Choose Equipment</label>
          <select
            style={styles.input}
            value={equipmentId}
            onChange={(e) => setEquipmentId(e.target.value)}
            required
          >
            <option value="">Select equipment</option>
            {equipment.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name} ({item.equipmentCode})
              </option>
            ))}
          </select>

          <label style={styles.label}>Issue Title</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Example: Display not working"
            value={issueTitle}
            onChange={(e) => setIssueTitle(e.target.value)}
            required
          />

          <label style={styles.label}>Description</label>
          <textarea
            style={styles.textarea}
            placeholder="Describe the equipment problem..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label style={styles.label}>Priority</label>
          <select
            style={styles.input}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            style={styles.submitButton}
            type="submit"
            disabled={submitting || loading || equipment.length === 0}
          >
            {submitting ? "Submitting..." : "Submit Maintenance Report"}
          </button>
        </form>
      </section>

      <section style={styles.card}>
        <div style={styles.headingRow}>
          <h2>My Maintenance Reports</h2>

          <button
            style={styles.refreshButton}
            onClick={fetchData}
            disabled={loading}
          >
            <RefreshCw size={15} /> Refresh
          </button>
        </div>

        {loading && <p>Loading reports...</p>}

        {!loading && !error && reports.length === 0 && (
          <p>No maintenance reports found.</p>
        )}

        {reports.map((report) => (
          <div key={report._id} style={styles.report}>
            <div style={styles.reportHeading}>
              <Wrench size={22} color="#2563eb" />
              <h3>{report.issueTitle}</h3>
            </div>

            <p>
              Equipment: {report.equipment?.name || "Equipment"}
            </p>

            <p>Code: {report.equipment?.equipmentCode || "N/A"}</p>

            <p>Description: {report.description}</p>

            <p>
              Priority: <strong>{report.priority}</strong>
            </p>

            <p>
              Status: <strong>{report.status}</strong>
            </p>

            {report.resolutionNote && (
              <p>Resolution: {report.resolutionNote}</p>
            )}

            <p style={styles.date}>
              Reported: {new Date(report.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </section>

      {error && <p style={styles.error}>{error}</p>}
      {message && <p style={styles.success}>{message}</p>}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fb",
    padding: "35px",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },
  subtitle: {
    color: "#64748b",
    marginBottom: "25px",
  },
  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#e2e8f0",
    marginBottom: "20px",
  },
  card: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "13px",
    marginBottom: "25px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },
  label: {
    display: "block",
    marginTop: "18px",
    marginBottom: "8px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    boxSizing: "border-box",
    resize: "vertical",
  },
  submitButton: {
    marginTop: "22px",
    padding: "12px 18px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },
  headingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
  },
  refreshButton: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "9px 12px",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },
  report: {
    padding: "18px",
    border: "1px solid #e2e8f0",
    borderRadius: "9px",
    marginTop: "16px",
  },
  reportHeading: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  date: {
    color: "#94a3b8",
    fontSize: "13px",
  },
  error: {
    color: "#dc2626",
  },
  success: {
    color: "#15803d",
    fontWeight: "bold",
  },
};

export default Maintenance;
