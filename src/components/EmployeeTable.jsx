import { useContext, useMemo, useState } from "react";
import EmployeeContext from "../context/EmployeeContext";
import Modal from "./Modal";
import EmployeeForm from "./EmployeeForm";

export default function EmployeeTable() {
  const { employees, deleteEmployee, updateEmployee } =
    useContext(EmployeeContext);

  // 🔹 UI state (hooks FIRST)
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);

  // 🔹 Memoized filtering (hooks FIRST)
  const filteredEmployees = useMemo(() => {
    return employees
      .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
      .filter((e) => (genderFilter ? e.gender === genderFilter : true))
      .filter((e) =>
        statusFilter ? (statusFilter === "active" ? e.active : !e.active) : true
      );
  }, [employees, search, genderFilter, statusFilter]);

  // 🔹 CONDITIONAL RENDERING AFTER hooks (✅ correct)
  if (employees.length === 0) {
    return (
      <div className="bg-white p-6 rounded shadow text-center text-gray-500">
        No employees added yet.
      </div>
    );
  }

  return (
    <>
      <div className="bg-white p-6 rounded shadow overflow-x-auto">
        {/* Search & Filters */}
        <div className="flex flex-wrap gap-3 mb-4 print-hide">
          <input
            className="border p-2 rounded w-64"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border p-2 rounded"
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
          >
            <option value="">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select
            className="border p-2 rounded"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <button
            onClick={() => window.print()}
            className="ml-auto bg-gray-700 text-white px-4 py-2 rounded"
          >
            Print
          </button>
        </div>

        {/* Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Gender</th>
              <th className="p-2 border">DOB</th>
              <th className="p-2 border">State</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border print-hide">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td className="p-2 border">{emp.name}</td>
                <td className="p-2 border">{emp.gender}</td>
                <td className="p-2 border">{emp.dob}</td>
                <td className="p-2 border">{emp.state}</td>

                <td className="p-2 border">
                  <div className="flex items-center justify-center gap-2">
                    {/* Screen toggle */}
                    <label className="print-hide inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={emp.active}
                        onChange={() =>
                          updateEmployee(emp.id, { active: !emp.active })
                        }
                        className="sr-only"
                      />
                      <div
                        className={`relative w-11 h-6 rounded-full transition-colors
          ${emp.active ? "bg-green-500" : "bg-red-500"}
        `}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform
            ${emp.active ? "translate-x-5" : ""}
          `}
                        />
                      </div>
                    </label>

                    {/* Print-only text */}
                    <span className="print-only font-medium">
                      {emp.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>

                <td className="p-2 border space-x-2 print-hide">
                  <button
                    onClick={() => setEditingEmployee(emp)}
                    className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteEmployee(emp.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingEmployee && (
        <Modal title="Edit Employee" onClose={() => setEditingEmployee(null)}>
          <EmployeeForm
            initialData={editingEmployee}
            onClose={() => setEditingEmployee(null)}
          />
        </Modal>
      )}
    </>
  );
}
