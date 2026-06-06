import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [priority, setPriority] = useState("medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask({
      title,
      description,
      dueDate: dueDate
        ? dueDate.toISOString().split("T")[0]
        : "",
      priority,
    });

    setTitle("");
    setDescription("");
    setDueDate(null);
    setPriority("medium");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-md space-y-4"
    >
      <h2 className="text-xl font-semibold text-white">
        Create Task
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 p-3 rounded-xl text-white placeholder-slate-400"
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 p-3 rounded-xl text-white placeholder-slate-400"
      />

      <div>
        <label className="block text-sm text-slate-400 mb-2">
          Deadline
        </label>

        <DatePicker
          selected={dueDate}
          onChange={(date) => setDueDate(date)}
          dateFormat="yyyy-MM-dd"
          placeholderText="Select deadline"
          showPopperArrow={false}
          className="
            w-full
            bg-slate-800
            border
            border-slate-700
            p-3
            rounded-xl
            text-white
            placeholder-slate-400
            outline-none
          "
          calendarClassName="shadow-xl rounded-xl"
        />
      </div>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 p-3 rounded-xl text-white"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-medium transition"
      >
        Add Task
      </button>
    </form>
  );
}