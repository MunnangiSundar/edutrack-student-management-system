export default function SearchBar({ search, setSearch }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        style={{ width: "100%", padding: "10px" }}
        placeholder="Search by student name or class"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}