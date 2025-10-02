// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaRobot } from "react-icons/fa";
import ProgressBar from "./ProgressBar";

export default function About() {
  const container = {
    hidden: { opacity: 0 },
    show: { 
      opacity: 1, 
      transition: { staggerChildren: 0.03 } 
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
  };

  const text = "Hi, I'm Farhan Ahmad, passionate about frontend development and exploring data analytics. Always learning, always building.";

  return (
    <div className="bg-[#1a1a2e] rounded-3xl p-12 shadow-lg w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
      
      {/* Left Side - Text + Progress */}
      <motion.div className="flex-1"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold mb-6 text-white"
        >
          ABOUT ME
        </motion.h2>

        <motion.p
          className="text-gray-300 text-lg leading-relaxed mb-10"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {text.split("").map((char, i) => (
            <motion.span key={i} variants={letter}>{char}</motion.span>
          ))}
        </motion.p>

        <div className="space-y-6">
          <ProgressBar label="Frontend" percentage={85} color="bg-blue-500" height="h-6" />
          <ProgressBar label="Data Analytics" percentage={60} color="bg-purple-500" height="h-6" />
        </div>
      </motion.div>

      {/* Right Side - Robot Icon with "Hath-Pair" Animation */}
      <motion.div 
        className="flex-1 flex justify-center items-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0], // thoda rotate kar ke "hath-pair" wave effect
            y: [0, -10, 10, 0] // thoda up-down motion
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut"
          }}
        >
          <FaRobot className="text-cyan-400" size={250} />
        </motion.div>
      </motion.div>
    </div>
  );
}
