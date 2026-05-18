function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-panel backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Let’s build your best study routine together.</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">Reach out for partnership ideas, feedback, or if you want to see this design evolve into a full AI-backed learning platform.</p>
      </section>
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-glow">
        <form className="grid gap-6">
          <label className="block text-sm text-slate-300">
            Name
            <input type="text" placeholder="Your name" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-white outline-none focus:border-indigo-500" />
          </label>
          <label className="block text-sm text-slate-300">
            Email
            <input type="email" placeholder="hello@planora.app" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-white outline-none focus:border-indigo-500" />
          </label>
          <label className="block text-sm text-slate-300">
            Message
            <textarea rows="6" placeholder="Tell us what you need" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-white outline-none focus:border-indigo-500" />
          </label>
          <button className="w-full rounded-3xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-4 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">
            Send message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactPage;
