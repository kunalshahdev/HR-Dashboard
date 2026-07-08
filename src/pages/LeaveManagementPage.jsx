import { useState } from "react";
import LeaveSummary from "../components/LeaveSummary";
import LeaveTable from "../components/LeaveTable";
import FilterDropdown from "../components/FilterDropdown";
import EmployeeDetailModal from "../components/EmployeeDetailModal";
import leaveRequestsData, { leaveTypes } from "../data/leaveRequests";
import employees from "../data/employees";

const LeaveManagementPage = () => {
  const [requests, setRequests] = useState(leaveRequestsData);
  const [typeFilter, setTypeFilter] = useState("");
  const [viewingRequest, setViewingRequest] = useState(null);

  const counts = requests.reduce((acc, r) => {
    acc[r.type] = (acc[r.type] || 0) + 1;
    return acc;
  }, {});

  const filtered = typeFilter
    ? requests.filter((r) => r.type === typeFilter)
    : requests;

  function handleApprove(id) {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Approved" } : r))
    );
  }

  function handleReject(id) {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Rejected" } : r))
    );
  }

  function handleView(request) {
    const emp = employees.find((e) => e.id === request.employeeId);
    setViewingRequest({ ...request, employeeData: emp });
  }

  return (
    <div className="space-y-5">
      <LeaveSummary counts={counts} />

      <div className="flex">
        <FilterDropdown
          value={typeFilter}
          onChange={setTypeFilter}
          options={leaveTypes}
          label="All Leave Types"
        />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
        <LeaveTable
          requests={filtered}
          onApprove={handleApprove}
          onReject={handleReject}
          onView={handleView}
        />
      </div>

      {viewingRequest && (
        <EmployeeDetailModal
          employee={viewingRequest.employeeData}
          onClose={() => setViewingRequest(null)}
        />
      )}
    </div>
  );
};

export default LeaveManagementPage;
