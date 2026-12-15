import { Flame, LogOut, Terminal } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RetroCoinAnimation } from './LottieWidgets';
import { RiveMascot } from './RiveMascot';

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-3.5 py-2 rounded-xl text-sm font-extrabold tracking-wide transition-colors ${
      isActive
        ? 'text-[#FF9600] bg-[#1E293B]/80'
        : 'text-slate-300 hover:text-white hover:bg-[#1E293B]/50'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#1E293B] bg-[#0B101E]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Interactive Rive Owl Mascot + Brand Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-xl pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9600]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#FF9600]/40 bg-[#131F24] transition-transform group-hover:scale-105">
            <RiveMascot size={36} />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-silkscreen text-xl font-bold tracking-wider text-white">
              Pyrex
            </span>
            <span className="hidden rounded-md border border-[#FF9600]/40 bg-[#FF9600]/15 px-1.5 py-0.5 font-pixel text-[9px] text-[#FF9600] sm:inline-block">
              PY
            </span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-2 md:flex">
          <NavLink to="/learn" className={navLinkClass}>
            Learn
          </NavLink>
          <NavLink to="/practice" className={navLinkClass}>
            Practice
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
        </nav>

        {/* Right: Auth CTA or Authenticated Stats */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            to="/learn"
            className="flex items-center gap-1 rounded-xl border border-slate-700 bg-[#131F24] px-2.5 py-1.5 text-xs font-bold text-slate-200 md:hidden"
          >
            <Terminal className="h-3.5 w-3.5 text-[#1CB0F6]" />
            Learn
          </Link>

          {isAuthenticated && user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <div
                title="Daily Streak"
                className="flex items-center gap-1.5 rounded-xl border-2 border-[#37464F] bg-[#131F24] px-2.5 py-1.5 text-xs font-extrabold text-[#FF9600]"
              >
                <Flame className="h-4 w-4 fill-[#FF9600] text-[#FF9600]" />
                <span>{user.streak}</span>
              </div>

              <div
                title="Total Experience Points"
                className="flex items-center gap-1 rounded-xl border-2 border-[#37464F] bg-[#131F24] px-2.5 py-1 font-silkscreen text-xs font-bold text-[#1CB0F6]"
              >
                <RetroCoinAnimation size={22} />
                <span>{user.xp} XP</span>
              </div>

              <Link
                to="/learn"
                className="hidden items-center gap-2 rounded-xl border-2 border-[#37464F] bg-[#131F24] px-2.5 py-1 text-sm font-bold text-slate-100 hover:border-[#1CB0F6] sm:flex"
              >
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-lg text-xs font-black uppercase text-[#0B101E]"
                  style={{ backgroundColor: user.avatar_color || '#FF9600' }}
                >
                  {user.username.slice(0, 1)}
                </span>
                <span className="max-w-[96px] truncate">{user.username}</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                title="Sign out"
                aria-label="Sign out"
                className="btn-3d rounded-xl border-2 border-[#37464F] border-b-4 bg-[#131F24] p-2 text-slate-300 hover:text-white active:border-b-2"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="btn-3d inline-flex items-center justify-center rounded-2xl border-b-4 border-[#CC7700] bg-[#FF9600] px-5 py-2 text-sm font-black uppercase tracking-wider text-[#0B101E] hover:brightness-105 active:border-b-0"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
