import { useState } from 'react';
import Reveal from '../components/Reveal';
import { usePageContent } from '../hooks/usePageContent';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ChevronDown } from 'lucide-react';
import { COMPANY_INFO, FAQS } from '../data/solarData';

export default function Contact() {
  const pageContent = usePageContent('contact');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    state: 'Telangana',
    bill: '₹3,000 – ₹5,000',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      'Hello Moulya Solar, I would like to book a Free Site Survey.',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `City: ${form.city}`,
      `State: ${form.state}`,
      `Monthly Bill: ${form.bill}`,
    ];
    if (form.message.trim()) {
      lines.push(`Message: ${form.message.trim()}`);
    }
    const waUrl = `https://wa.me/919700045000?text=${encodeURIComponent(lines.join('\n'))}`;
    setSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header - Dark Emerald to Support Photo Banner */}
      <section
        className="relative overflow-hidden bg-emerald-950 text-white py-14"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/85 to-emerald-950/35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold">Contact Us</h1>
          <p className="mt-2 text-emerald-100 text-base sm:text-lg">
            Let&apos;s build a greener future together • Free Site Survey
          </p>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Survey Request Received!
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{form.name}</strong>. Our solar engineer for{' '}
                  <strong>{form.city || form.state}</strong> will call you on{' '}
                  <strong>{form.phone}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-xl font-extrabold text-slate-900">
                  Request Free Site Survey
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Srinivas Rao"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      State
                    </label>
                    <select
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none bg-white"
                    >
                      <option>Telangana</option>
                      <option>Andhra Pradesh</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      City / District *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="e.g. Hyderabad, Vijayawada"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Average Monthly Electricity Bill
                  </label>
                  <select
                    value={form.bill}
                    onChange={(e) => setForm({ ...form, bill: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none bg-white"
                  >
                    <option>₹1,000 – ₹3,000</option>
                    <option>₹3,000 – ₹5,000</option>
                    <option>₹5,000 – ₹10,000</option>
                    <option>₹10,000+ (Commercial / Large Home)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Roof type, preferred time for call, etc."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-emerald-900 py-3.5 text-sm font-bold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
                >
                  Book Free Site Survey
                </button>
              </form>
            )}
          </div>

          {/* Contact Info & FAQ */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900">
                Hyderabad Head Office
              </h3>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-emerald-700 shrink-0" />
                  <a href={COMPANY_INFO.phoneHref} className="font-semibold text-slate-900">
                    {COMPANY_INFO.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-emerald-700 shrink-0" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-slate-900">
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.hours}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                Frequently Asked Questions
              </h3>
              {FAQS.map((faq, idx) => (
                <div key={faq.q} className="border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-900 py-1 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  );
}
