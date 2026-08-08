import { motion } from 'framer-motion';

export default function TallyMark({ count }) {
  return (
    <svg width="32" height="40" viewBox="0 0 40 50" className="stroke-current stroke-[3px] fill-none overflow-visible">
      {count >= 1 && <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} d="M 8 10 L 8 45" />}
      {count >= 2 && <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} d="M 16 8 L 16 47" />}
      {count >= 3 && <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} d="M 24 12 L 24 43" />}
      {count >= 4 && <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} d="M 32 9 L 32 46" />}
      {count >= 5 && (
        <motion.path 
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.3, ease: "easeOut" }}
          d="M 2 48 L 38 5" className="stroke-current stroke-[4px]" 
        />
      )}
    </svg>
  );
}