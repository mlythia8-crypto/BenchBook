
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Bookings() {
  const navigate = useNavigate();

  const [equipment, setEquipment] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [formData, setFormData] = useState({
    equipment: "",
    quantity: 1,
    startTime: "",
    endTime: "",
    purpose: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    try {
      const [equipmentResponse, bookingResponse] =
        await Promise.all([
          API.get("/equipment"),
          API.get("/bookings"),
        ]);

      const equipmentData = equipmentResponse.data;
      const bookingData = bookingResponse.data;

      setEquipment(
        Array.isArray(equipmentData)
          ? equipmentData
          : equipmentData.equipment || []
      );

      setBookings(
        Array.isArray(bookingData)
          ? bookingData
          : bookingData.bookings || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load booking information."
      );
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const quantity = Number(formData.quantity);
    const purpose = formData.purpose.trim();

    const start = new Date(formData.startTime);
    const end = new Date(formData.endTime);

    if (!formData.equipment) {
      setError("Please select equipment.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("Quantity must be a positive whole number.");
      return;
    }

    if (
      !formData.startTime ||
      !formData.endTime ||
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      setError("Please enter valid booking dates and times.");
      return;
    }

    if (start.getTime() <= Date.now()) {
      setError("Booking start time must be in the future.");
      return;
    }

    if (end.getTime() <= start.getTime()) {
      setError("End time must be after start time.");
      return;
    }

    if (!purpose) {
      setError("Please enter the purpose of booking.");
      return;
    }

    try {
      setLoading(true);

      await API.post("/bookings", {
        equipment: formData.equipment,
        quantity,
        startTime: start.toISOString(),
        endTime: end.toISOString(),
        purpose,
      });

      setSuccess("Booking request submitted successfully!");

      setFormData({
        equipment: "",
        quantity: 1,
        startTime: "",
        endTime: "",
        purpose: "",
      });

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to submit booking request."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-IN");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "#15803d";
      case "rejected":
        return "#dc2626";
      case "pending":
        return "#d97706";
      default:
        return "#64748b";
    }
  };

  const cardStyle = {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    marginBottom: "24px",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "7px",
    marginBottom: "16px",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
    boxSizing: "border-box",
  };

  const labelStyle = {
    fontWeight: "600",
    display: "block",
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1100px",
        margin: "auto",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      <button
        onClick={() => navigate("/student")}
        style={{
          padding: "9px 16px",
          marginBottom: "20px",
          border: "none",
          borderRadius: "6px",
          background: "#475569",
          color: "white",
          cursor: "pointer",
        }}
      >
        ← Back to Dashboard
      </button>

      <h2>Request Laboratory Equipment</h2>

      <p style={{ color: "#64748b" }}>
        Request laboratory equipment for your practical sessions.
      </p>

      <div style={cardStyle}>
        <h3>Request Equipment</h3>

        {error && (
          <p style={{ color: "#dc2626" }}>{error}</p>
        )}

        {success && (
          <p style={{ color: "#15803d" }}>{success}</p>
        )}

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>
            Choose Equipment
          </label>

          <select
            name="equipment"
            value={formData.equipment}
            onChange={handleChange}
            style={inputStyle}
            required
          >
            <option value="">Select Equipment</option>

            {equipment.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name} ({item.equipmentCode})
              </option>
            ))}
          </select>

          <label style={labelStyle}>
            Quantity
          </label>

          <input
            type="number"
            name="quantity"
            min="1"
            step="1"
            value={formData.quantity}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <label style={labelStyle}>
            Start Date and Time
          </label>

          <input
            type="datetime-local"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <label style={labelStyle}>
            End Date and Time
          </label>

          <input
            type="datetime-local"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <label style={labelStyle}>
            Purpose of Booking
          </label>

          <textarea
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            placeholder="Enter the purpose of booking"
            rows="3"
            style={inputStyle}
            required
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "11px 22px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Submitting..." : "Submit Booking Request"}
          </button>
        </form>
      </div>

      <div style={cardStyle}>
        <h3>My Booking History</h3>

        {bookings.length === 0 ? (
          <p>No booking requests found.</p>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking._id}
              style={{
                border: "1px solid #e2e8f0",
                padding: "16px",
                borderRadius: "8px",
                marginBottom: "15px",
              }}
            >
              <h4>
                {booking.equipment?.name || "Equipment"}
              </h4>

              <p>
                <strong>Quantity:</strong> {booking.quantity}
              </p>

              <p>
                <strong>Start:</strong>{" "}
                {formatDate(booking.startTime)}
              </p>

              <p>
                <strong>End:</strong>{" "}
                {formatDate(booking.endTime)}
              </p>

              <p>
                <strong>Purpose:</strong> {booking.purpose}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    color: getStatusColor(booking.status),
                    fontWeight: "bold",
                    textTransform: "capitalize",
                  }}
                >
                  {booking.status}
                </span>
              </p>

              {booking.status === "rejected" &&
                booking.rejectionReason && (
                  <p style={{ color: "#dc2626" }}>
                    <strong>Reason:</strong>{" "}
                    {booking.rejectionReason}
                  </p>
                )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Bookings;
