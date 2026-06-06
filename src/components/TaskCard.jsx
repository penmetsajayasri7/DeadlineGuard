export default function TaskCard({
  task,
  toggleComplete,
  deleteTask,
}) {
  const priorityStyles = {
    low: "bg-green-500/10 text-green-400 border border-green-500/20",
    medium:
      "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    high: "bg-red-500/10 text-red-400 border border-red-500/20",
  };

  const getRisk = () => {
    if (task.completed) {
      return {
        text: "Completed",
        color:
          "bg-blue-500/10 text-blue-400 border border-blue-500/20",
      };
    }

    if (!task.dueDate) {
      return {
        text: "No Deadline",
        color:
          "bg-slate-700 text-slate-300 border border-slate-600",
      };
    }

    const today = new Date();
    const due = new Date(task.dueDate);

    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const diff =
      (due - today) / (1000 * 60 * 60 * 24);

    if (diff <= 1) {
      return {
        text: "High Risk",
        color:
          "bg-red-500/10 text-red-400 border border-red-500/20",
      };
    }

    if (diff <= 3) {
      return {
        text: "Medium Risk",
        color:
          "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
      };
    }

    return {
      text: "Safe",
      color:
        "bg-green-500/10 text-green-400 border border-green-500/20",
    };
  };

  const risk = getRisk();

  const daysRemaining = task.dueDate
    ? Math.ceil(
        (new Date(task.dueDate) - new Date()) /
          (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <div
      className={`
        bg-slate-900
        rounded-3xl
        border
        ${
          task.completed
            ? "border-blue-500/30"
            : "border-slate-800"
        }
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        p-6
      `}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3
            className={`
              text-xl font-bold
              ${
                task.completed
                  ? "text-slate-400 line-through"
                  : "text-white"
              }
            `}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="text-slate-400 mt-2">
              {task.description}
            </p>
          )}
        </div>

        <span
          className={`
            px-3 py-1 rounded-full text-xs
            font-semibold capitalize
            ${priorityStyles[task.priority]}
          `}
        >
          {task.priority}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div>
          <p className="text-xs text-slate-500">
            Deadline
          </p>

          <p className="font-medium text-slate-200">
            {task.dueDate || "Not Set"}
          </p>

          {daysRemaining !== null && !task.completed && (
            <p className="text-xs text-slate-500 mt-1">
              {daysRemaining < 0
                ? `${Math.abs(
                    daysRemaining
                  )} days overdue`
                : `${daysRemaining} days left`}
            </p>
          )}
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Risk Level
          </p>

          <span
            className={`
              px-2 py-1 rounded-full
              text-xs font-semibold
              ${risk.color}
            `}
          >
            {risk.text}
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => toggleComplete(task.id)}
          className="
            flex-1
            bg-green-600/20
            hover:bg-green-600/30
            text-green-400
            py-2
            rounded-xl
            font-medium
            border border-green-500/20
          "
        >
          {task.completed
            ? "Mark Active"
            : "Complete"}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="
            flex-1
            bg-red-600/20
            hover:bg-red-600/30
            text-red-400
            py-2
            rounded-xl
            font-medium
            border border-red-500/20
          "
        >
          Delete
        </button>
      </div>
    </div>
  );
}