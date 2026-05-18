
import { BookOpen, CalendarDays, Cpu, Sparkles, Globe2, ShieldCheck } from 'lucide-react';

const items = [
  { icon: BookOpen, title: 'Adaptive scheduling', description: 'Study plans that change with your exam dates and energy.' },
  { icon: CalendarDays, title: 'Exam tracking', description: 'Visualize deadlines and revision windows in one place.' },
  { icon: Cpu, title: 'AI insights', description: 'Smart prompts, summaries and stress-free study strategies.' },
  { icon: Sparkles, title: 'Gamified rewards', description: 'Unlock streaks, levels, badges and achievement boosts.' },
  { icon: ShieldCheck, title: 'Secure access', description: 'Modern auth flows with verification-ready UI.' },
  { icon: Globe2, title: 'Future-ready', description: 'Designed for mobile-first learners and desktop power users.' }
];

function FeaturesPage() {
  return (
    <div className="space-y-12">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Features</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Everything a modern student needs.</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">From exam-ready schedules to mood-boosting streaks, Planora is built to feel like a personalized study coach rather than a generic planner.</p>
      </section>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-glow transition hover:-translate-y-1 hover:border-indigo-500/30">
            <item.icon className="h-7 w-7 text-indigo-400" />
            <h2 className="mt-5 text-2xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturesPage;
