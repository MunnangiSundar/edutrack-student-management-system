export default function ReportSection({ downloadReport }) {
  return (
    <section id="reports" style={{ marginTop: "20px" }}>
      <h2>Reports</h2>
      <button onClick={downloadReport}>
        Download CSV Report
      </button>
    </section>
  );
}