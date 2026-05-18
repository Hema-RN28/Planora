function SettingsPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Profile settings</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Customize your Planora experience.</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">Adjust preferences, manage notifications, and control how your study companion supports your daily routine.</p>
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-glow">
          <h2 className="text-2xl font-semibold text-white">Study preferences</h2>
          <p className="mt-4 text-slate-400">Choose your study intensity, session duration, and the level of AI guidance you want each day.</p>
          <div className="mt-8 space-y-5">
            {['Daily reminders', 'Focus audio', 'AI summaries'].map((option) => (
              <div key={option} className="flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-4 text-slate-300">
                <span>{option}</span>
                <button className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200">Enabled</button>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-glow">
          <h2 className="text-2xl font-semibold text-white">Account security</h2>
          <p className="mt-4 text-slate-400">Protect your progress with password safety and verification settings crafted for modern learners.</p>
          <div className="mt-8 space-y-5">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-4">
              <p className="text-white">Email verification</p>
              <p className="text-sm text-slate-400">Secure your profile with a one-time passcode flow.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-4">
              <p className="text-white">Password reset</p>
              <p className="text-sm text-slate-400">Update your sign-in details anytime.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
