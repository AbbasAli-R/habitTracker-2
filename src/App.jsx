import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Plus, Trophy, ArrowLeft } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import HabitCard from './components/HabitCard';

export default function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [view, setView] = useState('home');
  const [habits, setHabits] = useLocalStorage('habits', []);
  const [achievements, setAchievements] = useLocalStorage('achievements', []);
  
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitGoal, setNewHabitGoal] = useState(21);

  const [celebration, setCelebration] = useState(null);
  const [editingHabit, setEditingHabit] = useState(null);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const addHabit = (e) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    setHabits([...habits, { id: Date.now(), name: newHabitName, count: 0, goal: Number(newHabitGoal) }]);
    setNewHabitName('');
    setView('home');
  };

  const handleIncrement = (id) => {
    setHabits(habits.map(h => {
      if (h.id === id) {
        const newCount = h.count + 1;
        if (newCount === h.goal) {
          setCelebration(h);
        }
        return { ...h, count: newCount };
      }
      return h;
    }));
  };

  const handleReset = (id) => {
    if(confirm("Break the streak and start over?")) {
      setHabits(habits.map(h => h.id === id ? { ...h, count: 0 } : h));
    }
  };

  const handleDelete = (id) => {
    if(confirm("Are you sure you want to delete this tally entirely?")) {
      setHabits(habits.filter(h => h.id !== id));
    }
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setHabits(habits.map(h => h.id === editingHabit.id ? editingHabit : h));
    setEditingHabit(null);
  };

  const handleGoalAction = (action) => {
    if (action === 'extend') {
      setHabits(habits.map(h => h.id === celebration.id ? { ...h, goal: h.goal + 21 } : h));
    } else if (action === 'restart') {
      setAchievements([...achievements, { ...celebration, date: new Date().toLocaleDateString() }]);
      setHabits(habits.map(h => h.id === celebration.id ? { ...h, count: 0 } : h));
    }
    setCelebration(null);
  };

  return (
    <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white font-sans transition-colors duration-500 flex flex-col items-center">
      
      <nav className="w-full max-w-4xl p-6 flex justify-between items-center border-b-2 border-transparent hover:border-black dark:hover:border-white transition-colors duration-300">
        <div className="flex items-center gap-4">
          {view !== 'home' && (
            <button onClick={() => setView('home')} className="opacity-40 hover:opacity-100 transition-opacity" title="Go Back">
              <ArrowLeft size={20} />
            </button>
          )}
          <h1 onClick={() => setView('home')} className="text-xl font-bold tracking-tighter uppercase cursor-pointer select-none hover:opacity-70 transition-opacity">
            Milestone.
          </h1>
        </div>
        <div className="flex gap-6">
          {view === 'home' && (
            <button onClick={() => setView('settings')} className="opacity-40 hover:opacity-100 transition-opacity" title="Add Goal & Settings">
              <Plus size={20}/>
            </button>
          )}
          <button onClick={toggleTheme} className="opacity-40 hover:opacity-100 transition-opacity" title="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      <main className="w-full max-w-4xl p-6 flex-grow flex flex-col mt-10">
        <AnimatePresence mode="wait">
          
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {habits.length === 0 ? (
                <div className="col-span-full text-center opacity-30 mt-20">No active tallies. Add one.</div>
              ) : (
                habits.map(habit => (
                  <HabitCard 
                    key={habit.id} 
                    habit={habit} 
                    onIncrement={handleIncrement} 
                    onReset={handleReset} 
                    onEdit={setEditingHabit} 
                    onDelete={handleDelete} 
                  />
                ))
              )}
            </motion.div>
          )}

          {view === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col gap-16 max-w-xl mx-auto w-full">
              
              <section>
                <h2 className="text-sm font-bold uppercase tracking-widest mb-6 border-b-2 border-black dark:border-white pb-2">New Goal</h2>
                <form onSubmit={addHabit} className="flex flex-col gap-6">
                  <input type="text" placeholder="e.g., No Sugar, Learn React" value={newHabitName} onChange={(e) => setNewHabitName(e.target.value)} className="bg-transparent border-2 border-black dark:border-white p-4 outline-none focus:bg-black focus:text-white dark:focus:bg-white dark:focus:text-black transition-colors" required />
                  <div className="flex gap-4 items-center">
                    <span className="text-sm uppercase tracking-widest">Target:</span>
                    <input type="number" min="1" value={newHabitGoal} onChange={(e) => setNewHabitGoal(e.target.value)} className="bg-transparent border-2 border-black dark:border-white p-2 w-24 outline-none text-center" required />
                    <span className="text-sm uppercase tracking-widest">Days</span>
                  </div>
                  <button type="submit" className="border-2 border-black dark:border-white p-4 uppercase font-bold tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">Start Tracking</button>
                </form>
              </section>

              <section>
                <h2 className="text-sm font-bold uppercase tracking-widest mb-6 border-b-2 border-black dark:border-white pb-2 flex items-center gap-2"><Trophy size={16}/> Achievements</h2>
                {achievements.length === 0 ? <p className="opacity-40 text-sm">No completed goals yet.</p> : (
                  <ul className="space-y-4">
                    {achievements.map((ach, i) => (
                      <li key={i} className="flex justify-between items-center opacity-70 hover:opacity-100 transition-opacity">
                        <span className="font-bold">{ach.name}</span>
                        <span className="text-sm border border-current px-2 py-1">{ach.goal} Days • {ach.date}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* EDIT MODAL */}
      <AnimatePresence>
        {editingHabit && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-white/90 dark:bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="border-4 border-black dark:border-white p-10 w-full max-w-md bg-white dark:bg-black">
              <h2 className="text-2xl font-bold uppercase tracking-tighter mb-8">Edit Habit</h2>
              <form onSubmit={handleEditSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 opacity-50">Habit Name</label>
                  <input type="text" value={editingHabit.name} onChange={(e) => setEditingHabit({...editingHabit, name: e.target.value})} className="w-full bg-transparent border-2 border-black dark:border-white p-3 outline-none focus:bg-black focus:text-white dark:focus:bg-white dark:focus:text-black transition-colors" required />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2 opacity-50">Target Days</label>
                  <input type="number" min={editingHabit.count} value={editingHabit.goal} onChange={(e) => setEditingHabit({...editingHabit, goal: Number(e.target.value)})} className="w-full bg-transparent border-2 border-black dark:border-white p-3 outline-none transition-colors" required />
                </div>
                <div className="flex gap-4 mt-4">
                  <button type="button" onClick={() => setEditingHabit(null)} className="flex-1 border-2 border-transparent p-4 uppercase font-bold tracking-widest opacity-50 hover:opacity-100 transition-opacity">Cancel</button>
                  <button type="submit" className="flex-1 border-2 border-black dark:border-white p-4 uppercase font-bold tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">Save</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CELEBRATION MODAL */}
      <AnimatePresence>
        {celebration && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-white/90 dark:bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="border-4 border-black dark:border-white p-12 max-w-lg text-center bg-white dark:bg-black">
              <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4">Goal Reached.</h2>
              <p className="mb-10 opacity-70">You successfully tracked "{celebration.name}" for {celebration.goal} days.</p>
              <div className="flex flex-col gap-4">
                <button onClick={() => handleGoalAction('extend')} className="border-2 border-black dark:border-white p-4 font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">Extend Goal (+21 Days)</button>
                <button onClick={() => handleGoalAction('restart')} className="border-2 border-black dark:border-white p-4 font-bold uppercase tracking-widest hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">Archive & Restart</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
