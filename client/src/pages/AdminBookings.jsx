
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, XCircle, RefreshCw } from "lucide-react";
import API from "../services/api";

function AdminBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/bookings");
      setBookings(response.data.bookings || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleApprove = async (id) => {
    try {
      setMessage("");
      setError("");

      await API.put(`/bookings/${id}/approve`);

      setMessage("Booking approved successfully!");
      await fetchBookings();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to approve booking."
      );
    }
  };

  const handleReject = async (id) => {
    if (!rejectionReason.trim()) {
      setError("Please enter a rejection reason.");
      return;
    }

    try {
      setMessage("");
      setError("");

      await API.put(`/bookings/${id}/reject`, {
        rejectionReason: rejectionReason.trim(),
      });

      setMessage("Booking rejected successfully!");
      setRejectingId(null);
      setRejectionReason("");

      await fetchBookings();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to reject booking."
      );
    }
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status}`;
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>BenchBook</h1>
          <p>Admin Booking Management</p>
        </div>

        <button onClick={() => navigate("/admin")}>
          <ArrowLeft size={17} /> Back to Dashboard
        </button>
      </header>

      <main className="dashboard-content">
        <div className="page-heading">
          <div>
            <h2>Booking Requests</h2>
            <p>Review and manage student equipment bookings.</p>
          </div>

          <button onClick={fetchBookings}>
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
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No booking requests found.</p>
        ) : (
          <div className="booking-list">
            {bookings.map((booking) => (
              <div className="booking-card" key={booking._id}>
                <div className="booking-card-header">
                  <div>
                    <h3>
                      {booking.equipment?.name || "Equipment"}
                    </h3>
                    <p>
                      Code: {booking.equipment?.equipmentCode || "N/A"}
                    </p>
                  </div>

                  <span className={getStatusClass(booking.status)}>
                    {booking.status}
                  </span>
                </div>

                <div className="booking-details">
                  <p>
                    <strong>Student:</strong>{" "}
                    {booking.user?.name || "Unknown"}
                  </p>

                  <p>
                    <strong>Student Email:</strong>{" "}
                    {booking.user?.email || "N/A"}
                  </p>

                  <p>
                    <strong>Quantity:</strong> {booking.quantity}
                  </p>

                  <p>
                    <strong>Start:</strong>{" "}
                    {new Date(booking.startTime).toLocaleString()}
                  </p>

                  <p>
                    <strong>End:</strong>{" "}
                    {new Date(booking.endTime).toLocaleString()}
                  </p>

                  <p>
                    <strong>Purpose:</strong> {booking.purpose}
                  </p>

                  {booking.rejectionReason && (
                    <p>
                      <strong>Rejection Reason:</strong>{" "}
                      {booking.rejectionReason}
                    </p>
                  )}
                </div>

                {booking.status === "pending" && (
                  <div className="booking-actions">
                    <button
                      className="approve-button"
                      onClick={() => handleApprove(booking._id)}
                    >
                      <CheckCircle size={16} /> Approve
                    </button>

                    <button
                      className="reject-button"
                      onClick={() => {
                        setRejectingId(booking._id);
                        setRejectionReason("");
                        setError("");
                      }}
                    >
                      <XCircle size={16} /> Reject
                    </button>
                  </div>
                )}

                {rejectingId === booking._id && (
                  <div className="reject-form">
                    <label>Reason for rejection</label>

                    <textarea
                      value={rejectionReason}
                      onChange={(e) =>
                        setRejectionReason(e.target.value)
                      }
                      placeholder="Enter the reason..."
                      rows="3"
                    />

                    <button
                      className="reject-button"
                      onClick={() => handleReject(booking._id)}
                    >
                      Confirm Rejection
                    </button>

                    <button
                      onClick={() => setRejectingId(null)}
                    >
                      Cancel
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

export default AdminBookings;
