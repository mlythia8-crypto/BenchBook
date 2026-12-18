
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import {
  FlaskConical,
  Monitor,
  CalendarDays,
  Clock,
  Wrench,
  LogOut,
  RefreshCw,
  Package,
  ClipboardList,
  Settings,
} from "lucide-react";

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [equipment, setEquipment] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [equipmentResponse, bookingResponse, maintenanceResponse] =
        await Promise.all([
          API.get("/equipment"),
          API.get("/bookings"),
          API.get("/maintenance"),
        ]);

      setEquipment(equipmentResponse.data.equipment || []);
      setBookings(bookingResponse.data.bookings || []);
      setReports(maintenanceResponse.data.reports || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;

  const activeReports = reports.filter(
    (report) => report.status !== "resolved"
  ).length;

  const stats = [
    {
      title: "Total Equipment",
      value: equipment.length,
      icon: <Monitor size={25} />,
      color: "#dbeafe",
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: <CalendarDays size={25} />,
      color: "#ede9fe",
    },
    {
      title: "Pending Bookings",
      value: pendingBookings,
      icon: <Clock size={25} />,
      color: "#fef3c7",
    },
    {
      title: "Active Maintenance",
      value: activeReports,
      icon: <Wrench size={25} />,
      color: "#ffedd5",
    },
  ];

  const navigationItems = [
    {
      title: "Equipment Management",
      description: "Add, edit and manage laboratory equipment.",
      icon: <Package size={25} />,
      path: "/admin/equipment",
    },
    {
      title: "Booking Management",
      description: "Review, approve and reject student bookings.",
      icon: <ClipboardList size={25} />,
      path: "/admin/bookings",
    },
    {
      title: "Maintenance Management",
      description: "Track equipment issues and maintenance progress.",
      icon: <Settings size={25} />,
      path: "/admin/maintenance",
    },
  ];

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <FlaskConical size={30} color="#2563eb" />
          <h2>BenchBook</h2>
          <span style={styles.adminLabel}>ADMIN</span>
        </div>

        <div style={styles.headerRight}>
          <span>{user?.name}</span>
          <button style={styles.logout} onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <p style={styles.breadcrumb}>Pages / Admin Dashboard</p>

        <h1>Welcome, {user?.name}!</h1>

        <p style={styles.subtitle}>
          Manage laboratory equipment, bookings and maintenance activities.
        </p>

        <div style={styles.headingRow}>
          <h2>Dashboard Overview</h2>

          <button
            style={styles.refresh}
            onClick={fetchDashboardData}
            disabled={loading}
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {loading && <p>Loading dashboard...</p>}

        {error && <p style={styles.error}>{error}</p>}

        {!loading && !error && (
          <>
            <div style={styles.grid}>
              {stats.map((stat) => (
                <div key={stat.title} style={styles.statCard}>
                  <div
                    style={{
                      ...styles.iconBox,
                      background: stat.color,
                    }}
                  >
                    {stat.icon}
                  </div>

                  <div>
                    <p style={styles.statTitle}>{stat.title}</p>
                    <h2 style={styles.statValue}>{stat.value}</h2>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.section}>
              <h2>Quick Navigation</h2>

              <div style={styles.navigationGrid}>
                {navigationItems.map((item) => (
                  <button
                    key={item.path}
                    style={styles.navigationCard}
                    onClick={() => navigate(item.path)}
                  >
                    <div style={styles.navigationIcon}>
                      {item.icon}
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span style={styles.openLink}>Open Management →</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.section}>
              <h2>Recent Booking Requests</h2>

              {bookings.length === 0 && (
                <p>No booking requests found.</p>
              )}

              {bookings.slice(0, 5).map((booking) => (
                <div key={booking._id} style={styles.activity}>
                  <div>
                    <strong>
                      {booking.equipment?.name || "Equipment"}
                    </strong>
                    <p style={styles.detail}>
                      Quantity: {booking.quantity} ·{" "}
                      {booking.user?.name || "Student"}
                    </p>
                  </div>

                  <span style={styles.status}>
                    {booking.status}
                  </span>
                </div>
              ))}
            </div>

            <div style={styles.section}>
              <h2>Recent Maintenance Reports</h2>

              {reports.length === 0 && (
                <p>No maintenance reports found.</p>
              )}

              {reports.slice(0, 5).map((report) => (
                <div key={report._id} style={styles.activity}>
                  <div>
                    <strong>{report.issueTitle}</strong>
                    <p style={styles.detail}>
                      {report.equipment?.name || "Equipment"} · Priority:{" "}
                      {report.priority}
                    </p>
                  </div>

                  <span style={styles.status}>
                    {report.status}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        <footer style={styles.footer}>
          © 2026 BenchBook. Laboratory Equipment Management System.
        </footer>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f7fb",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },
  header: {
    background: "#ffffff",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #e5e7eb",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  adminLabel: {
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "5px 9px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: "bold",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    color: "#475569",
  },
  logout: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    background: "#fee2e2",
    color: "#b91c1c",
    cursor: "pointer",
  },
  main: {
    padding: "35px 40px",
  },
  breadcrumb: {
    color: "#94a3b8",
    fontSize: "13px",
  },
  subtitle: {
    color: "#64748b",
  },
  headingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "35px",
  },
  refresh: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "10px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#e2e8f0",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "22px",
  },
  statCard: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "13px",
    display: "flex",
    alignItems: "center",
    gap: "17px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },
  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  statTitle: {
    color: "#64748b",
    fontSize: "14px",
    margin: "0 0 7px",
  },
  statValue: {
    margin: 0,
    fontSize: "25px",
  },
  section: {
    background: "#ffffff",
    padding: "24px",
    borderRadius: "13px",
    marginTop: "25px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },
  navigationGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginTop: "20px",
  },
  navigationCard: {
    textAlign: "left",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
    cursor: "pointer",
    color: "#1e293b",
  },
  navigationIcon: {
    color: "#2563eb",
    marginBottom: "12px",
  },
  openLink: {
    display: "inline-block",
    marginTop: "10px",
    color: "#2563eb",
    fontSize: "13px",
    fontWeight: "bold",
  },
  activity: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    padding: "16px 0",
    borderBottom: "1px solid #e2e8f0",
  },
  detail: {
    color: "#64748b",
    fontSize: "13px",
    marginBottom: 0,
  },
  status: {
    background: "#f1f5f9",
    padding: "6px 10px",
    borderRadius: "7px",
    fontSize: "12px",
    textTransform: "capitalize",
  },
  error: {
    color: "#dc2626",
  },
  footer: {
    marginTop: "55px",
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "13px",
  },
};

export default AdminDashboard;
