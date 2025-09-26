import React, { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaMoneyCheckAlt,
  FaUserCircle,
  FaUsers,
  FaChartLine,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink, Outlet, useLocation } from "react-router";
import { AuthContext } from "../Authentication/AuthContext";
import axios from "axios";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const isDashboardHome = location.pathname === "/dashboard";

  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch messages for Admin/HR
  useEffect(() => {
    if ((user?.role === "Admin" || user?.role === "HR") && isDashboardHome) {
      const fetchMessages = async () => {
        setLoading(true);
        try {
          const res = await axios.get("https://emplyee-management-server.vercel.app/api/messages");
          setMessages(res.data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchMessages();
    }
  }, [user, isDashboardHome]);

  const handleReply = async (id) => {
    if (!replyText) return;
    try {
      await axios.post(`https://emplyee-management-server.vercel.app/api/messages/reply/${id}`, {
        by: user.role,
        text: replyText,
      });
      setMessages((prev) =>
        prev.map((msg) =>
          msg._id === id
            ? {
              ...msg,
              replies: [
                ...(msg.replies || []),
                { by: user.role, text: replyText, createdAt: new Date() },
              ],
            }
            : msg
        )
      );
      setReplyText("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between bg-white p-4 shadow">
        <div className="flex items-center gap-2">
          {user?.photoURL ? (
            <img
              src={user?.photoURL}
              alt="User"
              className="w-10 h-10 rounded-full border-2 border-indigo-500 hover:scale-110 transition"
            />
          ) : (
            <FaUserCircle className="w-10 h-10 text-indigo-500 hover:scale-110 transition" />
          )}
          <div>
            <p className="font-bold text-lg text-gray-700">
              {user?.name || "User"}
            </p>
            <p className="text-sm text-gray-500">{user?.role || "Employee"}</p>
          </div>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-2xl text-indigo-600"
        >
          {sidebarOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -250, opacity: 0 }}
        animate={{
          x: sidebarOpen || window.innerWidth >= 768 ? 0 : -250,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 80 }}
        className={`fixed md:static top-0 left-0 h-full md:h-auto z-40 w-64 bg-white shadow-lg flex flex-col transform md:translate-x-0 transition-transform duration-100 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
      >
        <div className="p-6 border-b hidden md:flex items-center gap-2">
          {user?.photoURL ? (
            <img
              src={user?.photoURL}
              alt="User"
              className="w-10 h-10 rounded-full border-2 border-indigo-500 hover:scale-110 transition"
            />
          ) : (
            <FaUserCircle className="w-10 h-10 text-indigo-500 hover:scale-110 transition" />
          )}
          <div>
            <p className="font-bold text-xl text-gray-700">
              {user?.name || "User"}
            </p>
            <p className="text-sm text-gray-500">{user?.role || "Employee"}</p>
          </div>
        </div>

        <nav className="flex-1 mt-4">
          {/* Work Sheet */}
          {(user?.role === "Employee" ||
            user?.role === "HR" ||
            user?.role === "Admin") && (
              <NavLink
                to="/dashboard/work-sheet"
                className={({ isActive }) =>
                  `flex items-center gap-3 p-4 text-gray-700 hover:bg-indigo-100 ${isActive ? "" : ""
                  }`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <FaClipboardList /> Work Sheet
              </NavLink>
            )}

          {/* Payment History */}
          {(user?.role === "Employee" ||
            user?.role === "HR" ||
            user?.role === "Admin") && (
              <NavLink
                to="/dashboard/payment-history"
                className={({ isActive }) =>
                  `flex items-center gap-3 p-4 text-gray-700 hover:bg-indigo-100 ${isActive ? "bg-indigo-100 font-semibold text-indigo-700" : ""
                  }`
                }
                onClick={() => setSidebarOpen(false)}
              >
                <FaMoneyCheckAlt /> Payment History
              </NavLink>
            )}

          {/* Employee List */}
          {(user?.role === "HR" || user?.role === "Admin") && (
            <NavLink
              to="/dashboard/employee-list"
              className={({ isActive }) =>
                `flex items-center gap-3 p-4 text-gray-700 hover:bg-indigo-100 ${isActive ? "bg-indigo-100 font-semibold text-indigo-700" : ""
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <FaUsers /> Employee List
            </NavLink>
          )}

          {/* Progress */}
          {user?.role === "HR" && (
            <NavLink
              to="/dashboard/progress"
              className={({ isActive }) =>
                `flex items-center gap-3 p-4 text-gray-700 hover:bg-indigo-100 ${isActive ? "bg-indigo-100 font-semibold text-indigo-700" : ""
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <FaChartLine /> Progress
            </NavLink>
          )}
        </nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6 mt-16 md:mt-0">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-indigo-50 p-6 rounded-lg shadow mb-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-indigo-700">
              Welcome back,{" "}
              <span className="text-indigo-900">{user?.name || "User"}</span>!
            </h1>
            <p className="text-gray-600 mt-1">
              Here's what's happening in your workspace today.
            </p>
          </div>
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
            }}
            className="text-5xl md:text-6xl text-indigo-400"
          >
            👋
          </motion.div>
        </motion.div>

        {/* Outlet + Messages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-50 p-4 rounded shadow min-h-[400px]"
        >
          <Outlet />

          {/* Messages Section for Admin/HR only */}
          {(user?.role === "Admin" || user?.role === "HR") &&
            isDashboardHome && (
              <div className="mt-6">
                <h2 className="text-xl font-bold mb-4">Messages</h2>
                {loading && <p>Loading messages...</p>}
                {messages?.length === 0 && !loading && (
                  <p>No messages found.</p>
                )}
                {messages?.map((msg) => (
                  <div
                    key={msg._id}
                    className="border p-4 rounded mb-3 bg-white"
                  >
                    <p>
                      <strong>From:</strong> {msg.email}
                    </p>
                    <p>
                      <strong>Message:</strong> {msg.message}
                    </p>
                    <div className="mt-2">
                      <strong>Replies:</strong>
                      {msg.replies?.length === 0 ? (
                        <p className="text-sm text-gray-500">No replies yet.</p>
                      ) : (
                        msg.replies.map((r, i) => (
                          <p key={i} className="text-sm text-gray-700">
                            <strong>{r.by}:</strong> {r.text}
                          </p>
                        ))
                      )}
                    </div>
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type reply..."
                        className="p-2 border rounded flex-1"
                      />
                      <button
                        onClick={() => handleReply(msg._id)}
                        className="bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
