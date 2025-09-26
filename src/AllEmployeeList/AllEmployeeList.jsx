import React, { useContext, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FaTrash, FaUserShield, FaEdit } from "react-icons/fa";
import { AuthContext } from "../Authentication/AuthContext";
import Swal from "sweetalert2";

const fetchAllEmployees = async (adminEmail) => {
  const res = await fetch("https://emplyee-management-server.vercel.app/users", {
    headers: { "x-admin-email": adminEmail },
  });
  if (!res.ok) throw new Error("Failed to fetch employees");
  return res.json();
};

const AllEmployeeList = () => {
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [salaryModal, setSalaryModal] = useState(false);
  const [salaryInput, setSalaryInput] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["allEmployees"],
    queryFn: () => fetchAllEmployees(user?.email),
    enabled: user?.role === "Admin",
  });

  const employees = data?.users || [];

  const fireMutation = useMutation({
    mutationFn: async (employee) => {
      const res = await fetch(`https://emplyee-management-server.vercel.app/users/${employee._id}/fire`, {
        method: "PATCH",
        headers: { "x-admin-email": user.email },
      });
      return res.json();
    },
    onSuccess: (_, employee) => {
      queryClient.invalidateQueries(["allEmployees"]);
      Swal.fire({
        icon: "success",
        title: "Employee Fired",
        text: `${employee.name} has been fired successfully!`,
      });
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to fire employee.",
      });
    },
  });

  const makeHRMutation = useMutation({
    mutationFn: async (employee) => {
      const res = await fetch(`https://emplyee-management-server.vercel.app/users/${employee._id}/make-hr`, {
        method: "PATCH",
        headers: { "x-admin-email": user.email },
      });
      return res.json();
    },
    onSuccess: (_, employee) => {
      queryClient.invalidateQueries(["allEmployees"]);
      Swal.fire({
        icon: "success",
        title: "Role Updated",
        text: `${employee.name} is now an HR.`,
      });
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to make HR.",
      });
    },
  });

  const adjustSalaryMutation = useMutation({
    mutationFn: async ({ employeeId, newSalary }) => {
      const res = await fetch(`https://emplyee-management-server.vercel.app/users/${employeeId}/salary`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-email": user.email },
        body: JSON.stringify({ salary: newSalary }),
      });
      return res.json();
    },
    onSuccess: (_, { employeeId, newSalary }) => {
      queryClient.invalidateQueries(["allEmployees"]);
      Swal.fire({
        icon: "success",
        title: "Salary Updated",
        text: `Salary updated to ${newSalary}৳ successfully!`,
      });
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update salary.",
      });
    },
  });

  if (user?.role !== "Admin")
    return <p className="p-6 text-red-500 text-lg">Access denied</p>;

  return (
    <motion.div
      className="p-6 max-w-7xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">All Employees</h1>

      {isLoading ? (
        <p className="text-gray-500 text-lg">Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-indigo-50">
              <tr>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Name</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Designation</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Role</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Fire</th>
                <th className="px-4 py-3 text-left text-gray-700 font-semibold">Adjust Salary</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp._id} className="hover:bg-indigo-50 border-b">
                  <td className="px-4 py-2">{emp.name}</td>
                  <td className="px-4 py-2">{emp.designation}</td>
                  <td className="px-4 py-2">
                    {emp.role === "HR" ? (
                      <span className="text-blue-600 font-medium">HR</span>
                    ) : (
                      <button
                        onClick={() => makeHRMutation.mutate(emp)}
                        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 flex items-center gap-1"
                      >
                        <FaUserShield />
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {emp.fired ? (
                      <span className="text-red-500">Fired</span>
                    ) : (
                      <button
                        onClick={() => setSelectedEmployee(emp)}
                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 flex items-center gap-1"
                      >
                        <FaTrash />
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => {
                        setSelectedEmployee(emp);
                        setSalaryInput(emp.salary);
                        setSalaryModal(true);
                      }}
                      className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 flex items-center gap-1"
                    >
                      <FaEdit />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Fire / Salary Modal */}
      {selectedEmployee && !salaryModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow w-80 md:w-96">
            <h2 className="text-xl font-bold mb-4">Fire {selectedEmployee.name}?</h2>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  fireMutation.mutate(selectedEmployee);
                  setSelectedEmployee(null);
                }}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Confirm
              </button>
              <button
                onClick={() => setSelectedEmployee(null)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {salaryModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow w-80 md:w-96">
            <h2 className="text-xl font-bold mb-4">
              Adjust Salary for {selectedEmployee.name}
            </h2>
            <input
              type="number"
              value={salaryInput}
              onChange={(e) => setSalaryInput(e.target.value)}
              className="w-full mb-4 p-2 border rounded"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  adjustSalaryMutation.mutate({
                    employeeId: selectedEmployee._id,
                    newSalary: salaryInput,
                  });
                  setSalaryModal(false);
                  setSelectedEmployee(null);
                }}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setSalaryModal(false);
                  setSelectedEmployee(null);
                }}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default AllEmployeeList;
