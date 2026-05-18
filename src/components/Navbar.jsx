import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Sparkles, UserCircle2, Flame, Menu, Moon, Sun, BarChart3 } from 'lucide-react';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'About', to: '/about' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Mentor', to: '/mentor' }
];

function Navbar({ theme = 'dark', onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 sm:px-8">
        <Link to="/" className="group inline-flex items-center gap-3 text-lg font-semibold text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-rose-500 text-white shadow-glow">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="leading-none">Planora</p>
            <span className="text-xs text-slate-400">Study companion</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition-all duration-200 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/analytics" className="inline-flex items-center gap-2 rounded-3xl border border-orange-300/20 bg-orange-500/10 px-4 py-2 text-orange-100 shadow-panel transition hover:-translate-y-0.5">
            <Flame className="h-4 w-4 text-orange-300 pulse-glow" />
            <span>{user?.streak ?? 9} day streak</span>
          </Link>
          <button type="button" onClick={onToggleTheme} className="inline-flex h-11 w-11 items-center justify-center rounded-3xl border border-slate-700/80 bg-slate-900/75 text-slate-200 shadow-panel transition hover:-translate-y-0.5" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-200" /> : <Moon className="h-4 w-4 text-indigo-200" />}
          </button>
          <div className="inline-flex items-center gap-2 rounded-3xl border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-slate-300 shadow-panel">
            <BarChart3 className="h-4 w-4 text-cyan-300" />
            <span>{user?.xp ?? 1280} XP</span>
          </div>
          {user ? (
            <>
              <div className="inline-flex items-center gap-2 rounded-3xl border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-slate-300 shadow-panel">
                <UserCircle2 className="h-4 w-4 text-indigo-400" />
                <span>{user.name}</span>
              </div>
              <button onClick={logout} className="rounded-3xl bg-gradient-to-r from-rose-500 to-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="rounded-3xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">
              Login
            </Link>
          )}
        </div>

        <button
          type="button"
          className="inline-flex items-center rounded-3xl border border-slate-700/80 bg-slate-900/75 p-3 text-slate-300 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-slate-950/90 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className="text-slate-200 hover:text-white" onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/signup" className="rounded-3xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-3 text-center text-sm font-semibold text-white">
              Create plan
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
