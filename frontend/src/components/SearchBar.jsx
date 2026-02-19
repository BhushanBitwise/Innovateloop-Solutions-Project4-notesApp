export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search notes..."
      className="w-full p-3 border rounded-lg mb-4"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
