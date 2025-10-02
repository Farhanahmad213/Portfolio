// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function ProgressBar({ label, percentage, color, height="h-4" }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-white font-medium">{label}</span>
        <span className="text-gray-300 font-semibold">{percentage}%</span>
      </div>
      <div className={`w-full bg-gray-800 rounded-full ${height}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`${color} h-full rounded-full shadow-md`}
        />
      </div>
    </div>
  );
}
