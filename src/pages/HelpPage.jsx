function HelpPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Help & FAQ</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Need a quick answer? Let’s help you study faster.</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">Browse answers for onboarding, AI mentor usage, streaks, and study plan customization.</p>
      </section>
      <div className="space-y-6">
        {[
          { question: 'How do I create a new study plan?', answer: 'Go to the dashboard, add your subjects and exam dates, then let Planora generate a smart schedule for you.' },
          { question: 'How does the streak system work?', answer: 'Complete at least one task per day to keep your streak alive and earn XP rewards.' },
          { question: 'Can I ask the AI mentor for exam tips?', answer: 'Absolutely — use the chat bubble to get summaries, motivation, and study strategies.' }
        ].map((item) => (
          <div key={item.question} className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-panel">
            <h2 className="text-2xl font-semibold text-white">{item.question}</h2>
            <p className="mt-4 text-slate-300">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HelpPage;
