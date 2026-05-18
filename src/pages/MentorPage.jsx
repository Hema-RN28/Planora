import { MessageSquare, Paperclip, Send, Sparkles, Wand2 } from 'lucide-react';

const topics = ['Exam strategy', 'Revision technique', 'Motivation boost', 'Memory hacks'];

function MentorPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-panel backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">AI Mentor</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">A friendly mentor that helps you study smarter.</h1>
            <p className="mt-4 max-w-3xl leading-7 text-slate-300">Ask for summaries, doubt clearing, planning advice, or motivation whenever your focus needs a reset.</p>
          </div>
          <div className="rounded-3xl bg-slate-900/85 p-6 shadow-glow">
            <div className="flex items-center gap-3 text-slate-300">
              <Sparkles className="h-5 w-5 text-cyan-300" />
              <p className="font-semibold text-white">Mentor ready for your next question.</p>
            </div>
            <p className="mt-4 text-slate-400">The floating chat is available on every page, with upload-ready controls for future notes and question images.</p>
          </div>
        </div>
      </section>
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-panel">
          <div className="flex items-center gap-3 text-slate-300">
            <MessageSquare className="h-5 w-5 text-indigo-400" />
            <p className="font-semibold text-white">Mentor workspace</p>
          </div>
          <div className="mt-6 space-y-4">
            <div className="max-w-[80%] rounded-3xl bg-slate-950/80 p-5 text-slate-300">"How can I structure a final week of revision?"</div>
            <div className="ml-auto max-w-[82%] rounded-3xl bg-indigo-500/20 p-5 text-slate-100">Start with weak chapters, add one mock test every other day, and reserve the final night for calm recall.</div>
            <div className="max-w-[80%] rounded-3xl bg-slate-950/80 p-5 text-slate-300">"I am losing focus. Give me a quick productivity tip."</div>
          </div>
          <div className="mt-6 flex gap-3">
            <button className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/80 text-slate-300"><Paperclip className="h-4 w-4" /></button>
            <input placeholder="Ask Planora Mentor..." className="min-w-0 flex-1 rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white" />
            <button className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white"><Send className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/85 p-8 shadow-panel">
          <div className="flex items-center gap-3">
            <Wand2 className="h-5 w-5 text-fuchsia-300" />
            <h2 className="text-3xl font-semibold text-white">Try these prompts</h2>
          </div>
          <div className="mt-6 grid gap-4">
            {topics.map((topic) => (
              <button key={topic} className="rounded-3xl border border-slate-800 bg-slate-950/80 px-5 py-4 text-left text-slate-200 transition hover:border-indigo-500/30 hover:text-white">
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MentorPage;
