import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
    FaTasks,
    FaChartLine,
    FaUsers,
    FaMoneyCheckAlt,
    FaCrown,
    FaRegSmileBeam,
    FaEnvelope,
} from "react-icons/fa";
import { NavLink } from "react-router";

// ✅ Feature Cards Data
const sections = [
    {
        icon: <FaTasks size={40} className="text-indigo-500" />,
        title: "Task Management",
        desc: "Easily create, assign, and track daily employee tasks.",
    },
    {
        icon: <FaMoneyCheckAlt size={40} className="text-purple-500" />,
        title: "Salary Control",
        desc: "Automated salary processing & performance-based adjustments.",
    },
    {
        icon: <FaUsers size={40} className="text-pink-500" />,
        title: "Employee Directory",
        desc: "Keep all employee records safe and easily accessible.",
    },
    {
        icon: <FaChartLine size={40} className="text-green-500" />,
        title: "Performance Analytics",
        desc: "Visualize team growth and individual progress in real-time.",
    },
];

const MainLayout = () => {
    return (
        <div className="bg-white text-gray-800 font-sans overflow-hidden">

            {/* 🌈 Hero Section with Slider */}
            <section className="relative w-full h-[80vh]">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 4000 }}
                    loop
                    className="h-full"
                >
                    {[
                        "banner.jpg",
                        "em2.jpg",

                       
                    ].map((img, index) => (
                        <SwiperSlide key={index}>
                            <div
                                className="relative h-[80vh] flex flex-col items-center justify-center bg-cover bg-center"
                                style={{ backgroundImage: `url(${img})` }}
                            >
                                <div className="absolute inset-0 bg-black/50"></div>
                                <motion.div
                                    className="relative z-10 text-center text-white px-6"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7 }}
                                >
                                    <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg">
                                        Empower Your Team with <span className="text-indigo-400">eMpulse</span>
                                    </h1>
                                    <p className="mt-4 text-lg max-w-2xl mx-auto text-gray-200">
                                        Streamline employee operations, automate HR processes, and visualize performance effortlessly.
                                    </p>
                                    <motion.button
                                        className="mt-8 bg-indigo-500 text-white px-6 py-3 rounded-full text-lg shadow-lg hover:bg-indigo-600"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                         <NavLink
                                                to="/dashboard"
                                                className={({ isActive }) =>
                                                  `px-4 py-2 rounded-lg transition ${
                                                    isActive
                                                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                                                      : "hover:text-indigo-500"
                                                  }`
                                                } 
                                              >
                                                Explore Dashboard
                                              </NavLink>
                                    </motion.button>
                                </motion.div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>
{/* 💡 About Section (Fancy Text Version) */}
<section className="py-24 px-6 md:px-20 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 text-center">
  <motion.h2
    className="text-5xl font-extrabold mb-12 text-gray-800"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
  >
    About <span className="text-indigo-600">eMpulse</span>
  </motion.h2>
  
  <p className="max-w-3xl mx-auto text-gray-600 text-lg mb-16">
    eMpulse simplifies HR operations by combining automation, analytics, and performance insights into one powerful dashboard. 
    <br />Save time, increase productivity, and keep your team engaged.
  </p>

  {/* Feature Highlights */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
    {[
      { icon: "⚡", title: "Automate Tasks", desc: "Assign and track tasks effortlessly." },
      { icon: "📊", title: "Analytics", desc: "Monitor performance in real-time." },
      { icon: "💼", title: "HR Management", desc: "Keep employee data organized and secure." },
    ].map((feature, i) => (
      <motion.div
        key={i}
        className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-3"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.2 }}
      >
        <div className="text-5xl mb-4">{feature.icon}</div>
        <h3 className="text-2xl font-bold mb-2 text-indigo-600">{feature.title}</h3>
        <p className="text-gray-600">{feature.desc}</p>
      </motion.div>
    ))}
  </div>


</section>


            {/* 🚀 Features Section */}
            <section className="py-24 px-6 md:px-20 bg-white text-center relative">
                <h2 className="text-5xl font-extrabold mb-12 text-gray-800">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
                    {sections.map((item, i) => (
                        <motion.div
                            key={i}
                            className="p-10 bg-gradient-to-tr from-indigo-50 to-purple-50 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-transform hover:-translate-y-3"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <div className="flex flex-col items-center">
                                <div className="bg-white p-5 rounded-full shadow-md mb-4">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-semibold mt-3">{item.title}</h3>
                                <p className="text-gray-600 mt-2 text-sm">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 📊 Dashboard Preview */}
            <section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
                <h2 className="text-5xl font-extrabold mb-12 text-gray-800">Dashboard Overview</h2>
                <motion.img
                    src="dashboard.png"
                    alt="Dashboard Preview"
                    className="mx-auto rounded-3xl shadow-2xl hover:shadow-3xl transition-transform duration-500"
                    whileInView={{ opacity: 1, scale: 1 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                />
            </section>

            {/* 💬 Testimonials Slider */}
            <section className="py-24 px-6 md:px-20 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 text-center">
                <h2 className="text-5xl font-extrabold mb-12 text-gray-800">Client Testimonials</h2>
                <Swiper
                    modules={[Autoplay, Pagination]}
                    autoplay={{ delay: 4000 }}
                    pagination={{ clickable: true }}
                    loop
                    className="max-w-4xl mx-auto"
                >
                    {[
                        {
                            name: "Sarah, HR Manager",
                            text: "Our HR workload dropped by 70%! eMpulse transformed how we manage employees.",
                        },
                        {
                            name: "John, Developer",
                            text: "Employee tracking became super easy and transparent. A must-have system!",
                        },
                        {
                            name: "Elena, CEO",
                            text: "Everything from attendance to analytics is beautifully integrated.",
                        },
                    ].map((review, index) => (
                        <SwiperSlide key={index}>
                            <motion.div
                                className="bg-white p-10 rounded-3xl shadow-xl max-w-3xl mx-auto hover:scale-105 transition-transform"
                                whileHover={{ scale: 1.03 }}
                            >
                                <p className="italic text-gray-700 text-lg">“{review.text}”</p>
                                <p className="mt-4 font-semibold text-indigo-600">{review.name}</p>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            {/* 🌟 Employee Spotlight */}
<section className="py-24 px-6 md:px-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-center">
  <h2 className="text-5xl font-extrabold mb-12 text-gray-800">Employee Spotlight</h2>
  <Swiper
    modules={[Autoplay, Pagination]}
    autoplay={{ delay: 3500 }}
    pagination={{ clickable: true }}
    loop
    className="max-w-5xl mx-auto"
  >
    {[
      {
        name: "Anas",
        role: "HR Executive",
        img: "https://i.ibb.co.com/nNcJjMS9/anas.png",
        quote: "Managing people has never been smoother — eMpulse made my work effortless.",
      },
      {
        name: "Michael Lee",
        role: "Finance Officer",
        img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&w=800&q=80",
        quote: "Salary automation saved hours of manual work each month.",
      },
      {
        name: "Sophia Turner",
        role: "Developer",
        img: "https://images.unsplash.com/photo-1614289373587-8e94d5cf55e3?auto=format&w=800&q=80",
        quote: "Performance analytics helped me improve every week.",
      },
    ].map((emp, i) => (
      <SwiperSlide key={i}>
        <motion.div
          className="bg-white p-10 rounded-3xl shadow-xl max-w-3xl mx-auto hover:shadow-2xl transition-transform"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={emp.img}
            alt={emp.name}
            className="w-32 h-32 object-cover mx-auto rounded-full mb-6 shadow-md border-4 border-indigo-200"
          />
          <h3 className="text-2xl font-semibold text-indigo-600">{emp.name}</h3>
          <p className="text-gray-500 mb-3">{emp.role}</p>
          <p className="italic text-gray-700 max-w-xl mx-auto">“{emp.quote}”</p>
        </motion.div>
      </SwiperSlide>
    ))}
  </Swiper>
</section>
{/* ⚙️ Workflow Automation */}
<section className="py-24 px-6 md:px-20 bg-gray-50 text-center">
  <h2 className="text-5xl font-extrabold mb-16 text-gray-800">Workflow Automation</h2>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
    {[
      { title: "Employee Added", color: "from-indigo-400 to-blue-500", icon: "👤" },
      { title: "Task Assigned", color: "from-purple-400 to-pink-500", icon: "📝" },
      { title: "Performance Tracked", color: "from-green-400 to-emerald-500", icon: "📊" },
      { title: "Salary Processed", color: "from-yellow-400 to-orange-500", icon: "💰" },
    ].map((step, i) => (
      <motion.div
        key={i}
        className={`p-10 rounded-3xl text-white font-semibold text-xl shadow-lg bg-gradient-to-tr ${step.color} flex flex-col items-center justify-center hover:scale-105 transition-transform duration-500`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.2 }}
      >
        <div className="bg-white text-3xl w-20 h-20 flex items-center justify-center rounded-full mb-6 shadow-md text-black">
          {step.icon}
        </div>
        <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
        <p className="text-white/90 text-sm">
          {/* Optional short description */}
          {/* Example: "Automate employee onboarding seamlessly" */}
        </p>
      </motion.div>
    ))}
  </div>
</section>


{/* 💾 Real-Time Data Insights */}
<section className="py-24 px-6 md:px-20 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 text-center">
  <h2 className="text-5xl font-extrabold mb-12 text-gray-800">System Insights</h2>
  <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-6xl mx-auto">
    {[
      { title: "Active Employees", number: 324, color: "text-indigo-600" },
      { title: "Projects Managed", number: 87, color: "text-purple-600" },
      { title: "Payments Processed", number: 5400, color: "text-pink-600" },
      { title: "Tasks Completed", number: 12890, color: "text-green-600" },
    ].map((stat, i) => (
      <motion.div
        key={i}
        className="bg-white p-10 rounded-3xl shadow-xl hover:-translate-y-2 transition-transform"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.3 }}
      >
        <motion.h3
          className={`text-5xl font-extrabold ${stat.color}`}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {stat.number.toLocaleString()}
        </motion.h3>
        <p className="mt-3 text-gray-600 text-lg">{stat.title}</p>
      </motion.div>
    ))}
  </div>
</section>



{/* 💬 Company Culture */}
<section className="py-24 px-6 md:px-20 bg-gradient-to-r from-indigo-50 via-pink-50 to-purple-50 text-center">
  <h2 className="text-5xl font-extrabold mb-12 text-gray-800">Life at eMpulse</h2>
  <Swiper
    modules={[Autoplay, Pagination]}
    autoplay={{ delay: 4000 }}
    pagination={{ clickable: true }}
    loop
    className="max-w-5xl mx-auto"
  >
    {[
      {
        img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&w=1600&q=80",
        caption: "Team Celebrations 🎉",
      },
      {
        img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&w=1600&q=80",
        caption: "Collaborative Workspaces 🤝",
      },
      {
        img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&w=1600&q=80",
        caption: "Innovation in Action 💡",
      },
    ].map((item, i) => (
      <SwiperSlide key={i}>
        <motion.div
          className="relative w-full h-[60vh] rounded-3xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={item.img}
            alt={item.caption}
            className="w-full h-full object-cover brightness-90"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <motion.p
              className="text-white text-3xl font-semibold drop-shadow-lg"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {item.caption}
            </motion.p>
          </div>
        </motion.div>
      </SwiperSlide>
    ))}
  </Swiper>
</section>



           

        </div>
    );
};

export default MainLayout;
