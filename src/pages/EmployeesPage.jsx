import { useState } from "react";
import { Plus } from "lucide-react";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeDetailModal from "../components/EmployeeDetailModal";
import EmployeeFormModal from "../components/EmployeeFormModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Toast from "../components/Toast";
import useLocalStorage from "../hooks/useLocalStorage";
import initialEmployees, { departments } from "../data/employees";

function EmployeesPage() {
  const [employees, setEmployees] = useLocalStorage("employees", initialEmployees);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [toast, setToast] = useState(null);

  const filtered = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department ? emp.department === department : true;
    return matchesSearch && matchesDept;
  });

  function handleAdd(formData) {
    setEmployees((prev) => [...prev, formData]);
    setAdding(false);
    setToast({ message: "Employee added successfully", type: "success" });
  }

  function handleEdit(formData) {
    setEmployees((prev) =>
      prev.map((e) => (e.id === formData.id ? formData : e))
    );
    setEditing(null);
    setToast({ message: "Employee updated successfully", type: "success" });
  }

  function handleDelete(id) {
    setDeleting(id);
  }

  function confirmDelete() {
    setEmployees((prev) => prev.filter((e) => e.id !== deleting));
    setDeleting(null);
    setToast({ message: "Employee deleted", type: "success" });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
        <div className="w-full sm:w-64">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by name or email..."
          />
        </div>
        <FilterDropdown
          value={department}
          onChange={setDepartment}
          options={departments}
          label="All Departments"
        />
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors sm:ml-auto"
        >
          <Plus size={16} />
          Add Employee
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
        <EmployeeTable
          employees={filtered}
          onView={setViewing}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      </div>

      {viewing && (
        <EmployeeDetailModal
          employee={viewing}
          onClose={() => setViewing(null)}
        />
      )}

      {adding && (
        <EmployeeFormModal
          onSubmit={handleAdd}
          onClose={() => setAdding(false)}
        />
      )}

      {editing && (
        <EmployeeFormModal
          employee={editing}
          onSubmit={handleEdit}
          onClose={() => setEditing(null)}
        />
      )}

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={confirmDelete}
        title="Delete Employee"
        message="Are you sure you want to delete this employee? This action cannot be undone."
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default EmployeesPage;
