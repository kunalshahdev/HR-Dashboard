import { Mail, Calendar, Briefcase } from "lucide-react";
import Modal from "./Modal";
import StatusBadge from "./StatusBadge";
import InitialsAvatar from "./InitialsAvatar";

function EmployeeDetailModal({ employee, onClose }) {
  if (!employee) return null;

  return (
    <Modal
      open={!!employee}
      onClose={onClose}
      title={
        <div className="flex items-center gap-3">
          <InitialsAvatar name={employee.name} size="sm" />
          {employee.name}
        </div>
      }
    >
      <div className="px-5 py-4 space-y-3 text-sm">
        <StatusBadge status={employee.status} />
        <div className="flex items-center gap-3 text-gray-600">
          <Mail size={16} className="text-gray-400 shrink-0" />
          {employee.email}
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <Briefcase size={16} className="text-gray-400 shrink-0" />
          {employee.role} &middot; {employee.department}
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <Calendar size={16} className="text-gray-400 shrink-0" />
          Joined {employee.joinDate}
        </div>
      </div>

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

export default EmployeeDetailModal;
