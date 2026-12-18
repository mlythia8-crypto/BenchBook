
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Monitor, ArrowLeft, RefreshCw } from "lucide-react";

function Equipment() {
  const navigate = useNavigate();

  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEquipment = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/equipment");

      setEquipment(response.data.equipment || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load equipment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f7fb",
      padding: "35px",
      fontFamily: "Arial, sans-serif"
    }}>
      <button onClick={() => navigate("/student")}>
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <h1 style={{ color: "#1e293b" }}>Laboratory Equipment</h1>
      <p style={{ color: "#64748b" }}>
        Browse the equipment registered in your laboratory.
      </p>

      <button onClick={fetchEquipment} disabled={loading}>
        <RefreshCw size={16} /> Refresh
      </button>

      {loading && <p>Loading equipment...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && equipment.length === 0 && (
        <p>No equipment found.</p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "25px"
      }}>
        {equipment.map((item) => (
          <div
            key={item._id}
            style={{
              background: "white",
              padding: "22px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
            }}
          >
            <Monitor size={28} color="#2563eb" />

            <h3>{item.name}</h3>

            <p>Code: {item.equipmentCode}</p>
            <p>Category: {item.category}</p>
            <p>Location: {item.location}</p>
            <p>Total quantity: {item.totalQuantity}</p>
            <p>Under maintenance: {item.maintenanceQuantity}</p>

            <span style={{
              color: item.condition === "good" ? "green" : "#d97706",
              fontWeight: "bold"
            }}>
              Condition: {item.condition}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Equipment;
