import React, { useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../Authentication/AuthContext";
import Swal from "sweetalert2";

const fetchPayments = async ({ queryKey }) => {
  const [, email, page] = queryKey;
  const limit = 5;
  const res = await fetch(
    `https://emplyee-management-server.vercel.app/payments?email=${encodeURIComponent(email)}&page=${page}&limit=${limit}`
  );
  if (!res.ok) throw new Error("Failed to fetch payments");
  return res.json();
};

const PaymentHistory = () => {
  const { user } = useContext(AuthContext);
  const [page, setPage] = useState(1);

  //console.log(user);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["payments", user?.email, page],
    queryFn: fetchPayments,
    enabled: !!user?.email,
    keepPreviousData: true,
  });

  useEffect(() => {
    if (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to fetch payment history",
        toast: true,
        position: "top-right",
        timer: 2500,
        showConfirmButton: false,
      });
    }
  }, [error]);

  if (!user || user.role !== "Employee") {
    return (
      <div className="p-6 text-red-500 text-xl font-bold">
        Access Denied: Only Employees can view this page
      </div>
    );
  }

  const payments = (data?.payments || []).filter(p => p.status === "completed"); // শুধু completed payment
  const totalPages = data?.totalPages || 1;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Payment History</h1>

      <div className="bg-white rounded shadow overflow-auto">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Month</th>
              <th className="px-4 py-3 text-left">Year</th>
              <th className="px-4 py-3 text-left">Amount</th>
              <th className="px-4 py-3 text-left">Transaction ID</th>
              <th className="px-4 py-3 text-left">Paid On</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  No payments yet
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{p.month}</td>
                  <td className="px-4 py-3">{p.year}</td>
                  <td className="px-4 py-3">{p.salary} Tk.</td>
                  <td className="px-4 py-3">{p.transactionId || "N/A"}</td>
                  <td className="px-4 py-3">{p.paymentDate ? new Date(p.paymentDate).toLocaleDateString() : "N/A"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span>
          Page {page} / {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PaymentHistory;
