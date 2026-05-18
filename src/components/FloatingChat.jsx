import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { MessageCircle, Paperclip, Send, Sparkles, X } from 'lucide-react';

const suggestions = ['Explain photosynthesis simply', 'Build my revision strategy', 'Motivate me for 10 minutes'];

function FloatingChat() {
  const { token } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi, I am Planora Mentor. Send a doubt, ask for a summary, or tell me what feels hard today." }
  ]);
  const [value, setValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSend(event) {
    event.preventDefault();
    if (!value.trim()) return;

    const prompt = value.trim();
    setMessages((prev) => [...prev, { role: 'user', text: prompt }]);
    setValue('');
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to get a response from the mentor.');
      setMessages((prev) => [...prev, { role: 'bot', text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'bot', text: 'I am having trouble connecting, but here is a quick reset: choose one small task, set a 12-minute timer, and start before your brain negotiates.' }]);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.96 }} className="w-[min(380px,calc(100vw-32px))] rounded-[2rem] border border-white/10 bg-slate-950/95 p-4 shadow-panel backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-3xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-glow">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">AI Mentor</p>
                  <p className="text-xs text-slate-400">Friendly, focused, future-ready.</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full bg-slate-900/80 p-2 text-slate-300 hover:bg-slate-800" aria-label="Close mentor">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-80 space-y-3 overflow-y-auto pr-1 pb-1">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[86%] rounded-3xl px-4 py-3 ${message.role === 'bot' ? 'bg-slate-900/90 text-slate-100' : 'bg-indigo-500/20 text-slate-100'}`}>
                    <p className="text-sm leading-6">{message.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="w-fit rounded-3xl bg-slate-900/90 px-4 py-3 text-sm text-slate-300">
                  Mentor is typing...
                </div>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((label) => (
                <button key={label} type="button" onClick={() => setValue(label)} className="rounded-full border border-slate-700/80 px-3 py-1 text-xs text-slate-300 hover:border-indigo-400 hover:text-white">
                  {label}
                </button>
              ))}
            </div>
            <form onSubmit={handleSend} className="mt-4 flex gap-2">
              <button type="button" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-cyan-300" aria-label="Upload notes">
                <Paperclip className="h-4 w-4" />
              </button>
              <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Ask your mentor..." className="min-w-0 flex-1 rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 focus:border-indigo-500" />
              <button type="submit" disabled={isLoading} className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-glow disabled:cursor-not-allowed disabled:opacity-60" aria-label="Send message">
                <Send className="h-4 w-4" />
              </button>
            </form>
            {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((prev) => !prev)} className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-4 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">
        <MessageCircle className="h-5 w-5" />
        <span>{open ? 'Close Mentor' : 'Talk to AI Mentor'}</span>
      </button>
    </div>
  );
}

export default FloatingChat;
