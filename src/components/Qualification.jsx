// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

export default function Qualification() {
  const items = [
    { title: "MCA", detail: "Ongoing, 1st Year", percent: null },
    { title: "BCA", detail: "Deen Dayal Upadhaya University", percent: 81 },
    { title: "12th", detail: "Mathma Gandhi Inter College", percent: 65 },
    { title: "10th", detail: "Mathma Gandhi Inter College", percent: 80 },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const item = {
    hidden: { opacity: 0, x: -60, scale: 0.9 },
    show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <div className="bg-[#1a1a2e] rounded-2xl p-12 shadow-lg">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-extrabold mb-12 text-white tracking-widest text-center"
      >
        QUALIFICATION
      </motion.h2>

      {/* Timeline */}
      <motion.ul
        variants={container}
        initial="hidden"
        animate="show"
        className="relative border-l-4 border-cyan-500 pl-8 space-y-10"
      >
        {items.map((q, i) => (
          <motion.li
            key={i}
            variants={item}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-6 flex items-center justify-center w-10 h-10 bg-cyan-500 rounded-full text-white shadow-lg">
              <FaGraduationCap size={18} />
            </span>

            {/* Card */}
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1a2e] p-6 rounded-xl shadow-md hover:shadow-cyan-400/40 border border-gray-700 transition">
              <div className="flex justify-between items-center">
                <p className="font-bold text-cyan-400 text-xl">{q.title}</p>
                {q.percent && (
                  <span className="text-sm font-semibold text-green-400 bg-green-900/30 px-3 py-1 rounded-lg">
                    {q.percent}%
                  </span>
                )}
              </div>
              <p className="text-gray-300 text-sm mt-2">{q.detail}</p>

              {/* Progress Bar */}
              {q.percent && (
                <div className="mt-4 w-full bg-gray-800 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${q.percent}%` }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-3 bg-cyan-400 rounded-full"
                  />
                </div>
              )}
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
