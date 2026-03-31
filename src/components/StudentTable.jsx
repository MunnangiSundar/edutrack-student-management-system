export default function StudentTable({
  students,
  editStudent,
  deleteStudent,
}) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        background: "white",
      }}
      border="1"
      cellPadding="10"
    >
      <thead>
        <tr>
          <th>Name</th>
          <th>Class</th>
          <th>Attendance</th>
          <th>Grade</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.className}</td>
            <td>{student.attendance}</td>
            <td>{student.grade}</td>
            <td>
              <button onClick={() => editStudent(student)}>
                Edit
              </button>{" "}
              <button onClick={() => deleteStudent(student.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}