import React, { useEffect, useMemo, useState } from "react";
import {
  Moon,
  Sun,
  LogIn,
  Users,
  FileText,
  Search,
  Trash2,
  Download,
  PlusCircle,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function App() {
  const [dark, setDark] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [search, setSearch] = useState("");

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("edutrack_students");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "Rahul", className: "10th", attendance: "Present", grade: "A" },
          { id: 2, name: "Priya", className: "9th", attendance: "Absent", grade: "B+" },
          { id: 3, name: "Kiran", className: "8th", attendance: "Present", grade: "A+" },
        ];
  });

  const [form, setForm] = useState({
    name: "",
    className: "",
    attendance: "Present",
    grade: "",
  });

  useEffect(() => {
    localStorage.setItem("edutrack_students", JSON.stringify(students));
  }, [students]);

  const presentCount = students.filter((s) => s.attendance === "Present").length;
  const attendance = students.length
    ? Math.round((presentCount / students.length) * 100)
    : 0;

  const filteredStudents = useMemo(() => {
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.className.toLowerCase().includes(search.toLowerCase())
    );
  }, [students, search]);

  const attendanceData = [
    { name: "Present", value: presentCount },
    { name: "Absent", value: students.length - presentCount },
  ];

  const classData = [...new Set(students.map((s) => s.className))].map((cls) => ({
    className: cls,
    count: students.filter((s) => s.className === cls).length,
  }));

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const addStudent = () => {
    if (!form.name || !form.className || !form.grade) {
      alert("Fill all fields");
      return;
    }

    setStudents([...students, { ...form, id: Date.now() }]);
    setForm({
      name: "",
      className: "",
      attendance: "Present",
      grade: "",
    });
  };

  const downloadCSV = () => {
    const csv = [
      ["Name", "Class", "Attendance", "Grade"],
      ...students.map((s) => [s.name, s.className, s.attendance, s.grade]),
    ]
      .map((r) => r.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "student-report.csv";
    a.click();
  };

  const baseInput = {
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1",
    minWidth: "160px",
  };

  const primaryButton = {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
  };

  const cardStyle = {
    flex: 1,
    padding: "20px",
    borderRadius: "16px",
    background: dark ? "#1e293b" : "white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  };

  const chartCard = {
    flex: 1,
    background: dark ? "#1e293b" : "white",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: dark ? "#0f172a" : "#f8fafc",
        color: dark ? "white" : "black",
        padding: "40px",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      {!loggedIn ? (
        <div style={{ textAlign: "center" }}>
          <h1><LogIn size={28} /> EduTrack Login</h1>
          <button onClick={() => setLoggedIn(true)}>Login</button>
        </div>
      ) : (
        <div>
          <button onClick={() => setDark(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>

          <h1 style={{ margin: "20px 0", fontSize: "32px", fontWeight: 700 }}>🎓 EduTrack Dashboard</h1>
          <p style={{ marginTop: "-10px", marginBottom: "20px", opacity: 0.8 }}>Professional student analytics and management portal</p>

          <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
            <div style={cardStyle}>
              <Users />
              <h3>Total Students</h3>
              <p>{students.length}</p>
            </div>
            <div style={cardStyle}>
              <h3>Attendance</h3>
              <p>{attendance}%</p>
            </div>
            <div style={cardStyle}>
              <FileText />
              <h3>Reports Ready</h3>
              <p>{students.length}</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
            <div style={chartCard}>
              <h3>Attendance Analytics</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={attendanceData} dataKey="value" outerRadius={80} label>
                    <Cell />
                    <Cell />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={chartCard}>
              <h3>Class-wise Students</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={classData}>
                  <XAxis dataKey="className" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <input
              style={baseInput}
              placeholder="Student Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              style={baseInput}
              placeholder="Class"
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
            />
            <input
              style={baseInput}
              placeholder="Grade"
              value={form.grade}
              onChange={(e) => setForm({ ...form, grade: e.target.value })}
            />
            <button style={{ ...primaryButton, background: dark ? "#334155" : "#0f172a", color: "white" }} onClick={addStudent}>
              <PlusCircle size={16} /> Add
            </button>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <Search size={18} />
            <input
              style={{ ...baseInput, marginLeft: "10px", width: "280px" }}
              placeholder="Search by name or class"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table border="1" cellPadding="10" style={{ width: "100%", background: dark ? "#1e293b" : "white" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Class</th>
                <th>Attendance</th>
                <th>Grade</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.className}</td>
                  <td>{s.attendance}</td>
                  <td>{s.grade}</td>
                  <td>
                    <button onClick={() => deleteStudent(s.id)}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <br />

          <button style={{ ...primaryButton, background: dark ? "#334155" : "#0f172a", color: "white" }} onClick={downloadCSV}>
            <Download size={16} /> Download CSV
          </button>
        </div>
      )}
    </div>
  );
}
