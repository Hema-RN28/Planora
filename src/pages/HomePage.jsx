import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Flame,
  MessageCircle,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Active streak', value: '14 days', icon: Flame },
  { label: 'Goals finished', value: '128', icon: CheckCircle2 },
  { label: 'Hours studied', value: '42h', icon: BookOpen },
  { label: 'Focus score', value: '92%', icon: TrendingUp }
];

const features = [
  { icon: Target, label: 'Adaptive study plans', description: 'Planora prioritizes weak chapters, exam dates, and available study hours.' },
  { icon: MessageCircle, label: 'AI mentor everywhere', description: 'Ask for explanations, summaries, motivation, and calmer exam strategy.' },
  { icon: Trophy, label: 'Healthy gamification', description: 'XP, badges, challenges, and streaks make consistency feel rewarding.' },
  { icon: CalendarDays, label: 'Exam command center', description: 'Track deadlines, reminders, revision cycles, and last-week boosts.' }
];

const testimonials = [
  { name: 'Aisha R.', role: 'Class 12 Science', quote: 'Planora made my board prep feel less scary. I knew what to do every evening.' },
  { name: 'Dev M.', role: 'Engineering aspirant', quote: 'The streaks and mentor nudges kept me going on days when I wanted to skip.' },
  { name: 'Mia S.', role: 'University student', quote: 'It feels premium, focused, and personal. More like a study companion than a planner.' }
];

function HomePage() {
  return (
    <div className="space-y-20">
      <section className="relative min-h-[680px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-glow backdrop-blur-xl sm:p-12">
        <div className="animated-grid absolute inset-0 opacity-70" />
        <motion.div animate={{ y: [0, -18, 0], rotate: [0, 2, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute right-10 top-12 hidden rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl lg:block">
          <p className="text-sm text-slate-300">Physics exam</p>
          <p className="mt-1 text-2xl font-semibold text-white">5 days</p>
        </motion.div>
        <motion.div animate={{ y: [0, 14, 0], rotate: [0, -2, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute bottom-16 right-24 hidden rounded-3xl border border-white/10 bg-cyan-400/10 p-5 backdrop-blur-xl lg:block">
          <p className="text-sm text-cyan-100">Level up ready</p>
          <div className="mt-3 h-3 w-48 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400" />
          </div>
        </motion.div>
        <div className="absolute -left-24 top-20 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute right-8 top-36 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />

        <div className="relative grid min-h-[600px] gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <motion.div initial={{ opacity: 0, x: -36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }}>
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              AI-powered smart study companion
            </p>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Planora turns exam pressure into a calm daily winning rhythm.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Build adaptive study plans, protect your streak, talk to an AI mentor, and make consistent study feel satisfying instead of heavy.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/signup" className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-4 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/dashboard" className="inline-flex items-center gap-3 rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-white">
                Create Study Plan
              </Link>
              <Link to="/mentor" className="inline-flex items-center gap-3 rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-fuchsia-300 hover:text-white">
                Talk to AI Mentor
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }} className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-950/95 p-6 shadow-panel">
            <div className="absolute inset-x-8 top-8 h-24 rounded-[2rem] bg-white/5" />
            <div className="relative space-y-5">
              <div className="flex items-center justify-between rounded-3xl bg-slate-950/80 p-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Today</p>
                  <h2 className="mt-2 text-3xl font-semibold text-white">Algebra sprint</h2>
                </div>
                <div className="grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br from-orange-400 to-rose-500">
                  <Flame className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 transition hover:-translate-y-1">
                    <stat.icon className="h-5 w-5 text-indigo-300" />
                    <p className="mt-4 text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Revision confidence</span>
                  <span>Almost ready</span>
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
                  <motion.div initial={{ width: 0 }} animate={{ width: '86%' }} transition={{ delay: 0.4, duration: 1 }} className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-fuchsia-500" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="rounded-[1.75rem] border border-white/10 bg-slate-950/75 p-6 shadow-panel backdrop-blur-xl">
            <stat.icon className="h-6 w-6 text-cyan-300" />
            <p className="mt-5 text-3xl font-semibold text-white">{stat.value}</p>
            <p className="mt-2 text-slate-400">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      <section className="space-y-8">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Built for student momentum</p>
          <h2 className="mt-4 text-4xl font-semibold text-white">Planning, coaching, analytics, and rewards in one alive-feeling workspace.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <motion.div key={feature.label} whileHover={{ y: -6 }} className="rounded-[2rem] border border-white/10 bg-slate-950/75 p-7 shadow-panel backdrop-blur-xl">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/25 to-cyan-400/20">
                <feature.icon className="h-6 w-6 text-cyan-200" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-white">{feature.label}</h3>
              <p className="mt-3 leading-7 text-slate-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel backdrop-blur-xl">
          <Users className="h-7 w-7 text-fuchsia-300" />
          <h2 className="mt-5 text-4xl font-semibold text-white">Students come back because it feels personal.</h2>
          <p className="mt-4 leading-7 text-slate-300">Planora uses gentle motivation, clear next steps, and progress rituals to make studying feel doable on busy days.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-panel transition hover:-translate-y-1 hover:border-indigo-400/30">
              <Award className="h-5 w-5 text-amber-200" />
              <p className="mt-5 leading-7 text-slate-300">"{item.quote}"</p>
              <p className="mt-6 font-semibold text-white">{item.name}</p>
              <p className="text-sm text-slate-500">{item.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
