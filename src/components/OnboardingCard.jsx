import { FileText, CalendarCheck, GraduationCap, CheckCircle2 } from "lucide-react";
import InitialsAvatar from "./InitialsAvatar";

const stageMeta = {
  "Documents Pending": {
    icon: FileText,
    color: "text-amber-600",
    bg: "bg-amber-50",
    bar: "bg-amber-400",
  },
  "Orientation Scheduled": {
    icon: CalendarCheck,
    color: "text-blue-600",
    bg: "bg-blue-50",
    bar: "bg-blue-400",
  },
  "Training in Progress": {
    icon: GraduationCap,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    bar: "bg-indigo-400",
  },
  Completed: {
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    bar: "bg-emerald-400",
  },
};

function OnboardingCard({ record }) {
  const meta = stageMeta[record.stage] || stageMeta["Documents Pending"];
  const Icon = meta.icon;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3 mb-4">
        <InitialsAvatar name={record.name} size="md" />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-gray-800">{record.name}</h4>
          <p className="text-xs text-gray-400">{record.position}</p>
          <p className="text-xs text-gray-400">{record.department}</p>
        </div>
      </div>

      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${meta.bg} mb-3`}>
        <Icon size={14} className={meta.color} />
        <span className={`text-xs font-medium ${meta.color}`}>{record.stage}</span>
      </div>

      <div className="mb-1">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-gray-500">Progress</span>
          <span className="text-gray-400 font-medium">{record.progress}%</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${meta.bar}`}
            style={{ width: `${record.progress}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-3">Starts {record.startDate}</p>
    </div>
  );
}

export default OnboardingCard;
