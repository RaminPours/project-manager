export default function SearchBar({ value, onChange }) {
  return (
    <div>
      <h2>Search Results</h2>
      <input
      type="text"
      placeholder="Zoek een project..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />      
    </div>
  );
}