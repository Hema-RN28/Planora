import { AtSign, Globe2, MessageCircle, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-10 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-3 sm:px-8">
        <div className="space-y-4">
          <p className="text-xl font-semibold text-white">Planora</p>
          <p className="max-w-sm leading-7 text-slate-400">A study companion designed to help every student keep streaks, habits, and productivity on a friendly AI-powered journey.</p>
        </div>
        <div className="grid gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Quick links</p>
          <Link to="/features" className="text-slate-300 hover:text-white">Features</Link>
          <Link to="/about" className="text-slate-300 hover:text-white">About</Link>
          <Link to="/help" className="text-slate-300 hover:text-white">Help & FAQ</Link>
          <Link to="/contact" className="text-slate-300 hover:text-white">Contact</Link>
        </div>
        <div className="grid gap-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Connect</p>
          <div className="flex items-center gap-3 text-slate-300">
            <a href="#" aria-label="Community" className="hover:text-white"><Globe2 className="h-5 w-5" /></a>
            <a href="#" aria-label="Support" className="hover:text-white"><MessageCircle className="h-5 w-5" /></a>
            <a href="#" aria-label="Contact" className="hover:text-white"><AtSign className="h-5 w-5" /></a>
            <a href="mailto:support@planora.app" aria-label="Email" className="hover:text-white"><Mail className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-6 pt-6 text-sm text-slate-500 sm:px-8">
        <p>© 2026 Planora. Built for ambitious learners and future study champions.</p>
      </div>
    </footer>
  );
}

export default Footer;
