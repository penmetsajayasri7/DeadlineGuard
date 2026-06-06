import { useState } from "react";
import useTasks from "../hooks/useTasks";

import TaskForm from "../components/TaskForm";
import DashboardCards from "../components/DashboardCards";
import WorkloadHealth from "../components/WorkloadHealth";
import TaskList from "../components/TaskList";
import TaskControls from "../components/TaskControls";

export default function Dashboard() {
  const { tasks, addTask, toggleComplete, deleteTask } = useTasks();

  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const today = new Date().toISOString().split("T")[0];
  const todayDate = new Date(today);
  todayDate.setHours(0, 0, 0, 0);

  const total = tasks.length;

  const completed = tasks.filter((t) => t.completed).length;

  const highPriority = tasks.filter((t) => t.priority === "high").length;

  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.completed) return false;
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return due < todayDate;
  });

  const dueTodayTasks = tasks.filter((task) => {
    if (!task.dueDate || task.completed) return false;
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return due.getTime() === todayDate.getTime();
  });

  const upcomingTasks = tasks.filter((task) => {
    if (!task.dueDate || task.completed) return false;
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return due > todayDate;
  });

  const completedTasks = tasks.filter((t) => t.completed);

  let filteredTasks = tasks;

  if (activeFilter === "overdue") filteredTasks = overdueTasks;
  if (activeFilter === "today") filteredTasks = dueTodayTasks;
  if (activeFilter === "upcoming") filteredTasks = upcomingTasks;
  if (activeFilter === "completed") filteredTasks = completedTasks;

  filteredTasks = filteredTasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (priorityFilter !== "all") {
    filteredTasks = filteredTasks.filter(
      (task) => task.priority === priorityFilter
    );
  }

  if (sortBy === "dueDate") {
    filteredTasks = [...filteredTasks].sort(
      (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
    );
  }

  if (sortBy === "priority") {
    const order = { high: 3, medium: 2, low: 1 };
    filteredTasks = [...filteredTasks].sort(
      (a, b) => order[b.priority] - order[a.priority]
    );
  }

  if (sortBy === "newest") {
    filteredTasks = [...filteredTasks].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  if (sortBy === "oldest") {
    filteredTasks = [...filteredTasks].sort(
      (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto p-6">

        <DashboardCards
          total={total}
          completed={completed}
          overdue={overdueTasks.length}
          highPriority={highPriority}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <TaskForm addTask={addTask} />
          <WorkloadHealth total={total} overdue={overdueTasks.length} />
        </div>

        <TaskControls
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <TaskList
          tasks={filteredTasks}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
        />

      </div>
    </div>
  );
}