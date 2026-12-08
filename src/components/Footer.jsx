import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, MapPin, Phone, Mail, Clock, ShieldCheck, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';

export default function Footer() {
  const [quickLinksOpen, setQuickLinksOpen] = useState(false);
  return (
    <footer
      className="relative overflow-hidden bg-emerald-950 text-slate-300"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-emerald-950/92" />
      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-emerald-950">
                <Sun className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-lg font-extrabold text-white leading-none">
                  Moulya Solar
                </span>
                <span className="block text-xs text-amber-300 mt-0.5">
                  Solar Energies
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              MNRE-certified &amp; PM Surya Ghar approved rooftop solar installer serving
              residential, commercial, and industrial clients across Telangana &amp; Andhra Pradesh.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <button
              type="button"
              onClick={() => setQuickLinksOpen(!quickLinksOpen)}
              className="flex w-full items-center justify-between text-sm font-bold uppercase tracking-wider text-white mb-3 md:hidden cursor-pointer"
            >
              <span>Quick Links</span>
              <ChevronDown
                className={`h-4 w-4 text-amber-400 transition-transform ${
                  quickLinksOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <h3 className="hidden md:block text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul
              className={`space-y-2.5 text-sm ${
                quickLinksOpen ? 'block' : 'hidden md:block'
              }`}
            >
              <li><Link to="/solutions" className="hover:text-amber-400 transition-colors">Solar Solutions</Link></li>
              <li><Link to="/subsidy" className="hover:text-amber-400 transition-colors">PM Surya Ghar Subsidy</Link></li>
              <li><Link to="/calculator" className="hover:text-amber-400 transition-colors">Solar ROI Calculator</Link></li>
              <li><Link to="/projects" className="hover:text-amber-400 transition-colors">Our Projects</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Book Free Survey</Link></li>
            </ul>
          </div>

          {/* Service Regions */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Service Coverage
            </h3>
            <div className="space-y-3 text-[15px] leading-relaxed text-slate-300">
              <div>
                <p className="font-semibold text-white">Telangana</p>
                <p>Hyderabad, Warangal, Karimnagar</p>
              </div>
              <div>
                <p className="font-semibold text-white">Andhra Pradesh</p>
                <p>Vijayawada, Visakhapatnam, Tirupati</p>
              </div>
              <Link
                to="/contact"
                className="inline-block text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-2 pt-1"
              >
                View Full Service Area →
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-[15px] leading-relaxed text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-emerald-900 pt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs text-slate-300">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <span className="hidden sm:inline text-emerald-700">•</span>
          <Link to="/contact" className="hover:text-amber-300 transition-colors">
            Privacy Policy
          </Link>
          <span className="hidden sm:inline text-emerald-700">•</span>
          <Link to="/contact" className="hover:text-amber-300 transition-colors">
            Terms &amp; Conditions
          </Link>
          <span className="hidden sm:inline text-emerald-700">•</span>
          <p>
            Developed by{' '}
            <a
              href="https://octaleads.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-400 hover:text-amber-300 underline"
            >
              Octaleads Private Limited
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
