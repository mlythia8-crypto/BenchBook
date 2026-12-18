
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  ArrowLeft,
  Monitor,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  X,
} from "lucide-react";

function ManageEquipment() {
  const navigate = useNavigate();

  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const emptyForm = {
    name: "",
    equipmentCode: "",
    category: "",
    description: "",
    totalQuantity: 1,
    maintenanceQuantity: 0,
    location: "",
    condition: "good",
  };

  const [form, setForm] = useState(emptyForm);

  const fetchEquipment = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/equipment");
      setEquipment(response.data.equipment || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load equipment."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingId(item._id);

    setForm({
      name: item.name || "",
      equipmentCode: item.equipmentCode || "",
      category: item.category || "",
      description: item.description || "",
      totalQuantity: item.totalQuantity,
      maintenanceQuantity: item.maintenanceQuantity || 0,
      location: item.location || "",
      condition: item.condition || "good",
    });

    setError("");
    setMessage("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const total = Number(form.totalQuantity);
    const maintenance = Number(form.maintenanceQuantity);

    if (
      !Number.isInteger(total) ||
      !Number.isInteger(maintenance) ||
      total < 1 ||
      maintenance < 0 ||
      maintenance > total
    ) {
      setError(
        "Enter valid quantities. Maintenance quantity cannot exceed total quantity."
      );
      return;
    }

    const payload = {
      ...form,
      totalQuantity: total,
      maintenanceQuantity: maintenance,
    };

    try {
      setSubmitting(true);

      if (editingId) {
        await API.put(`/equipment/${editingId}`, payload);
        setMessage("Equipment updated successfully!");
      } else {
        await API.post("/equipment", payload);
        setMessage("Equipment added successfully!");
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);

      await fetchEquipment();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save equipment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this equipment?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await API.delete(`/equipment/${id}`);

      setMessage("Equipment deleted successfully!");
      await fetchEquipment();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete equipment."
      );
    }
  };

  return (
    <div style={styles.page}>
      <button
        style={styles.backButton}
        onClick={() => navigate("/admin")}
      >
        <ArrowLeft size={17} /> Back to Admin Dashboard
      </button>

      <div style={styles.headingRow}>
        <div>
          <h1>Manage Equipment</h1>
          <p style={styles.subtitle}>
            Add, update and manage laboratory equipment.
          </p>
        </div>

        <button style={styles.addButton} onClick={openAddForm}>
          <Plus size={17} /> Add Equipment
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}
      {message && <p style={styles.success}>{message}</p>}

      {showForm && (
        <section style={styles.formCard}>
          <div style={styles.headingRow}>
            <h2>{editingId ? "Edit Equipment" : "Add New Equipment"}</h2>

            <button
              style={styles.closeButton}
              type="button"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={styles.formGrid}>
              <div>
                <label style={styles.label}>Equipment Name</label>
                <input
                  style={styles.input}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Equipment Code</label>
                <input
                  style={styles.input}
                  name="equipmentCode"
                  value={form.equipmentCode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Category</label>
                <input
                  style={styles.input}
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Location</label>
                <input
                  style={styles.input}
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Total Quantity</label>
                <input
                  style={styles.input}
                  type="number"
                  name="totalQuantity"
                  min="1"
                  value={form.totalQuantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Under Maintenance</label>
                <input
                  style={styles.input}
                  type="number"
                  name="maintenanceQuantity"
                  min="0"
                  value={form.maintenanceQuantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Condition</label>
                <select
                  style={styles.input}
                  name="condition"
                  value={form.condition}
                  onChange={handleChange}
                >
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                  <option value="poor">Poor</option>
                </select>
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <label style={styles.label}>Description</label>
                <textarea
                  style={styles.textarea}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter equipment description"
                />
              </div>
            </div>

            <div style={styles.formActions}>
              <button
                style={styles.saveButton}
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Saving..."
                  : editingId
                    ? "Update Equipment"
                    : "Save Equipment"}
              </button>

              <button
                style={styles.cancelButton}
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      <section style={styles.listCard}>
        <div style={styles.headingRow}>
          <h2>Equipment Inventory ({equipment.length})</h2>

          <button
            style={styles.refreshButton}
            onClick={fetchEquipment}
            disabled={loading}
          >
            <RefreshCw size={15} /> Refresh
          </button>
        </div>

        {loading && <p>Loading equipment...</p>}

        {!loading && equipment.length === 0 && (
          <p>No equipment registered yet.</p>
        )}

        <div style={styles.grid}>
          {equipment.map((item) => (
            <div key={item._id} style={styles.equipmentCard}>
              <div style={styles.cardHeading}>
                <Monitor size={27} color="#2563eb" />

                <span style={styles.condition}>
                  {item.condition}
                </span>
              </div>

              <h3>{item.name}</h3>

              <p>Code: {item.equipmentCode}</p>
              <p>Category: {item.category}</p>
              <p>Location: {item.location}</p>
              <p>Total quantity: {item.totalQuantity}</p>
              <p>Under maintenance: {item.maintenanceQuantity}</p>

              <p style={styles.description}>{item.description}</p>

              <div style={styles.actions}>
                <button
                  style={styles.editButton}
                  onClick={() => openEditForm(item)}
                >
                  <Pencil size={15} /> Edit
                </button>

                <button
                  style={styles.deleteButton}
                  onClick={() => handleDelete(item._id)}
                >
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "35px",
    background: "#f5f7fb",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },
  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#e2e8f0",
    cursor: "pointer",
    marginBottom: "22px",
  },
  headingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  subtitle: {
    color: "#64748b",
  },
  addButton: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "12px 17px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  formCard: {
    background: "white",
    padding: "25px",
    borderRadius: "13px",
    marginTop: "25px",
  },
  listCard: {
    background: "white",
    padding: "25px",
    borderRadius: "13px",
    marginTop: "25px",
  },
  closeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginTop: "20px",
  },
  label: {
    display: "block",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    padding: "11px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: "85px",
    padding: "11px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    boxSizing: "border-box",
  },
  formActions: {
    display: "flex",
    gap: "12px",
    marginTop: "22px",
  },
  saveButton: {
    padding: "11px 18px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "11px 18px",
    background: "#e2e8f0",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "22px",
  },
  equipmentCard: {
    border: "1px solid #e2e8f0",
    borderRadius: "11px",
    padding: "20px",
  },
  cardHeading: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  condition: {
    background: "#dcfce7",
    color: "#166534",
    padding: "5px 9px",
    borderRadius: "6px",
    fontSize: "12px",
    textTransform: "capitalize",
  },
  description: {
    color: "#64748b",
    fontSize: "13px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "18px",
  },
  editButton: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "9px 12px",
    background: "#dbeafe",
    color: "#1d4ed8",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },
  deleteButton: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "9px 12px",
    background: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },
  error: {
    color: "#dc2626",
    marginTop: "15px",
  },
  success: {
    color: "#15803d",
    marginTop: "15px",
  },
};

export default ManageEquipment;
