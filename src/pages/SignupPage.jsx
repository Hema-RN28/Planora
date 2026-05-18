import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { Eye, EyeOff, Code2, Globe2, MailCheck } from 'lucide-react';

function SignupPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (error) {
      setErrorMessage(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-panel backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative overflow-hidden bg-slate-900/75 p-10">
          <div className="absolute -left-16 top-16 h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <span className="relative inline-flex rounded-full bg-fuchsia-500/15 px-4 py-2 text-sm uppercase tracking-[0.2em] text-fuchsia-200">Start your journey</span>
          <h1 className="relative mt-6 text-5xl font-semibold text-white">Create a study companion that learns with you.</h1>
          <p className="relative mt-5 leading-7 text-slate-300">Unlock adaptive plans, AI mentor support, streak rewards, analytics, and reminders shaped around your exams.</p>
          <div className="relative mt-8 rounded-3xl border border-white/10 bg-slate-950/70 p-5">
            <div className="flex items-center gap-3">
              <MailCheck className="h-5 w-5 text-cyan-300" />
              <p className="font-semibold text-white">Email verification</p>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {otp.map((value, index) => (
                <input key={index} value={value} onChange={(e) => setOtp((current) => current.map((item, i) => (i === index ? e.target.value.slice(-1) : item)))} className="h-14 rounded-2xl border border-slate-800 bg-slate-900/90 text-center text-xl font-semibold text-white focus:border-cyan-300" maxLength="1" />
              ))}
            </div>
          </div>
        </div>
        <div className="p-8 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm text-slate-300">
              Full name
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Hema" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-white focus:border-fuchsia-500" />
            </label>
            <label className="block text-sm text-slate-300">
              Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="hello@planora.app" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-white focus:border-fuchsia-500" />
            </label>
            <label className="relative block text-sm text-slate-300">
              Password
              <input type={passwordVisible ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create password" className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 pr-12 text-white focus:border-fuchsia-500" />
              <button type="button" onClick={() => setPasswordVisible((prev) => !prev)} className="absolute right-4 top-14 text-slate-400 hover:text-white" aria-label="Toggle password visibility">
                {passwordVisible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </label>
            {errorMessage && <p className="text-sm text-rose-400">{errorMessage}</p>}
            <button type="submit" disabled={isSubmitting} className="w-full rounded-3xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>
          <div className="mt-6 grid gap-3">
            <button className="inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 hover:border-fuchsia-400">
              <Globe2 className="h-4 w-4" /> Sign up with Google
            </button>
            <button className="inline-flex w-full items-center justify-center gap-3 rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 hover:border-fuchsia-400">
              <Code2 className="h-4 w-4" /> Sign up with GitHub
            </button>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-semibold text-white hover:text-fuchsia-300">Login</Link></p>
        </div>
      </motion.div>
    </div>
  );
}

export default SignupPage;
