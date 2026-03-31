export default function StudentForm({ form, setForm, saveStudent }) {
  return (
    <section id="manage" style={{ marginBottom: "20px" }}>
      <h2>Add / Edit Student</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input
          placeholder="Student Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Class"
          value={form.className}
          onChange={(e) =>
            setForm({ ...form, className: e.target.value })
          }
        />

        <select
          value={form.attendance}
          onChange={(e) =>
            setForm({ ...form, attendance: e.target.value })
          }
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <input
          placeholder="Grade"
          value={form.grade}
          onChange={(e) =>
            setForm({ ...form, grade: e.target.value })
          }
        />

        <button onClick={saveStudent}>
          {form.id ? "Update Student" : "Add Student"}
        </button>
      </div>
    </section>
  );
}