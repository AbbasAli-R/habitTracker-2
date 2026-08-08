import { motion } from 'framer-motion';
import { RotateCcw, Pencil, Trash2 } from 'lucide-react';
import TallyMark from './TallyMark';

export default function HabitCard({ habit, onIncrement, onReset, onEdit, onDelete }) {
  const fullGroups = Math.floor(habit.count / 5);
  const remainder = habit.count % 5;
  const groups = Array.from({ length: fullGroups }, (_, i) => 5);
  if (remainder > 0) groups.push(remainder);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group border-2 border-black dark:border-white p-8 cursor-pointer select-none transition-colors hover:bg-gray-50 dark:hover:bg-zinc-900"
      onClick={() => onIncrement(habit.id)}
    >
      <span className="absolute top-4 right-4 text-xs font-bold tracking-widest opacity-50">
        {habit.count.toString().padStart(2, '0')} / {habit.goal.toString().padStart(2, '0')}
      </span>

      <h2 className="text-2xl font-bold uppercase tracking-tighter mb-8">{habit.name}</h2>
      
      <div className="flex flex-wrap gap-4 min-h-[50px] mb-4">
        {groups.map((val, idx) => (
          <TallyMark key={idx} count={val} />
        ))}
        {habit.count === 0 && <span className="text-sm opacity-30 italic mt-2">Tap to begin Habit...</span>}
      </div>

      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
        <button 
          onClick={(e) => { e.stopPropagation(); onEdit(habit); }}
          className="p-2 hover:scale-110 transition-transform" title="Edit Habit"
        >
          <Pencil size={18} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(habit.id); }}
          className="p-2 hover:scale-110 transition-transform" title="Delete Habit"
        >
          <Trash2 size={18} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onReset(habit.id); }}
          className="p-2 hover:-rotate-180 transition-transform duration-300" title="Reset Streak"
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </motion.div>
  );
}
