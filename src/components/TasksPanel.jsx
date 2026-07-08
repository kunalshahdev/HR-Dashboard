import { useState } from "react";
import initialTasks from "../data/tasks";

export default function TasksPanel() {
  const [tasks, setTasks] = useState(initialTasks);

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  const openCount = tasks.filter((t) => !t.done).length;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800">Open Tasks</h3>
        <span className="text-xs text-gray-400">{openCount} remaining</span>
      </div>
      <div className="space-y-1 max-h-72 overflow-y-auto">
        {tasks.map((task) => (
          <label
            key={task.id}
            className={`flex items-start gap-3 px-2 py-2 rounded hover:bg-gray-50 cursor-pointer transition-colors ${
              task.done ? "opacity-50" : ""
            }`}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              className="mt-0.5 accent-gray-700"
            />
            <div className="flex-1 min-w-0">
              <p
                className={`text-sm ${
                  task.done ? "line-through text-gray-400" : "text-gray-700"
                }`}
              >
                {task.text}
              </p>
              <p className="text-xs text-gray-400">{task.assignee}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
