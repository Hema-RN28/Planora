import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import PomodoroTimer from '../components/PomodoroTimer.jsx';
import {
  Award,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  Flame,
  GripVertical,
  ListChecks,
  MessageSquare,
  Plus,
  Sparkles,
  Trophy
} from 'lucide-react';

const baseTasks = [
  { id: 't1', title: 'Algebra active recall', subject: 'Math', xp: 40, done: false },
  { id: 't2', title: 'Physics derivation practice', subject: 'Physics', xp: 55, done: false },
  { id: 't3', title: 'History flashcard review', subject: 'History', xp: 25, done: true }
];

const subjects = [
  { subject: 'Math', percent: 78, difficulty: 'Hard', color: 'from-indigo-500 to-fuchsia-500' },
  { subject: 'Chemistry', percent: 62, difficulty: 'Medium', color: 'from-cyan-400 to-sky-500' },
  { subject: 'History', percent: 89, difficulty: 'Easy', color: 'from-emerald-400 to-teal-500' },
  { subject: 'Biology', percent: 53, difficulty: 'Hard', color: 'from-rose-400 to-orange-400' }
];

const productivity = [64, 82, 56, 88, 92, 48, 72];
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function DashboardPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(baseTasks);
  const [planner, setPlanner] = useState({
    subject: 'Physics',
    syllabus: 'Electrostatics, circuits, optics',
    difficulty: 'Hard',
    examDate: '2026-06-02',
    hours: 3
  });
  const [generated, setGenerated] = useState(null);
  const [celebrate, setCelebrate] = useState(false);
  const [draggingId, setDraggingId] = useState(null);

  const userName = user?.name || 'Hema';
  const streakValue = user?.streak ?? 15;
  const xpValue = user?.xp ?? 1280;

  const schedule = useMemo(() => {
    if (!generated) return ['Concept review', 'Practice questions', 'Rapid recap'];
    const portions = generated.syllabus.split(',').map((item) => item.trim()).filter(Boolean);
    return portions.map((portion, index) => `${portion}: ${index === portions.length - 1 ? 'revision + mock test' : 'learn + active recall'}`);
  }, [generated]);

  function completeTask(id) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: true } : task)));
    setCelebrate(true);
    window.setTimeout(() => setCelebrate(false), 1400);
  }

  function handleDrop(targetId) {
    if (!draggingId || draggingId === targetId) return;
    setTasks((current) => {
      const from = current.findIndex((task) => task.id === draggingId);
      const to = current.findIndex((task) => task.id === targetId);
      const next = [...current];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
    setDraggingId(null);
  }

  function generatePlan(event) {
    event.preventDefault();
    const daysLeft = Math.max(1, Math.ceil((new Date(planner.examDate) - new Date()) / 86400000));
    setGenerated({
      ...planner,
      daysLeft,
      revisionFrequency: daysLeft <= 10 ? 'Daily spaced revision' : 'Every 3 days',
      priority: planner.difficulty === 'Hard' ? 'High priority weak-subject lane' : 'Balanced revision lane'
    });
  }

  return (
    <div className="space-y-10">
      <AnimatePresence>
        {celebrate && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }} className="fixed inset-x-0 top-24 z-50 mx-auto w-fit rounded-full border border-amber-200/30 bg-slate-950/95 px-6 py-4 text-amber-100 shadow-glow backdrop-blur-xl">
            <span className="inline-flex items-center gap-2"><Trophy className="h-5 w-5" /> Task complete. +XP added.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Welcome back, {userName}</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">Your study companion dashboard</h1>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">A living workspace for schedules, weak subjects, streaks, rewards, mentor guidance, and exam tracking.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Streak', value: `${streakValue} days`, icon: Flame },
              { label: 'Total XP', value: xpValue, icon: Award },
              { label: 'Level', value: '12', icon: Trophy }
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <item.icon className="h-5 w-5 text-cyan-300" />
                <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
                <p className="text-sm text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Smart planner</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Generate your next study schedule</h2>
              </div>
              <Sparkles className="h-6 w-6 text-fuchsia-300" />
            </div>
            <form onSubmit={generatePlan} className="mt-8 grid gap-4 md:grid-cols-5">
              <input value={planner.subject} onChange={(e) => setPlanner({ ...planner, subject: e.target.value })} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-white md:col-span-1" placeholder="Subject" />
              <input value={planner.syllabus} onChange={(e) => setPlanner({ ...planner, syllabus: e.target.value })} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-white md:col-span-2" placeholder="Syllabus portions" />
              <select value={planner.difficulty} onChange={(e) => setPlanner({ ...planner, difficulty: e.target.value })} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-white">
                <option>Hard</option>
                <option>Medium</option>
                <option>Easy</option>
              </select>
              <input type="date" value={planner.examDate} onChange={(e) => setPlanner({ ...planner, examDate: e.target.value })} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-white" />
              <input type="number" min="1" max="10" value={planner.hours} onChange={(e) => setPlanner({ ...planner, hours: e.target.value })} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-white" placeholder="Hours" />
              <button className="inline-flex items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-glow md:col-span-4">
                <Plus className="h-4 w-4" /> Generate adaptive plan
              </button>
            </form>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {schedule.map((item, index) => (
                <motion.div key={item} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <p className="text-sm text-cyan-200">Session {index + 1}</p>
                  <p className="mt-3 font-semibold text-white">{item}</p>
                </motion.div>
              ))}
            </div>
            {generated && (
              <div className="mt-5 rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 text-sm text-cyan-50">
                {generated.priority}. {generated.revisionFrequency}. {generated.daysLeft} days left, so missed tasks will roll into the next lightest day.
              </div>
            )}
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-panel backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <ListChecks className="h-5 w-5 text-fuchsia-300" />
                <h2 className="text-xl font-semibold text-white">Drag-and-drop tasks</h2>
              </div>
              <div className="mt-6 space-y-3">
                {tasks.map((task) => (
                  <div key={task.id} draggable onDragStart={() => setDraggingId(task.id)} onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop(task.id)} className={`flex items-center gap-3 rounded-3xl border border-white/10 bg-slate-900/80 p-4 ${task.done ? 'opacity-60' : ''}`}>
                    <GripVertical className="h-5 w-5 text-slate-500" />
                    <div className="flex-1">
                      <p className="font-medium text-white">{task.title}</p>
                      <p className="text-sm text-slate-400">{task.subject} · +{task.xp} XP</p>
                    </div>
                    <button type="button" onClick={() => completeTask(task.id)} className="rounded-full bg-emerald-400/15 p-2 text-emerald-200 transition hover:bg-emerald-400/25" aria-label="Complete task">
                      <CheckCircle2 className="h-5 w-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <PomodoroTimer />
          </section>
        </div>

        <aside className="space-y-8">
          <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Subject progress</p>
                <h2 className="mt-4 text-3xl font-semibold text-white">Weak subjects first</h2>
              </div>
              <BarChart3 className="h-6 w-6 text-indigo-300" />
            </div>
            <div className="mt-8 space-y-5">
              {subjects.map((item) => (
                <div key={item.subject}>
                  <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
                    <span>{item.subject} · {item.difficulty}</span>
                    <span>{item.percent}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div className={`h-full rounded-full bg-gradient-to-r ${item.color}`} style={{ width: `${item.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-cyan-300" />
              <h2 className="font-semibold text-white">Exam calendar</h2>
            </div>
            <div className="mt-6 grid grid-cols-7 gap-2 text-center text-sm">
              {Array.from({ length: 28 }, (_, index) => (
                <div key={index} className={`rounded-2xl py-3 ${[5, 11, 18].includes(index) ? 'bg-fuchsia-500/25 text-fuchsia-100' : 'bg-slate-900/80 text-slate-400'}`}>{index + 1}</div>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-cyan-300" />
              <h2 className="font-semibold text-white">AI recommendations</h2>
            </div>
            <div className="mt-6 space-y-4 text-slate-300">
              <p className="rounded-3xl bg-slate-900/80 p-4">Prioritize Physics first; it has the nearest exam and the lowest confidence score.</p>
              <p className="rounded-3xl bg-slate-900/80 p-4">Add one nightly 12-minute recall block to protect long-term memory.</p>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-amber-200" />
              <h2 className="font-semibold text-white">Daily challenge</h2>
            </div>
            <p className="mt-4 leading-7 text-slate-300">Complete two focus sessions before 9 PM to earn the Focus Lantern badge.</p>
          </section>
        </aside>
      </div>

      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Weekly productivity</p>
        <div className="mt-8 flex h-56 items-end gap-3">
          {productivity.map((value, index) => (
            <div key={days[index]} className="flex flex-1 flex-col items-center gap-3">
              <motion.div initial={{ height: 0 }} whileInView={{ height: `${value}%` }} viewport={{ once: true }} className="w-full rounded-t-3xl bg-gradient-to-t from-indigo-500 to-cyan-300" />
              <span className="text-sm text-slate-400">{days[index]}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
