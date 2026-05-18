import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { Eye, EyeOff, Code2, Globe2, ShieldCheck } from 'lucide-react';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (error) {
      setErrorMessage(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-panel backdrop-blur-xl lg:grid-cols-[1fr_0.95fr]">
        <div className="relative min-h-[520px] overflow-hidden p-10">
          <div className="animated-grid absolute inset-0" />
          <div className="absolute -left-20 top-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-4 py-2 text-sm uppercase tracking-[0.2em] text-cyan-300">
              <ShieldCheck className="h-4 w-4" /> Secure return
            </span>
            <h1 className="mt-6 text-5xl font-semibold text-white">Welcome back to your study rhythm.</h1>
            <p className="mt-5 max-w-xl leading-7 text-slate-300">Pick up your plan, protect your streak, and let Planora guide the next focused session.</p>
          </div>
        </div>
        <div className="bg-slate-900/75 p-8 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm text-slate-300">
              Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-white focus:border-indigo-500" />
            </label>
            <label className="relative block text-sm text-slate-300">
              Password
              <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 pr-12 text-white focus:border-indigo-500" />
              <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="absolute right-4 top-14 text-slate-400 hover:text-white" aria-label="Toggle password visibility">
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </label>
            {errorMessage && <p className="text-sm text-rose-400">{errorMessage}</p>}
            <button type="submit" disabled={isSubmitting} className="w-full rounded-3xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <div className="mt-6 grid gap-3">
            <button className="inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 hover:border-indigo-400">
              <Globe2 className="h-4 w-4" /> Continue with Google
            </button>
            <button className="inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 hover:border-indigo-400">
              <Code2 className="h-4 w-4" /> Continue with GitHub
            </button>
          </div>
          <div className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-sm text-cyan-50">
            OTP verification UI is ready for email-code flows when the auth provider is connected.
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">New here? <Link to="/signup" className="font-semibold text-white hover:text-indigo-300">Create an account</Link></p>
        </div>
      </motion.div>
    </div>
  );
}

export default LoginPage;
