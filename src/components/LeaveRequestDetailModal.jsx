import { Calendar, Clock, Building2, MessageSquareText } from "lucide-react";
import Modal from "./Modal";
import StatusBadge from "./StatusBadge";
import InitialsAvatar from "./InitialsAvatar";

function LeaveRequestDetailModal({ request, onClose, onApprove, onReject }) {
  if (!request) return null;

  return (
    <Modal
      open={!!request}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <InitialsAvatar name={request.employee} size="sm" />
          {request.employee}
        </div>
      }
      wide
    >
      <div className="px-5 py-4 space-y-4 text-sm">
        <div className="flex items-center gap-3 text-gray-600">
          <Building2 size={16} className="text-gray-400 shrink-0" />
          {request.department}
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider min-w-[4.5rem]">
            {request.type}
          </span>
          <StatusBadge status={request.status} />
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <Calendar size={16} className="text-gray-400 shrink-0" />
          {request.fromDate} &ndash; {request.toDate}
        </div>

        <div className="flex items-center gap-3 text-gray-600">
          <Clock size={16} className="text-gray-400 shrink-0" />
          {request.days} day{request.days > 1 ? "s" : ""}
        </div>

        <div className="pt-2 border-t border-gray-100">
          <div className="flex items-start gap-3">
            <MessageSquareText size={16} className="text-gray-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Reason</p>
              <p className="text-sm text-gray-700 leading-relaxed">{request.reason}</p>
            </div>
          </div>
        </div>
      </div>

      {request.status === "Pending" && (
        <div className="px-5 py-3 border-t border-gray-100 flex justify-end gap-3">
          <button
            onClick={() => onReject(request.id)}
            className="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            Reject
          </button>
          <button
            onClick={() => onApprove(request.id)}
            className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Approve
          </button>
        </div>
      )}

      <div className="px-5 py-3 border-t border-gray-100 flex justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Close
        </button>
      </div>
    </Modal>
  );
}

export default LeaveRequestDetailModal;
