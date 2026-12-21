import { NavLink, Link } from 'react-router-dom';
import { Film, Home, Compass, PlusSquare, Users, Briefcase, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/create', label: 'Create Post', icon: PlusSquare },
  { to: '/connections', label: 'Connections', icon: Users },
  { to: '/hiring', label: 'Hiring', icon: Briefcase },
  { to: '/profile', label: 'Profile', icon: User },
];

export function Navbar() {
  const { currentUser, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f0f0f]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-black">
            <Film className="h-5 w-5" />
          </div>
          <div className="leading-none">
            <span className="block font-heading text-lg font-bold text-white">TalentUp</span>
            <span className="text-[10px] font-medium tracking-wide text-gray-400">SHORT-FILM NETWORK</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition',
                  isActive ? 'bg-white/10 text-brand' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                )
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {currentUser && (
            <span className="text-sm text-gray-400">
              Hi, <span className="font-medium text-gray-200">{currentUser.name.split(' ')[0]}</span>
            </span>
          )}
          <button onClick={logout} className="btn-secondary !px-3 !py-2">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>

        <button className="btn-ghost lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#121212] px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium',
                    isActive ? 'bg-white/10 text-brand' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
            <button
              onClick={() => { logout(); setOpen(false); }}
              className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-300 hover:bg-white/5"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
