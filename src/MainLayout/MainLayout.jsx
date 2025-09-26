import React from "react";
import { FaTasks, FaMoneyCheckAlt, FaUsers, FaChartLine, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const sections = [
    {
        icon: <FaTasks size={40} className="text-indigo-500" />,
        title: "Task Management",
        desc: "Employees can update daily tasks and HR can track them seamlessly.",
    },
    {
        icon: <FaMoneyCheckAlt size={40} className="text-purple-500" />,
        title: "Salary Tracking",
        desc: "HR/Admin can approve and manage salaries effortlessly.",
    },
    {
        icon: <FaUsers size={40} className="text-pink-500" />,
        title: "Employee Records",
        desc: "Keep all employee information, bank details, and designations organized.",
    },
    {
        icon: <FaChartLine size={40} className="text-green-500" />,
        title: "Reporting & Analytics",
        desc: "Get visual charts of performance, work hours, and payroll summaries.",
    },
    {
        icon: <FaEnvelope size={40} className="text-yellow-500" />,
        title: "Contact & Support",
        desc: "Employees and visitors can reach out easily for support or queries.",
    },
];

const MainLayout = () => {
    return (
        <div className="font-sans">
            {/* Hero Section */}
            <div
                className="hero  h-[70vh] md:h-140 relative"
                style={{
                    backgroundImage:
                        "url('banner.jpg')",
                }}
            >
                {/* Overlay for better readability */}
                <div className="hero-overlay bg-black/50"></div>

                <div className="hero-content text-neutral-content text-center relative z-10">
                    <div className="max-w-md ">
                        <motion.h1
                            className="mb-5 text-5xl md:text-6xl font-bold"
                            initial={{ y: -50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1 }}
                        >
                            Welcome to eMpulse
                        </motion.h1>

                        <motion.p
                            className="mb-5 text-lg md:text-xl"
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.3 }}
                        >
                            Streamline employee tasks, monitor workflows, and manage salaries efficiently.
                            Your all-in-one Employee Management System.
                        </motion.p>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                        >
                            <button className="btn btn-primary px-6 py-3 text-lg hover:scale-105 transition-transform">
                                Get Started
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>


            {/* Features Section */}
            <section id="features" className="py-20 px-4 bg-gray-50">
                <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                    Features
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                    {sections.map((item, idx) => (
                        <motion.div
                            key={idx}
                            className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.2 }}
                        >
                            {item.icon}
                            <h3 className="text-2xl font-semibold mt-4 mb-2 text-gray-800">
                                {item.title}
                            </h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 px-4 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50">
                <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                    Testimonials
                </h2>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
                    <motion.div
                        className="bg-white p-6 rounded-2xl shadow-lg"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="text-gray-700 italic">
                            "This system drastically reduced our HR workload. Highly recommended!"
                        </p>
                        <p className="mt-4 font-semibold text-gray-800">– Sarah K., HR</p>
                    </motion.div>
                    <motion.div
                        className="bg-white p-6 rounded-2xl shadow-lg"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="text-gray-700 italic">
                            "Employees love updating their tasks here. Super easy to use."
                        </p>
                        <p className="mt-4 font-semibold text-gray-800">– John D., Employee</p>
                    </motion.div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 px-4 bg-white">
                <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
                    How It Works
                </h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                    {["Register/Login", "Update Tasks", "HR Approves", "Payroll Processed"].map(
                        (step, idx) => (
                            <motion.div
                                key={idx}
                                className="bg-indigo-50 p-6 rounded-2xl shadow-lg text-center flex flex-col items-center gap-4 hover:scale-105 transition-transform"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.2 }}
                            >
                                <FaTasks size={40} className="text-indigo-500" />
                                <h3 className="font-semibold text-lg text-gray-800">{step}</h3>
                            </motion.div>
                        )
                    )}
                </div>
            </section>

            

            
        </div>
    );
};

export default MainLayout;
