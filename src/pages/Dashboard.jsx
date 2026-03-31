import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import StudentForm from "../components/StudentForm";
import SearchBar from "../components/SearchBar";
import StudentTable from "../components/StudentTable";
import ReportSection from "../components/ReportSection";

const defaultStudents = [
  {
    id: 1,
    name: "Rahul",
    className: "10th",
    attendance: "Present",
    grade: "A",
  },
  {
    id: 2,
    name: "Priya",
    className: "9th",
    attendance: "Absent",
    grade: "B+",
  },
];

export default function Dashboard() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("edutrack_students");
    return saved ? JSON.parse(saved) : defaultStudents;
  });

  const [form, setForm] = useState({
    id: null,
    name: "",
    className: "",
    attendance: "Present",
    grade: "",
  });

  const [search, setSearch] = useState("");

  // save in localStorage
  useEffect(() => {
    localStorage.setItem("edutrack_students", JSON.stringify(students));
  }, [students]);

  // search filter
  const filteredStudents = useMemo(() => {
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.className.toLowerCase().includes(search.toLowerCase())
    );
  }, [students, search]);

  // add or update
  const saveStudent = () => {
    if (!form.name || !form.className || !form.grade) {
      alert("Please fill all fields");
      return;
    }

    if (form.id) {
      const updated = students.map((student) =>
        student.id === form.id ? form : student
      );
      setStudents(updated);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }

    setForm({
      id: null,
      name: "",
      className: "",
      attendance: "Present",
      grade: "",
    });
  };

  // edit
  const editStudent = (student) => {
    setForm(student);
  };

  // delete
  const deleteStudent = (id) => {
    const updated = students.filter(
      (student) => student.id !== id
    );
    setStudents(updated);
  };

  // download CSV
  const downloadReport = () => {
    const csv = [
      ["Name", "Class", "Attendance", "Grade"],
      ...students.map((student) => [
        student.name,
        student.className,
        student.attendance,
        student.grade,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "student-report.csv";
    a.click();
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        background: "#f8fafc",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
    >
      <Navbar />

      <div style={{ padding: "30px" }}>
        <DashboardCards students={students} />

        <StudentForm
          form={form}
          setForm={setForm}
          saveStudent={saveStudent}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <StudentTable
          students={filteredStudents}
          editStudent={editStudent}
          deleteStudent={deleteStudent}
        />

        <ReportSection
          downloadReport={downloadReport}
        />
      </div>
    </div>
  );
}