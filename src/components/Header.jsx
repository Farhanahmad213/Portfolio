/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import profilePic from "../assets/profile1.jpg";

// Variants for text animation
const letterAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4 },
  }),
};

export default function Header() {
  const name = "I AM FARHAN AHMAD".split(""); // letters array

  return (
    <div className="bg-[#1a1a2e] rounded-2xl p-12 flex justify-between items-center shadow-lg">
      {/* Left Text Section */}
      <div>
        <h1 className="text-5xl font-extrabold text-white tracking-wide flex flex-wrap">
          {name.map((letter, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={letterAnimation}
              className="inline-block"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-gray-400 text-xl mt-4"
        >
          Frontend Developer & Aspiring Data Analyst
        </motion.p>
      </div>

      {/* Profile Image with animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-69 h-69 bg-gray-700 rounded-full overflow-hidden border-4 border-cyan-400 shadow-lg"
      >
        <img
          src={profilePic}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
}
