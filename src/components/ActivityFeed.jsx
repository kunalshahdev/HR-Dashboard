import { Clock, UserPlus, CalendarCheck, GraduationCap, UserX } from "lucide-react";
import activities from "../data/activities";

const iconMap = {
  UserPlus,
  CalendarCheck,
  GraduationCap,
  UserX,
};

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Recent Activity
      </h3>
      <div className="space-y-0">
        {activities.map((a, i) => {
          const Icon = iconMap[a.icon];
          return (
            <div key={a.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={`p-1.5 rounded-full ${a.bg}`}>
                  {Icon && <Icon size={12} className={a.color} />}
                </div>
                {i < activities.length - 1 && (
                  <div className="w-px flex-1 bg-gray-100 my-1" />
                )}
              </div>
              <div className="pb-4 flex-1">
                <p className="text-sm text-gray-700 leading-relaxed">{a.text}</p>
                <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                  <Clock size={12} />
                  {a.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
