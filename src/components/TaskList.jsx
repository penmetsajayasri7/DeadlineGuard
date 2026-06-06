import TaskCard from "./TaskCard";

export default function TaskList({
  tasks,
  toggleComplete,
  deleteTask,
}) {
  if (!tasks.length) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center shadow-sm">
        <h3 className="text-xl font-semibold text-white">
          No Tasks Found
        </h3>

        <p className="text-slate-400 mt-2">
          Create a task to start managing deadlines.
        </p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}