import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sun, Phone, Menu, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/subsidy', label: 'PM Surya Ghar' },
  { to: '/calculator', label: 'Calculator' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Utility Bar */}
      <div className="bg-emerald-950 text-emerald-100 text-[10px] py-1 px-4 sm:px-6 lg:px-8 hidden sm:block">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <span className="font-medium">
            ✓ MNRE Certified • PM Surya Ghar Approved Vendor
          </span>
          <div className="flex items-center gap-3">
            <span>Telangana & Andhra Pradesh</span>
            <span className="text-emerald-700">|</span>
            <div className="flex items-center gap-2 text-emerald-200">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-amber-300">
                <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-amber-300">
                <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" /></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-amber-300">
                <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-amber-400 shadow-sm transition-transform group-hover:scale-105">
            <Sun className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-emerald-950 leading-none">
              Moulya Solar
            </span>
            <span className="block text-[11px] font-medium text-emerald-700 tracking-wide mt-0.5">
              MNRE & PM Surya Ghar Approved
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-900 font-semibold'
                    : 'text-slate-600 hover:text-emerald-900 hover:bg-slate-100/70'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-900 transition-colors px-2 py-1.5"
          >
            <Phone className="h-3.5 w-3.5 text-emerald-700" />
            {COMPANY_INFO.phone}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 transition-all"
          >
            Free Site Survey
            <ArrowRight className="h-4 w-4 text-amber-400" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-800 transition-all"
          >
            Free Survey
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-full z-50 border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-xl">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-900 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-800"
            >
              <Phone className="h-4 w-4 text-emerald-700" />
              Call {COMPANY_INFO.phone}
            </a>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-900 py-2.5 text-sm font-semibold text-white"
            >
              Book Free Site Survey
              <ArrowRight className="h-4 w-4 text-amber-400" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
