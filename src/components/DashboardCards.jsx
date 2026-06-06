export default function DashboardCards({
  total,
  completed,
  overdue,
  highPriority,
}) {
  const cards = [
    {
      icon: "📋",
      label: "Total Tasks",
      value: total,
      color: "from-blue-500/20 to-blue-600/20 text-blue-400",
    },
    {
      icon: "✅",
      label: "Completed",
      value: completed,
      color: "from-green-500/20 to-green-600/20 text-green-400",
    },
    {
      icon: "⚠️",
      label: "Overdue",
      value: overdue,
      color: "from-red-500/20 to-red-600/20 text-red-400",
    },
    {
      icon: "🔥",
      label: "High Priority",
      value: highPriority,
      color: "from-orange-500/20 to-orange-600/20 text-orange-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
      {cards.map((card) => (
        <div
          key={card.label}
          className="
            bg-slate-900
            rounded-3xl
            p-6
            shadow-md
            hover:shadow-xl
            hover:-translate-y-1
            transition-all
            duration-300
            border border-slate-800
          "
        >
          <div className="flex items-center justify-between">

            <div>
              <p className="text-slate-400 text-sm font-medium">
                {card.label}
              </p>

              <h2 className="text-4xl font-extrabold mt-3 text-white">
                {card.value}
              </h2>
            </div>

            <div
              className={`
                w-14 h-14 rounded-2xl flex items-center justify-center
                text-2xl bg-gradient-to-r ${card.color}
              `}
            >
              {card.icon}
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}