import { TrendingUp, TrendingDown } from "lucide-react";

const accentColors = {
  Users: "from-blue-500 to-blue-400",
  UserPlus: "from-emerald-500 to-emerald-400",
  CalendarOff: "from-amber-500 to-amber-400",
  ClipboardList: "from-gray-500 to-gray-400",
};

const SummaryCard = ({ icon: Icon, label, value, subtext, trend }) => {
  const iconName = Icon.name || "";
  const gradient = accentColors[iconName] || "from-gray-500 to-gray-400";

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className={`h-1 bg-gradient-to-r ${gradient}`} />
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">{label}</p>
            <p className="text-2xl font-semibold text-gray-900">{value}</p>
            <div className="flex items-center gap-2">
              {subtext && (
                <p className="text-xs text-gray-400">{subtext}</p>
              )}
              {trend !== undefined && trend !== null && (
                <span
                  className={`flex items-center gap-0.5 text-xs font-medium ${
                    trend > 0 ? "text-emerald-600" : "text-red-500"
                  }`}
                >
                  {trend > 0 ? (
                    <TrendingUp size={12} />
                  ) : (
                    <TrendingDown size={12} />
                  )}
                  {Math.abs(trend)}%
                </span>
              )}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-gray-50 text-gray-400">
            <Icon size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
