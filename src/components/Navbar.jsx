export default function Navbar() {
  return (
    <header
      style={{
        background: "#0f172a",
        color: "white",
        padding: "20px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>EduTrack</h2>

      <nav style={{ display: "flex", gap: "20px" }}>
        <a href="#dashboard" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </a>
        <a href="#manage" style={{ color: "white", textDecoration: "none" }}>
          Manage Students
        </a>
        <a href="#reports" style={{ color: "white", textDecoration: "none" }}>
          Reports
        </a>
      </nav>
    </header>
  );
}