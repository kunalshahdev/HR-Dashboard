const typeIcons = {
  "Sick Leave": { label: "Sick Leave", color: "text-red-500", bg: "bg-red-50" },
  "Casual Leave": { label: "Casual Leave", color: "text-blue-500", bg: "bg-blue-50" },
  "Earned Leave": { label: "Earned Leave", color: "text-emerald-500", bg: "bg-emerald-50" },
  "Work From Home": { label: "Work From Home", color: "text-amber-500", bg: "bg-amber-50" },
};

function LeaveSummary({ counts }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {Object.entries(counts).map(([type, count]) => {
        const meta = typeIcons[type] || { color: "text-gray-500", bg: "bg-gray-50" };
        return (
          <div
            key={type}
            className="bg-white rounded-lg border border-gray-200 shadow-sm p-4"
          >
            <p className="text-xs font-medium text-gray-500">{type}</p>
            <p className={`text-xl font-semibold mt-1 ${meta.color}`}>
              {count}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">requests</p>
          </div>
        );
      })}
    </div>
  );
}

export default LeaveSummary;
