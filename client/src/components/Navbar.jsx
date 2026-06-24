// client/src/components/Navbar.jsx
// Top navigation bar: brand, primary links, auth-aware actions,
// and the notification bell.

import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiPlusCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 text-sm font-semibold transition-colors hover:text-accent ${
    isActive ? 'text-accent' : 'text-webwhite/80'
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="comic-heading text-2xl text-primary">Arachnid</span>
          <span className="comic-heading text-2xl text-accent">Verse</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/blogs" className={navLinkClass}>
            Blogs
          </NavLink>
          {user && (
            <NavLink to="/profile" className={navLinkClass}>
              Profile
            </NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={navLinkClass}>
              Admin
            </NavLink>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <NotificationBell />
              <Link
                to="/create"
                className="flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-glass transition-transform hover:scale-105"
              >
                <FiPlusCircle /> New Post
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-webwhite/80 hover:border-primary hover:text-primary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white shadow-glass transition-transform hover:scale-105"
              >
                Join the Web
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button className="text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-background md:hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-4">
              <NavLink to="/" className={navLinkClass} onClick={() => setOpen(false)} end>
                Home
              </NavLink>
              <NavLink to="/blogs" className={navLinkClass} onClick={() => setOpen(false)}>
                Blogs
              </NavLink>
              {user && (
                <>
                  <NavLink to="/profile" className={navLinkClass} onClick={() => setOpen(false)}>
                    Profile
                  </NavLink>
                  <NavLink to="/create" className={navLinkClass} onClick={() => setOpen(false)}>
                    New Post
                  </NavLink>
                </>
              )}
              {user?.role === 'admin' && (
                <NavLink to="/admin" className={navLinkClass} onClick={() => setOpen(false)}>
                  Admin
                </NavLink>
              )}
              {user ? (
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="mt-2 rounded-full border border-white/20 px-4 py-2 text-left text-sm font-semibold"
                >
                  Logout
                </button>
              ) : (
                <div className="mt-2 flex gap-2">
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full border border-white/20 px-4 py-2 text-center text-sm font-semibold"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full bg-primary px-4 py-2 text-center text-sm font-bold text-white"
                  >
                    Join
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
