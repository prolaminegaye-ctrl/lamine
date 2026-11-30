import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogIn, LogOut, Mail, Menu, User, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { isActivePath, mainNav } from '@/data/spaces';
import Logo from '@/components/layout/Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user, signOut } = useAuth();

  return (
    <nav className="fixed top-0 inset-x-0 z-[1000] bg-white/95 backdrop-blur-xl border-b border-[var(--go-line)] shadow-[0_1px_12px_rgba(18,40,28,0.05)]">
      <div className="container-cf h-[68px] flex items-center justify-between gap-3">
        <Logo />

        <div className="hidden lg:flex items-center gap-1">
          {mainNav.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              aria-current={isActivePath(pathname, link.path) ? 'page' : undefined}
              className={`px-3.5 py-2 text-[14px] font-medium rounded-lg transition-colors ${
                isActivePath(pathname, link.path)
                  ? 'text-[var(--go-green-800)] bg-[var(--go-green-100)]'
                  : 'text-[#4b5b52] hover:text-[var(--go-green-700)] hover:bg-[var(--go-green-50)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <button
              onClick={() => void signOut()}
              title={user.email ?? 'Compte'}
              className="hidden lg:flex items-center gap-2 text-[13px] font-medium px-4 py-2.5 rounded-lg bg-[var(--go-green-100)] text-[var(--go-green-800)]"
            >
              <User size={16} /> Mon compte <LogOut size={15} />
            </button>
          ) : (
            <Link to="/login" className="hidden sm:flex btn-primary !text-[13px] !py-2.5 !px-5 !min-h-0" style={{ background: 'var(--go-green-700)' }}>
              <LogIn size={16} /> Se connecter
            </Link>
          )}
          <button
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-lg hover:bg-[var(--go-green-50)] touch-manipulation"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`lg:hidden overflow-hidden transition-all duration-300 bg-white ${open ? 'max-h-[460px] border-b border-[var(--go-line)]' : 'max-h-0'}`}>
        <div className="container-cf py-4 flex flex-col gap-1">
          {mainNav.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`text-[15px] font-medium px-4 py-3 rounded-lg ${
                isActivePath(pathname, link.path) ? 'text-[var(--go-green-800)] bg-[var(--go-green-100)]' : 'text-[var(--go-ink)] hover:bg-[var(--go-green-50)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="flex items-center gap-2 text-[15px] font-medium px-4 py-3 rounded-lg text-[var(--go-ink)] hover:bg-[var(--go-green-50)]">
            <Mail size={17} /> Contact
          </Link>
          {user ? (
            <button onClick={() => { void signOut(); setOpen(false); }} className="flex items-center gap-2 text-[15px] font-medium px-4 py-3 rounded-lg text-[var(--go-ink)] hover:bg-[var(--go-green-50)]">
              <LogOut size={17} /> Se déconnecter
            </button>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="flex items-center gap-2 text-[15px] font-semibold px-4 py-3 rounded-lg text-white" style={{ background: 'var(--go-green-700)' }}>
              <LogIn size={17} /> Se connecter
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
