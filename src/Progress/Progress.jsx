import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const Progress = () => {
  const [works, setWorks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [search, setSearch] = useState("");

  // Fetch all employees
  useEffect(() => {
    fetch("https://emplyee-management-server.vercel.app/users?role=employee")
      .then(res => res.json())
      .then(data => setEmployees(data.users || []))
      .catch(err => setEmployees([]));
  }, []);

  // Fetch works with filters
  useEffect(() => {
    const controller = new AbortController();
    const params = [];
    if (selectedEmployee) params.push(`email=${encodeURIComponent(selectedEmployee)}`);
    if (selectedMonth) params.push(`month=${encodeURIComponent(selectedMonth)}`);
    if (search) params.push(`search=${encodeURIComponent(search)}`);

    const url = `https://emplyee-management-server.vercel.app/works?${params.join("&")}`;

    fetch(url, { signal: controller.signal })
      .then(res => res.json())
      .then(data => setWorks(data.works || []))
      .catch(err => {
        if (err.name !== "AbortError") setWorks([]);
      });

    return () => controller.abort();
  }, [selectedEmployee, selectedMonth, search]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto p-4 sm:p-6"
    >
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Employee Progress</h1>

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-between mb-6">
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            className="select select-bordered w-full sm:w-60"
            value={selectedEmployee}
            onChange={(e) => setSelectedEmployee(e.target.value)}
          >
            <option value="">All Employees</option>
            {employees.map(emp => (
              <option key={emp._id} value={emp.email}>{emp.name}</option>
            ))}
          </select>

          <select
            className="select select-bordered w-full sm:w-40"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="">Select Month</option>
            {months.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <input
          type="text"
          placeholder="Search by task or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered w-full sm:w-64"
        />
      </div>

      {/* Work Records Table */}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
            <tr>
              <th className="px-4 py-3 border-r">Employee</th>
              <th className="px-4 py-3 border-r">Task</th>
              <th className="px-4 py-3 border-r">Hours Worked</th>
              <th className="px-4 py-3 border-r">Date</th>
            </tr>
          </thead>
          <tbody>
            {works.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-6 text-center text-gray-500">
                  No records found
                </td>
              </tr>
            ) : (
              works
                .slice()
                .sort((a,b)=>new Date(b.date) - new Date(a.date))
                .map(work => (
                <tr key={work._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 border-b border-gray-200 font-medium">{work.employeeName || work.email}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{work.task}</td>
                  <td className="px-4 py-3 border-b border-gray-200 text-center">{work.hours}</td>
                  <td className="px-4 py-3 border-b border-gray-200">{new Date(work.date).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Progress;
