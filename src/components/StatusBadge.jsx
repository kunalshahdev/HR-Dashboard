const statusStyles = {
  Active: { tag: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  "On Leave": { tag: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  Probation: { tag: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500" },
  Pending: { tag: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  Approved: { tag: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500" },
  Rejected: { tag: "bg-red-50 text-red-700 border-red-200", dot: "bg-red-500" },
};

const fallback = { tag: "bg-gray-50 text-gray-600 border-gray-200", dot: "bg-gray-400" };

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || fallback;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${style.tag}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}
