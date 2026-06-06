export default function sorttasks({
  sortBy,
  setSortBy,
}) {
  const options = ["default", "newest", "oldest", "priority", "dueDate"];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = sortBy === option;

        return (
          <button
            key={option}
            onClick={() => setSortBy(option)}
            className={`
              px-3 py-1 rounded-xl text-sm border transition-all capitalize
              ${
                active
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }
            `}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}