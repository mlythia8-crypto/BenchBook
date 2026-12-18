
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  FlaskConical,
  Monitor,
  CalendarDays,
  Wrench,
  LogOut,
  Clock,
  ArrowRight,
} from "lucide-react";

function StudentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const cards = [
    {
      title: "Equipment",
      description: "Browse laboratory equipment and view equipment details.",
      icon: <Monitor size={27} />,
      color: "#dbeafe",
      path: "/equipment",
    },
    {
      title: "My Bookings",
      description: "Create booking requests and track your reservations.",
      icon: <CalendarDays size={27} />,
      color: "#ede9fe",
      path: "/bookings",
    },
    {
      title: "Maintenance",
      description: "Report equipment problems and track maintenance progress.",
      icon: <Wrench size={27} />,
      color: "#ffedd5",
      path: "/maintenance",
    },
    {
      title: "Booking Status",
      description: "Check pending, approved and rejected booking requests.",
      icon: <Clock size={27} />,
      color: "#dcfce7",
      path: "/bookings",
    },
  ];

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <FlaskConical size={30} color="#2563eb" />
          <h2>BenchBook</h2>
        </div>

        <div style={styles.headerRight}>
          <span>{user?.name}</span>

          <button style={styles.logout} onClick={handleLogout}>
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <p style={styles.breadcrumb}>Pages / Student Dashboard</p>

        <section style={styles.welcome}>
          <h1>Welcome, {user?.name}!</h1>

          <p style={styles.subtitle}>
            Your laboratory workspace. Browse equipment, manage bookings
            and report maintenance issues.
          </p>
        </section>

        <h2 style={styles.sectionTitle}>Your Workspace</h2>

        <div style={styles.grid}>
          {cards.map((card) => (
            <button
              key={card.title}
              type="button"
              style={styles.card}
              onClick={() => navigate(card.path)}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                style={{
                  ...styles.iconBox,
                  background: card.color,
                }}
              >
                {card.icon}
              </div>

              <h3>{card.title}</h3>

              <p style={styles.description}>
                {card.description}
              </p>

              <span style={styles.link}>
                Open <ArrowRight size={16} />
              </span>
            </button>
          ))}
        </div>

        <section style={styles.infoSection}>
          <h2>Quick Navigation</h2>
          <p>
            Use the workspace cards above to access your laboratory
            activities.
          </p>
        </section>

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
  },

  header: {
    background: "#ffffff",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #e5e7eb",
    flexWrap: "wrap",
    gap: "15px",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#1e293b",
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

  welcome: {
    marginTop: "20px",
  },

  subtitle: {
    color: "#64748b",
    lineHeight: "1.7",
  },

  sectionTitle: {
    marginTop: "35px",
    color: "#1e293b",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "22px",
    marginTop: "22px",
  },

  card: {
    background: "#ffffff",
    padding: "25px",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
    cursor: "pointer",
    transition: "transform 0.2s",
    textAlign: "left",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#334155",
  },

  description: {
    color: "#64748b",
    lineHeight: "1.6",
    minHeight: "48px",
  },

  link: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    color: "#2563eb",
    fontWeight: "bold",
    marginTop: "18px",
  },

  infoSection: {
    marginTop: "40px",
    padding: "22px",
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    color: "#475569",
  },

  footer: {
    marginTop: "60px",
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "13px",
  },
};

export default StudentDashboard;
