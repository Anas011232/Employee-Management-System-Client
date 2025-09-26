import React, { useState, useContext } from "react";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../Authentication/AuthContext";
import Modal from "../Modal/Modal";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);
const TASK_OPTIONS = ["Sales", "Support", "Content", "Paper-work", "Research", "Meeting"];

// Fetch works
const fetchWorks = async ({ queryKey }) => {
  const [, email] = queryKey;
  const res = await fetch(`https://emplyee-management-server.vercel.app/works?email=${encodeURIComponent(email)}`);
  if (!res.ok) throw new Error("Failed to fetch works");
  return res.json();
};

const WorkSheet = () => {
  const { user } = useContext(AuthContext);
  const email = user?.email;
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["works", email],
    queryFn: fetchWorks,
    enabled: !!email,
  });

  const [task, setTask] = useState(TASK_OPTIONS[0]);
  const [hours, setHours] = useState("");
  const [date, setDate] = useState(new Date());
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // Add work
  const addWorkMut = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch("https://emplyee-management-server.vercel.app/works", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to add work");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries(["works", email]),
  });

  // Update work
  const updateWorkMut = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await fetch(`https://emplyee-management-server.vercel.app/works/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to update work");
      return res.json();
    },
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries(["works", email]);
      const previous = queryClient.getQueryData(["works", email]);
      queryClient.setQueryData(["works", email], old => ({
        ...old,
        works: old.works.map(w => w._id === id ? { ...w, ...payload } : w)
      }));
      return { previous };
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(["works", email], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries(["works", email]);
    }
  });

  // Delete work
  const deleteWorkMut = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`https://emplyee-management-server.vercel.app/works/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete work");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries(["works", email]),
  });

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!hours || isNaN(hours) || Number(hours) <= 0) {
      return MySwal.fire({
        title: "Invalid Input",
        text: "Please enter valid hours greater than 0.",
        icon: "warning",
        confirmButtonColor: "#facc15",
      });
    }

    const payload = { email, task, hours: Number(hours), date: date.toISOString() };
    try {
      await addWorkMut.mutateAsync(payload);
      setHours("");
      setDate(new Date());
      MySwal.fire({
        title: "Success!",
        text: "Work task added successfully!",
        icon: "success",
        confirmButtonColor: "#4f46e5",
      });
    } catch (err) {
      MySwal.fire({
        title: "Error!",
        text: err.message || "Failed to add work task.",
        icon: "error",
        confirmButtonColor: "#ef4444",
      });
    }
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleUpdate = async (updated) => {
    const payload = { task: updated.task, hours: Number(updated.hours), date: updated.date };
    try {
      await updateWorkMut.mutateAsync({ id: updated._id, payload });
      setModalOpen(false);
      setEditingItem(null);
    } catch (err) {}
  };

  const handleDelete = (id) => {
    MySwal.fire({
      title: "Are you sure?",
      text: "This entry will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteWorkMut.mutateAsync(id)
          .then(() => {
            MySwal.fire({
              title: "Deleted!",
              text: "Work entry deleted successfully.",
              icon: "success",
              confirmButtonColor: "#4f46e5",
            });
          })
          .catch(() => {
            MySwal.fire({
              title: "Error!",
              text: "Failed to delete the work entry.",
              icon: "error",
              confirmButtonColor: "#ef4444",
            });
          });
      }
    });
  };

  const works = data?.works || [];

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <motion.h1 className="text-2xl font-bold mb-4" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        Work Sheet
      </motion.h1>

      {/* Add Form */}
      <motion.form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-3 md:items-end bg-white p-4 rounded-lg shadow-sm overflow-x-auto">
        <div className="flex-1 min-w-[120px]">
          <label className="block text-sm text-gray-600">Task</label>
          <select value={task} onChange={(e) => setTask(e.target.value)} className="w-full p-2 border rounded">
            {TASK_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="min-w-[100px]">
          <label className="block text-sm text-gray-600">Hours</label>
          <input type="number" step="0.1" value={hours} onChange={(e) => setHours(e.target.value)} className="p-2 border rounded w-full" />
        </div>
        <div className="min-w-[150px]">
          <label className="block text-sm text-gray-600">Date</label>
          <DatePicker selected={date} onChange={(d) => setDate(d)} className="w-full p-2 border rounded" />
        </div>
        <div className="md:w-44">
          <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded shadow">Add / Submit</button>
        </div>
      </motion.form>

      {/* Table */}
      <div className="mt-6 bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Task</th>
              <th className="px-4 py-3 text-left">Hours</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? <tr><td colSpan="4" className="p-4 text-center">Loading...</td></tr>
            : isError ? <tr><td colSpan="4" className="p-4 text-center">Error loading</td></tr>
            : works.length === 0 ? <tr><td colSpan="4" className="p-4 text-center">No entries yet</td></tr>
            : works.slice().sort((a,b)=>new Date(b.date)-new Date(a.date)).map(w => (
              <tr key={w._id} className="border-t">
                <td className="px-4 py-3 whitespace-nowrap">{new Date(w.date).toLocaleDateString()}</td>
                <td className="px-4 py-3 whitespace-nowrap">{w.task}</td>
                <td className="px-4 py-3 whitespace-nowrap">{w.hours}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(w)} className="px-3 py-1 bg-yellow-100 rounded hover:bg-yellow-200"><FaEdit /></button>
                    <button onClick={() => handleDelete(w._id)} className="px-3 py-1 bg-red-100 rounded hover:bg-red-200"><FaTrash /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isModalOpen && editingItem && (
        <Modal onClose={() => setModalOpen(false)}>
          <EditForm initial={editingItem} onCancel={() => setModalOpen(false)} onSubmit={handleUpdate} />
        </Modal>
      )}
    </div>
  );
};

// Edit Form Component
const EditForm = ({ initial, onCancel, onSubmit }) => {
  const [task, setTask] = useState(initial.task);
  const [hours, setHours] = useState(initial.hours);
  const [date, setDate] = useState(new Date(initial.date));

  const handleSave = (e) => {
    e.preventDefault();
    const updated = { ...initial, task, hours: Number(hours), date: date.toISOString() };
    onSubmit(updated);
  };

  return (
    <form onSubmit={handleSave} className="space-y-3 p-4">
      <h3 className="font-semibold text-lg">Edit Entry</h3>
      <div>
        <label className="text-sm">Task</label>
        <select value={task} onChange={(e) => setTask(e.target.value)} className="w-full p-2 border rounded">
          {TASK_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm">Hours</label>
        <input type="number" value={hours} onChange={(e) => setHours(e.target.value)} className="w-full p-2 border rounded" />
      </div>
      <div>
        <label className="text-sm">Date</label>
        <DatePicker selected={date} onChange={(d) => setDate(d)} className="w-full p-2 border rounded" />
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="px-3 py-2 border rounded">Close</button>
        <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded">Update</button>
      </div>
    </form>
  );
};

export default WorkSheet;
