export default function WorkloadHealth({
  total,
  overdue,
}) {
  const health =
    total === 0
      ? 100
      : Math.max(
          0,
          Math.round(100 - overdue * 20)
        );

  const status =
    health >= 80
      ? "Excellent"
      : health >= 60
      ? "Healthy"
      : health >= 40
      ? "Warning"
      : "Critical";

  return (
    <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-md">

      <div className="flex items-center justify-between mb-4">

        <div>
          <h2 className="text-xl font-bold text-white">
            Workload Health
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Based on overdue tasks and workload balance.
          </p>
        </div>

        <span
          className={`
            px-3 py-1 rounded-full text-sm font-semibold
            ${
              health >= 80
                ? "bg-green-500/10 text-green-400"
                : health >= 60
                ? "bg-yellow-500/10 text-yellow-400"
                : "bg-red-500/10 text-red-400"
            }
          `}
        >
          {status}
        </span>

      </div>

      <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden">
        <div
          className="bg-blue-500 h-4 rounded-full transition-all duration-500"
          style={{
            width: `${health}%`,
          }}
        />
      </div>

      <div className="flex justify-between mt-4">

        <div>
          <p className="text-slate-500 text-sm">
            Health Score
          </p>

          <p className="text-2xl font-bold text-white">
            {health}%
          </p>
        </div>

        <div className="text-right">
          <p className="text-slate-500 text-sm">
            Overdue Tasks
          </p>

          <p className="text-2xl font-bold text-red-400">
            {overdue}
          </p>
        </div>

      </div>

    </div>
  );
}