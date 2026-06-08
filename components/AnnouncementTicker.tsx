import { motion } from "framer-motion";
import { FaBullhorn } from "react-icons/fa";

const announcements = [
  "Term 3 2025 begins on Monday, September 1st — Welcome back, learners!",
  "Grade 9 learners: Junior Secondary School Assessment registration deadline is August 15th",
  "Open Day & School Exhibition: August 16th, 2025 — All parents and guardians are invited",
  "CBC Parents Forum: July 12th, 2025 at 10:00 AM — School Hall",
  "Annual Sports Day: July 25th, 2025 — Come cheer our athletes!",
  "School fees for Term 3 are due by September 5th, 2025",
  "New ICT Laboratory now operational — Digital literacy classes start Week 1",
  "KCSE 2024 results: 92% of our candidates achieved C+ and above — Congratulations!",
];

export default function AnnouncementTicker() {
  const fullText = announcements.join("   •   ");

  return (
    <div className="fixed top-0 left-0 right-0 bg-[#6B1B2E] text-white text-sm py-2 overflow-hidden z-50">
      <div className="flex items-center">
        <div className="flex-shrink-0 bg-[#C8960C] text-[#6B1B2E] font-bold px-3 py-0.5 flex items-center gap-2 mr-4">
          <FaBullhorn size={12} />
          <span className="text-xs font-heading tracking-wide">ANNOUNCEMENTS</span>
        </div>
        <div className="overflow-hidden flex-1">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap inline-block"
          >
            <span className="mr-8">{fullText}</span>
            <span>{fullText}</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
