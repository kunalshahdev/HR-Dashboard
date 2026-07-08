import { useState } from "react";

function ChecklistCard({ items }) {
  const [checked, setChecked] = useState(items.map(() => false));

  function toggle(i) {
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
  }

  const doneCount = checked.filter(Boolean).length;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800">
          Onboarding Checklist
        </h3>
        <span className="text-xs text-gray-400">
          {doneCount}/{items.length} done
        </span>
      </div>
      <div className="space-y-1">
        {items.map((item, i) => (
          <label
            key={item.id}
            className={`flex items-center gap-3 px-2 py-2 rounded hover:bg-gray-50 cursor-pointer ${
              checked[i] ? "opacity-50" : ""
            }`}
          >
            <input
              type="checkbox"
              checked={checked[i]}
              onChange={() => toggle(i)}
              className="accent-gray-700"
            />
            <span
              className={`text-sm ${
                checked[i] ? "line-through text-gray-400" : "text-gray-700"
              }`}
            >
              {item.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default ChecklistCard;
