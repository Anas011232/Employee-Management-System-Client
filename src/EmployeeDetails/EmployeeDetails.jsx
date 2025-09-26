
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const EmployeeDetails = () => {
  const { slug } = useParams(); // employee email or uid
  const [employee, setEmployee] = useState(null);
  const [payments, setPayments] = useState([]);
  

  // Fetch employee details
  useEffect(() => {
    fetch(`https://emplyee-management-server.vercel.app/users/${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((data) => {
        setEmployee(data.user || data.employee || data);
      })
      .catch((err) => console.error("Error fetching employee:", err));
  }, [slug]);

  // Fetch payments (salary history)
  useEffect(() => {
    fetch(`https://emplyee-management-server.vercel.app/payments/${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((data) => {
        const rawPayments = data.payments || data || [];
        const formatted = rawPayments.map((p) => ({
          monthYear: `${p.month} ${p.year}`,
          salary: Number(p.salary),
        }));
        setPayments(formatted);
      })
      .catch((err) => console.error("Error fetching payments:", err));
  }, [slug]);

  if (!employee) return <p className="text-center mt-6">Loading employee details...</p>;

  const maxSalary =
    payments.length > 0 ? Math.max(...payments.map((p) => p.salary)) : 0;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Employee Info */}
      <div className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-md border">
        <img
          src={employee.photoURL}
          alt={employee.name}
          className="w-28 h-28 rounded-full object-cover border"
        />
        <div>
          <h2 className="text-2xl font-semibold">{employee.name}</h2>
          <p className="text-gray-600">Email: {employee.email}</p>
          <p className="text-gray-600">Designation: {employee.designation || "Employee"}</p>
          <p className="text-gray-600">
            Base Salary: {employee.salary ? `${employee.salary}৳` : "N/A"}
          </p>
        </div>
      </div>

      {/* Salary Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md border">
        <h3 className="text-xl font-semibold mb-4">Salary History</h3>
        {payments.length > 0 ? (
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={payments}
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="monthYear"
                  label={{ value: "Month-Year", position: "insideBottom", offset: -5 }}
                />
                <YAxis
                  domain={[0, maxSalary + 1000]}
                  label={{ value: "Salary (৳)", angle: -90, position: "insideLeft" }}
                />
                <Tooltip formatter={(value) => `${value}৳`} />
                <Bar dataKey="salary" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-gray-500">No payment records found</p>
        )}
      </div>
    </div>
  );
};

export default EmployeeDetails;
