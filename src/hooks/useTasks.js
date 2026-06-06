import { useEffect, useState } from "react";
import { getTasks, saveTasks } from "../utils/storage";

export default function useTasks() {
  const [tasks, setTasks] = useState(() => getTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: crypto.randomUUID(),
      title: taskData.title,
      description: taskData.description,
      dueDate: taskData.dueDate,
      priority: taskData.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [...prev, newTask]);
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  };

  return {
    tasks,
    addTask,
    toggleComplete,
    deleteTask,
  };
}