import { useEffect, useState } from 'react';
import { Play, Pause, RefreshCcw } from 'lucide-react';

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remainder = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
}

function PomodoroTimer() {
  const WORK_SECONDS = 25 * 60;
  const [remaining, setRemaining] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const interval = setInterval(() => setRemaining((time) => Math.max(time - 1, 0)), 1000);
    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (remaining === 0) {
      setRunning(false);
    }
  }, [remaining]);

  const resetTimer = () => {
    setRemaining(WORK_SECONDS);
    setRunning(false);
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-6 shadow-panel">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Pomodoro</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Focus timer</h2>
        </div>
        <div className="rounded-full bg-indigo-500/15 px-4 py-2 text-sm text-indigo-200">25 min</div>
      </div>
      <div className="mt-8 flex items-center justify-between rounded-3xl bg-slate-950/90 p-8 text-center">
        <div>
          <p className="text-6xl font-semibold text-white">{formatTime(remaining)}</p>
          <p className="mt-2 text-sm text-slate-400">Stay in a deep focus flow</p>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <button type="button" onClick={() => setRunning((prev) => !prev)} className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-glow">
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={resetTimer} className="rounded-3xl border border-slate-700/80 bg-slate-900/90 px-5 py-3 text-sm text-slate-200 transition hover:border-indigo-400">
          <RefreshCcw className="inline-block h-4 w-4" /> Reset
        </button>
      </div>
    </div>
  );
}

export default PomodoroTimer;
