// src/pages/Payroll.jsx
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FaMoneyBill } from "react-icons/fa";
import Swal from "sweetalert2";

const fetchPayments = async () => {
  const res = await fetch("https://emplyee-management-server.vercel.app/admin/payroll", {
    headers: { "x-admin-email": "admin@example.com" },
  });
  if (!res.ok) throw new Error("Failed to fetch payments");
  return res.json();
};

const Payroll = () => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["payroll"], queryFn: fetchPayments });
  const payments = data?.payments || [];

  const approvePayment = useMutation({
    mutationFn: async (paymentId) => {
      const res = await fetch(`https://emplyee-management-server.vercel.app/admin/payroll/${paymentId}/complete`, {
        method: "PATCH",
        headers: { "x-admin-email": "admin@example.com" },
      });
      if (!res.ok) throw new Error("Payment failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["payroll"]);
      Swal.fire({
        icon: "success",
        title: "Payment Approved",
        text: "The payment has been successfully approved!",
      });
    },
    onError: (err) => {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Payment failed",
      });
    },
  });

  return (
    <motion.div
      className="p-6 max-w-7xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-bold mb-6 text-indigo-700">Payroll</h1>
      {isLoading ? (
        <p className="text-gray-500">Loading payments...</p>
      ) : payments.length === 0 ? (
        <p>No pending payments.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow">
          <table className="min-w-full bg-white border">
            <thead className="bg-indigo-50">
              <tr>
                <th className="px-4 py-2 border-b text-left">Name</th>
                <th className="px-4 py-2 border-b text-left">Salary</th>
                <th className="px-4 py-2 border-b text-left">Month</th>
                <th className="px-4 py-2 border-b text-left">Year</th>
                <th className="px-4 py-2 border-b text-left">Status</th>
                <th className="px-4 py-2 border-b text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id} className="hover:bg-indigo-50">
                  <td className="px-4 py-2 border-b">{p.name}</td>
                  <td className="px-4 py-2 border-b">{p.salary}</td>
                  <td className="px-4 py-2 border-b">{p.month}</td>
                  <td className="px-4 py-2 border-b">{p.year}</td>
                  <td className="px-4 py-2 border-b">
                    {p.status === "completed" ? (
                      <span className="text-green-600 font-semibold">Completed</span>
                    ) : (
                      <span className="text-red-500 font-semibold">Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-2 border-b">
                    <button
                      onClick={() => approvePayment.mutate(p._id)}
                      disabled={p.status === "completed"}
                      className={`px-3 py-1 rounded text-white flex items-center gap-1 ${
                        p.status === "completed"
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-indigo-600 hover:bg-indigo-700"
                      }`}
                    >
                      <FaMoneyBill /> Pay
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};

export default Payroll;
