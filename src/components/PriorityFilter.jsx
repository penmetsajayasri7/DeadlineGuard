export default function PriorityFilter({
  priorityFilter,
  setPriorityFilter,
}) {
  const options = ["all", "high", "medium", "low"];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = priorityFilter === option;

        return (
          <button
            key={option}
            onClick={() => setPriorityFilter(option)}
            className={`px-3 py-1 rounded-xl text-sm border transition-all
              ${
                active
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
          >
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </button>
        );
      })}
    </div>
  );
}