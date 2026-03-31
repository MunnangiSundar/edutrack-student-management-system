export default function DashboardCards({ students }) {
  const presentCount = students.filter(
    (student) => student.attendance === "Present"
  ).length;

  const attendancePercentage =
    students.length > 0
      ? Math.round((presentCount / students.length) * 100)
      : 0;

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    flex: 1,
  };

  return (
    <div
      id="dashboard"
      style={{ display: "flex", gap: "20px", margin: "20px 0" }}
    >
      <div style={cardStyle}>
        <h3>Total Students</h3>
        <p>{students.length}</p>
      </div>

      <div style={cardStyle}>
        <h3>Attendance</h3>
        <p>{attendancePercentage}%</p>
      </div>

      <div style={cardStyle}>
        <h3>Reports Ready</h3>
        <p>{students.length}</p>
      </div>
    </div>
  );
}