export default function Searchbar({ value, onChange }) {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search tasks..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search tasks"
        className="
          w-full
          bg-slate-800
          border
          border-slate-700
          text-white
          rounded-xl
          px-4
          py-3
          shadow-sm
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
        "
      />
    </div>
  );
}