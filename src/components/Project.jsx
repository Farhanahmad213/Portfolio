// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaBrain, FaPython, FaLaptopCode } from "react-icons/fa";

export default function Projects() {
  const projects = [
    { title: "Plant Disease Detection", desc: "Machine Learning Project", icon: <FaBrain className="text-5xl text-cyan-400 mb-4" /> },
    { title: "Jarvis", desc: "AI Python Assistant", icon: <FaPython className="text-5xl text-yellow-400 mb-4" /> },
    { title: "Portfolio Website", desc: "Personal Portfolio Design", icon: <FaLaptopCode className="text-5xl text-green-400 mb-4" /> },
  ];

  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // ek ek karke aayenge
      },
    },
  };

  const card = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="bg-[#1a1a2e] rounded-2xl p-12 shadow-lg flex flex-col items-center">
      {/* Section Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl font-extrabold mb-12 text-white tracking-widest"
      >
        PROJECTS
      </motion.h2>

      {/* Projects Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-3 gap-10 w-full max-w-6xl"
      >
        {projects.map((p, i) => (
          <motion.div
            key={i}
            variants={card}
            whileHover={{ scale: 1.08, rotate: 1 }}
            className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1a2e] p-8 rounded-2xl shadow-lg hover:shadow-cyan-400/40 border border-gray-700 cursor-pointer text-center"
          >
            {/* Icon */}
            <div className="flex justify-center">{p.icon}</div>

            {/* Title & Desc */}
            <h3 className="font-bold text-2xl text-cyan-400 mb-3">{p.title}</h3>
            <p className="text-gray-300 text-base">{p.desc}</p>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="mt-6 px-5 py-2 rounded-lg bg-cyan-500 text-white font-semibold hover:bg-cyan-600 transition"
            >
              View Details
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
