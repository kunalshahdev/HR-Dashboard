import { Eye, CheckCircle, XCircle } from "lucide-react";
import StatusBadge from "./StatusBadge";
import InitialsAvatar from "./InitialsAvatar";

const LeaveTable = ({
  requests,
  onApprove,
  onReject,
  onView,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500 font-medium">
            <th className="pb-3 pr-4">Employee</th>
            <th className="pb-3 pr-4">Type</th>
            <th className="pb-3 pr-4">Dates</th>
            <th className="pb-3 pr-4">Days</th>
            <th className="pb-3 pr-4">Status</th>
            <th className="pb-3 pr-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-16 text-center text-gray-400 text-sm">
                No matching leave requests
              </td>
            </tr>
          ) : (
            requests.map((r) => (
              <tr
                key={r.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors even:bg-gray-50/40"
              >
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <InitialsAvatar name={r.employee} size="sm" />
                    <div>
                      <p className="font-medium text-gray-800">{r.employee}</p>
                      <p className="text-xs text-gray-400">{r.department}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4 text-gray-600">{r.type}</td>
                <td className="py-3 pr-4 text-gray-600 text-xs whitespace-nowrap">
                  {r.fromDate} &ndash; {r.toDate}
                </td>
                <td className="py-3 pr-4 text-gray-600">{r.days}</td>
                <td className="py-3 pr-4">
                  <StatusBadge status={r.status} />
                </td>
                <td className="py-3 pr-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView(r)}
                      className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View details"
                    >
                      <Eye size={16} />
                    </button>
                    {r.status === "Pending" && (
                      <>
                        <button
                          onClick={() => onApprove(r.id)}
                          className="p-1.5 text-emerald-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="Approve"
                        >
                          <CheckCircle size={16} />
                        </button>
                        <button
                          onClick={() => onReject(r.id)}
                          className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Reject"
                        >
                          <XCircle size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default LeaveTable;
