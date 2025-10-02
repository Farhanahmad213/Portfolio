// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Skills() {
  const skills = ["Python", "Pandas", "Excel", "Power BI", "HTML", "CSS", "JavaScript", "React"];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const card = {
    hidden: { opacity: 0, x: -80, scale: 0.8 },
    show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="bg-[#1a1a2e] rounded-3xl p-12 shadow-lg flex justify-center overflow-hidden">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-6 w-full max-w-md"
      >
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-extrabold mb-6 text-white text-center tracking-wide"
        >
          SKILLS
        </motion.h2>

        {skills.map((s, i) => (
          <motion.div
            key={i}
            variants={card}
            whileHover={{
              scale: 1.1,
              rotate: [0, 2, -2, 0],
              boxShadow: "0 0 20px #00BFFF, 0 0 40px #1E90FF",
            }}
            className="p-6 bg-gradient-to-r from-blue-600/30 to-blue-400/20 rounded-2xl text-center cursor-pointer border border-blue-500 shadow-md text-white font-semibold transition"
          >
            {s}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
