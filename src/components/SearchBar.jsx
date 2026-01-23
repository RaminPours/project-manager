export default function SearchBar({ value, onChange }) {
  return (
    <div>
      <input
      type="text"
      placeholder="Zoek een project..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />      
    </div>
  );
}