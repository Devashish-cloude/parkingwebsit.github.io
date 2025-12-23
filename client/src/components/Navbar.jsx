import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/discover', label: 'Discover' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/booking-history', label: 'History' },
  { to: '/admin', label: 'Admin' },
  { to: '/management', label: 'Management' }
];

function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-nav shadow-lg shadow-black/5 dark:shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/40">
            <span className="text-xl font-bold">P</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              EasyPark
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Smart Parking
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-6 rounded-full glass-card px-3 py-1 text-sm md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative px-3 py-1 transition ${
                  isActive || location.pathname === item.to
                    ? 'text-slate-900 dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              {({ isActive }) =>
                isActive || location.pathname === item.to ? (
                  <span className="relative z-10">{item.label}</span>
                ) : (
                  <span>{item.label}</span>
                )
              }
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="relative inline-flex h-8 w-14 items-center rounded-full bg-slate-200 dark:bg-slate-800 p-1 text-xs shadow-inner shadow-black/10 dark:shadow-black/40 transition-colors duration-300"
            aria-label="Toggle dark mode"
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-md shadow-primary-500/40 ${
                isDark ? 'translate-x-0' : 'translate-x-6'
              }`}
            >
              <span className="text-xs">{isDark ? '☾' : '☀'}</span>
            </motion.div>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}

export default Navbar;


