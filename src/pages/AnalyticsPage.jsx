import { BarChart3, Clock3, LayoutGrid, Sparkles } from 'lucide-react';

function AnalyticsPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Analytics</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Study insights that keep you intentional.</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">See weekly productivity, time spent, and study balance so you can make smarter decisions and improve habits over time.</p>
      </section>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel">
          <div className="flex items-center gap-3 text-slate-300">
            <LayoutGrid className="h-5 w-5 text-indigo-400" />
            <p className="font-semibold text-white">Weekly productivity</p>
          </div>
          <div className="mt-8 space-y-4">
            {['Mon 4h', 'Tue 5h', 'Wed 3h', 'Thu 4.5h', 'Fri 5.5h', 'Sat 2h', 'Sun 3.5h'].map((item, index) => (
              <div key={item} className="grid gap-2 text-slate-300">
                <div className="flex items-center justify-between text-sm">
                  <span>{item.split(' ')[0]}</span>
                  <span>{item.split(' ')[1]}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" style={{ width: `${50 + index * 7}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel">
            <div className="flex items-center gap-3 text-slate-300">
              <BarChart3 className="h-5 w-5 text-cyan-300" />
              <p className="font-semibold text-white">Focus distribution</p>
            </div>
            <div className="mt-6 space-y-4">
              {['Math 38%', 'Science 29%', 'English 22%', 'History 11%'].map((item) => (
                <div key={item} className="rounded-3xl bg-slate-900/80 p-4 text-slate-300">{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel">
            <div className="flex items-center gap-3 text-slate-300">
              <Clock3 className="h-5 w-5 text-fuchsia-400" />
              <p className="font-semibold text-white">Session insights</p>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-900/80 p-4 text-slate-300">Average Pomodoro length: 27 mins</div>
              <div className="rounded-3xl bg-slate-900/80 p-4 text-slate-300">Most productive window: 8 - 10 PM</div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-panel">
            <div className="flex items-center gap-3 text-slate-300">
              <Sparkles className="h-5 w-5 text-emerald-300" />
              <p className="font-semibold text-white">Highlights</p>
            </div>
            <p className="mt-4 text-slate-300">You completed 3 streak milestones this week. Keep the momentum going with a short review session every night.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
