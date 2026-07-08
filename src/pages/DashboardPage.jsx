import { Users, UserPlus, CalendarOff, ClipboardList } from "lucide-react";
import SummaryCard from "../components/SummaryCard";
import ActivityFeed from "../components/ActivityFeed";
import DepartmentChart from "../components/DepartmentChart";
import TasksPanel from "../components/TasksPanel";
import InitialsAvatar from "../components/InitialsAvatar";
import employees from "../data/employees";
import onboardingRecords from "../data/onboarding";

export default function DashboardPage() {
  const total = employees.length;
  const newJoiners = employees.filter(
    (e) => e.status === "Probation"
  ).length;
  const onLeave = employees.filter((e) => e.status === "On Leave").length;
  const openTasks = 8;

  const upcoming = onboardingRecords
    .filter((r) => r.stage !== "Completed")
    .slice(0, 3);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          icon={Users}
          label="Total Employees"
          value={total}
          subtext="Across 4 departments"
          trend={8}
        />
        <SummaryCard
          icon={UserPlus}
          label="New Joiners"
          value={newJoiners}
          subtext="Currently on probation"
          trend={12}
        />
        <SummaryCard
          icon={CalendarOff}
          label="On Leave"
          value={onLeave}
          subtext="Today"
          trend={-3}
        />
        <SummaryCard
          icon={ClipboardList}
          label="Open Tasks"
          value={openTasks}
          subtext="Pending this week"
          trend={-5}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ActivityFeed />
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">
            Upcoming Onboarding
          </h3>
          <div className="space-y-3">
            {upcoming.map((r) => (
              <div
                key={r.id}
                className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0"
              >
                <InitialsAvatar name={r.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{r.name}</p>
                  <p className="text-xs text-gray-400 truncate">{r.position}</p>
                </div>
                <span className="text-xs text-gray-500 shrink-0">{r.stage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DepartmentChart />
        <TasksPanel />
      </div>
    </div>
  );
}
