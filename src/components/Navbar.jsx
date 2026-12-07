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
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-amber-400 shadow-sm transition-transform group-hover:scale-105">
            <Sun className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-sm font-extrabold tracking-tight text-emerald-950 leading-none">
              Moulya Solar
            </span>
            <span className="block text-[10px] font-medium text-emerald-700 tracking-wide mt-0.5">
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
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-emerald-900 transition-colors px-2.5 py-2"
          >
            <Phone className="h-4 w-4 text-emerald-700" />
            {COMPANY_INFO.phone}
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 transition-all"
          >
            Free Site Survey
            <ArrowRight className="h-4 w-4 text-amber-400" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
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
