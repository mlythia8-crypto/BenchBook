
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw, History } from "lucide-react";
import API from "../services/api";

function AdminMaintenance() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updates, setUpdates] = useState({});
  const [selectedLogs, setSelectedLogs] = useState(null);
  const [logs, setLogs] = useState([]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/maintenance");
      setReports(response.data.reports || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load maintenance reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleUpdate = async (reportId) => {
    const update = updates[reportId] || {};

    if (!update.status) {
      setError("Please select a maintenance status.");
      return;
    }

    if (
      update.status === "resolved" &&
      !update.resolutionNote?.trim()
    ) {
      setError("Please enter a resolution note.");
      return;
    }

    try {
      setError("");
      setMessage("");

      await API.put(`/maintenance/${reportId}/status`, {
        status: update.status,
        resolutionNote: update.resolutionNote || "",
      });

      setMessage("Maintenance status updated successfully!");
      await fetchReports();

      setUpdates((previous) => ({
        ...previous,
        [reportId]: {},
      }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update maintenance status."
      );
    }
  };

  const handleViewLogs = async (reportId) => {
    try {
      setError("");

      const response = await API.get(
        `/maintenance/${reportId}/logs`
      );

      setLogs(response.data.logs || []);
      setSelectedLogs(reportId);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load maintenance history."
      );
    }
  };

  const updateField = (reportId, field, value) => {
    setUpdates((previous) => ({
      ...previous,
      [reportId]: {
        ...previous[reportId],
        [field]: value,
      },
    }));
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>BenchBook</h1>
          <p>Admin Maintenance Management</p>
        </div>

        <button onClick={() => navigate("/admin")}>
          <ArrowLeft size={17} /> Back to Dashboard
        </button>
      </header>

      <main className="dashboard-content">
        <div className="page-heading">
          <div>
            <h2>Maintenance Reports</h2>
            <p>
              Review equipment issues and manage maintenance progress.
            </p>
          </div>

          <button onClick={fetchReports}>
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {message && (
          <div className="success-message">{message}</div>
        )}

        {error && (
          <div className="error-message">{error}</div>
        )}

        {loading ? (
          <p>Loading maintenance reports...</p>
        ) : reports.length === 0 ? (
          <p>No maintenance reports found.</p>
        ) : (
          <div className="booking-list">
            {reports.map((report) => (
              <div className="booking-card" key={report._id}>
                <div className="booking-card-header">
                  <div>
                    <h3>{report.issueTitle}</h3>
                    <p>
                      {report.equipment?.name || "Equipment"} (
                      {report.equipment?.equipmentCode || "N/A"})
                    </p>
                  </div>

                  <span
                    className={`status-badge status-${report.status}`}
                  >
                    {report.status}
                  </span>
                </div>

                <div className="booking-details">
                  <p>
                    <strong>Reported by:</strong>{" "}
                    {report.reportedBy?.name || "Unknown"}
                  </p>

                  <p>
                    <strong>Priority:</strong> {report.priority}
                  </p>

                  <p>
                    <strong>Description:</strong> {report.description}
                  </p>

                  <p>
                    <strong>Reported on:</strong>{" "}
                    {new Date(report.createdAt).toLocaleString()}
                  </p>

                  {report.resolutionNote && (
                    <p>
                      <strong>Resolution Note:</strong>{" "}
                      {report.resolutionNote}
                    </p>
                  )}
                </div>

                {report.status !== "resolved" && (
                  <div className="reject-form">
                    <label>Update Status</label>

                    <select
                      value={updates[report._id]?.status || ""}
                      onChange={(e) =>
                        updateField(
                          report._id,
                          "status",
                          e.target.value
                        )
                      }
                    >
                      <option value="">Select status</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>

                    {updates[report._id]?.status === "resolved" && (
                      <>
                        <label>Resolution Note</label>

                        <textarea
                          rows="3"
                          value={
                            updates[report._id]?.resolutionNote || ""
                          }
                          onChange={(e) =>
                            updateField(
                              report._id,
                              "resolutionNote",
                              e.target.value
                            )
                          }
                          placeholder="Describe how the issue was resolved..."
                        />
                      </>
                    )}

                    <button
                      className="approve-button"
                      onClick={() => handleUpdate(report._id)}
                    >
                      Update Maintenance
                    </button>
                  </div>
                )}

                <button
                  onClick={() => handleViewLogs(report._id)}
                >
                  <History size={16} /> View History
                </button>

                {selectedLogs === report._id && (
                  <div className="maintenance-history">
                    <h4>Maintenance History</h4>

                    {logs.length === 0 ? (
                      <p>No history found.</p>
                    ) : (
                      logs.map((log) => (
                        <div key={log._id}>
                          <p>
                            <strong>
                              {log.previousStatus} → {log.newStatus}
                            </strong>
                          </p>

                          <p>
                            Updated by:{" "}
                            {log.updatedBy?.name || "Unknown"}
                          </p>

                          {log.note && <p>Note: {log.note}</p>}

                          <p>
                            {new Date(log.createdAt).toLocaleString()}
                          </p>
                        </div>
                      ))
                    )}

                    <button
                      onClick={() => setSelectedLogs(null)}
                    >
                      Close History
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminMaintenance;
