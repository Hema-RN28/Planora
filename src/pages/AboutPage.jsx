function AboutPage() {
  return (
    <div className="space-y-12">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">About</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Planora was built for learners who want more than notes.</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">We designed a study companion that feels alive, supportive, and fun — one that helps students stay motivated through streaks, achievements, and meaningful daily progress.</p>
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-glow">
          <h2 className="text-3xl font-semibold text-white">Built with empathy</h2>
          <p className="mt-4 text-slate-300">Planora understands students need encouragement, clarity, and a rhythm they can trust. Every interface element is crafted to reduce overwhelm and make studying feel rewarding.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-glow">
          <h2 className="text-3xl font-semibold text-white">Designed like a premium startup product</h2>
          <p className="mt-4 text-slate-300">Modern gradients, glassmorphism surfaces, and smooth animations work together to give Planora a polished, professional presence.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
