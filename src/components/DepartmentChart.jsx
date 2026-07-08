import employees from "../data/employees";

const departmentMeta = {
  "Human Resources": { color: "bg-blue-500", light: "bg-blue-100", icon: "👤" },
  Marketing: { color: "bg-emerald-500", light: "bg-emerald-100", icon: "📣" },
  Sales: { color: "bg-amber-500", light: "bg-amber-100", icon: "📊" },
  Operations: { color: "bg-gray-500", light: "bg-gray-100", icon: "⚙️" },
};

export default function DepartmentChart() {
  const deptCounts = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
  }, {});

  const departments = Object.keys(deptCounts);
  const maxCount = Math.max(...Object.values(deptCounts), 1);
  const total = employees.length;

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Department Distribution
      </h3>
      <div className="space-y-4">
        {departments.map((dept) => {
          const meta = departmentMeta[dept] || { color: "bg-gray-500", light: "bg-gray-100", icon: "📁" };
          const count = deptCounts[dept];
          const pct = ((count / total) * 100).toFixed(0);

          return (
            <div key={dept}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{meta.icon}</span>
                  <span className="text-sm text-gray-700">{dept}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-800">{count}</span>
                  <span className="text-xs text-gray-400">{pct}%</span>
                </div>
              </div>
              <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${meta.color} transition-all duration-500`}
                  style={{ width: `${(count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-gray-400 mt-4 text-center">{total} employees total</p>
    </div>
  );
}
