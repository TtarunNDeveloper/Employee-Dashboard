import { EmployeeProvider } from "../context/EmployeeContext";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeForm from "../components/EmployeeForm";
import Modal from "../components/Modal";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard({ setIsLoggedIn }) {
  const [showAdd, setShowAdd] = useState(false);
    const navigate = useNavigate();
  return (
    <EmployeeProvider>
      <div className="min-h-screen bg-gray-100">
        <div className="bg-white shadow px-6 py-4 flex justify-between">
          <h1 className="text-xl font-bold">Employee Dashboard</h1>
          <div className="flex gap-3 print-hide">
            <button
              onClick={() => setShowAdd(true)}
              className="bg-blue-600 text-white px-4 py-1 rounded"
            >
              + Add Employee
            </button>
            <button
              onClick={() => {
                localStorage.removeItem("isLoggedIn");
                setIsLoggedIn(false);
                navigate("/");
            }}
              className="bg-red-500 text-white px-4 py-1 rounded"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="p-6">
          <EmployeeTable />
        </div>

        {showAdd && (
          <Modal title="Add Employee" onClose={() => setShowAdd(false)}>
            <EmployeeForm onClose={() => setShowAdd(false)} />
          </Modal>
        )}
      </div>
    </EmployeeProvider>
  );
}
