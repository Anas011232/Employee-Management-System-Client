import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createColumnHelper, useReactTable, getCoreRowModel, flexRender } from "@tanstack/react-table";
import { motion } from "framer-motion";
import { FaTimes, FaCheck, FaMoneyBill, FaInfoCircle } from "react-icons/fa";
import { Link } from "react-router";
import Swal from "sweetalert2";

const fetchEmployees = async () => {
  const res = await fetch("https://emplyee-management-server.vercel.app/users?role=employee");
  if (!res.ok) throw new Error("Failed to fetch employees");
  return res.json(); // expect { success: true, users: [...] }
};

const EmployeeList = () => {
  const queryClient = useQueryClient();
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [paying, setPaying] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["employees"],
    queryFn: fetchEmployees,
  });

  const employees = data?.users || [];

  const toggleVerify = useMutation({
    mutationFn: async (employee) => {
      const res = await fetch(`https://emplyee-management-server.vercel.app/users/${employee._id}/verify`, {
        method: "PATCH",
      });
      return res.json();
    },
    onSuccess: (_, employee) => {
      queryClient.invalidateQueries(["employees"]);
      Swal.fire({
        icon: "success",
        title: "Verification Updated",
        text: `${employee.name} is now ${!employee.isVerified ? "verified" : "unverified"}.`,
      });
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update verification.",
      });
    },
  });

  const payEmployee = useMutation({
    mutationFn: async ({ email, salary, month, year }) => {
      const res = await fetch("https://emplyee-management-server.vercel.app/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, salary, month, year, status: "pending" }),
      });
      if (!res.ok) throw new Error("Payment failed");
      return res.json();
    },
    onMutate: () => setPaying(true),
    onSettled: () => setPaying(false),
    onSuccess: () => {
      queryClient.invalidateQueries(["employees"]);
      setSelectedEmployee(null);
      Swal.fire({
        icon: "success",
        title: "Payment Requested",
        text: "Payment request sent successfully!",
      });
    },
    onError: (err) =>
      Swal.fire({
        icon: "error",
        title: "Payment Failed",
        text: err.message || "Something went wrong.",
      }),
  });

  const columnHelper = createColumnHelper();

  const columns = [
    columnHelper.accessor("name", { header: "Name" }),
    columnHelper.accessor("email", { header: "Email" }),
    columnHelper.accessor("isVerified", {
      header: "Verified",
      cell: (info) => (
        <button
          onClick={() => toggleVerify.mutate(info.row.original)}
          className="text-xl"
          title={info.getValue() ? "Verified" : "Not verified"}
        >
          {info.getValue() ? <FaCheck className="text-green-600" /> : <FaTimes className="text-red-500" />}
        </button>
      ),
    }),
    columnHelper.accessor("bank_account_no", { header: "Bank Account" }),
    columnHelper.accessor("salary", { header: "Salary" }),
    columnHelper.display({
      header: "Pay",
      cell: (info) => (
        <button
          onClick={() => setSelectedEmployee(info.row.original)}
          disabled={!info.row.original.isVerified || paying}
          title={
            !info.row.original.isVerified
              ? "Employee not verified"
              : paying
              ? "Processing..."
              : "Click to pay"
          }
          className={`px-3 py-1 rounded text-white transition ${
            info.row.original.isVerified
              ? "bg-indigo-600 hover:bg-indigo-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {paying && selectedEmployee?._id === info.row.original._id ? "Paying..." : <FaMoneyBill />}
        </button>
      ),
    }),
    columnHelper.display({
      header: "Details",
      cell: (info) => (
        <Link
          to={`/dashboard/details/${info.row.original.email}`}
          className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded"
        >
          <FaInfoCircle />
        </Link>
      ),
    }),
  ];

  const table = useReactTable({
    data: employees,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Employee List</h1>
      {isLoading ? (
        <p>Loading employees...</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full border">
            <thead className="bg-gray-100">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-4 py-2 text-left border-b">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-2 border-b">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pay Modal */}
      {selectedEmployee && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 100 }} className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Pay {selectedEmployee.name}</h2>
            <p>Salary: {selectedEmployee.salary}</p>
            <input type="text" placeholder="Month" className="input input-bordered w-full mb-2" value={month} onChange={(e) => setMonth(e.target.value)} />
            <input type="number" placeholder="Year" className="input input-bordered w-full mb-2" value={year} onChange={(e) => setYear(e.target.value)} />
            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  payEmployee.mutate({
                    email: selectedEmployee.email,
                    salary: selectedEmployee.salary,
                    month,
                    year,
                  })
                }
                disabled={paying}
                className="btn btn-success"
              >
                {paying ? "Processing..." : "Pay"}
              </button>
              <button onClick={() => setSelectedEmployee(null)} className="btn btn-error">
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EmployeeList;
