import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  LayoutDashboard,
  ClipboardList,
  FolderKanban,
  MessageSquareQuote,
  HelpCircle,
  Settings,
  LogOut,
  Sun,
  Search,
  Bell,
  Users,
  IndianRupee,
  Globe,
  TrendingUp,
  Plus,
  Edit3,
  Trash2,
  Database,
  Save,
  X,
  Lock,
  Menu,
  ArrowRight,
  Eye,
  Clock,
  BarChart3,
  Zap,
  Upload,
  FileText,
} from 'lucide-react';
import { auth, isFirebaseConfigured } from '../firebase';
import {
  getCollectionData,
  saveCollectionItem,
  deleteCollectionItem,
  getCompanyInfo,
  saveCompanyInfo,
  getPagesContent,
  savePageContent,
  DEFAULT_PAGES_CONTENT,
  seedDefaultData,
  uploadProjectImage,
} from '../services/firestoreService';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries', icon: ClipboardList, badge: 12 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'pages', label: 'Pages Content', icon: FileText },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  { id: 'company', label: 'Settings', icon: Settings },
];

const ENQUIRY_STATUSES = ['New', 'Contacted', 'Confirmed', 'Not Interested'];

const STATUS_BADGE_CLASSES = {
  New: 'bg-sky-100 text-sky-800 border-sky-200',
  Contacted: 'bg-amber-100 text-amber-800 border-amber-200',
  Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Not Interested': 'bg-red-100 text-red-800 border-red-200',
};

const SAMPLE_ENQUIRIES = [
  { id: 1, name: 'Suresh Kumar', phone: '9876543210', service: 'Residential', date: '08 Dec 2026', status: 'New' },
  { id: 2, name: 'Priya Sharma', phone: '9345678901', service: 'Commercial', date: '08 Dec 2026', status: 'Contacted' },
  { id: 3, name: 'Ramesh Babu', phone: '9123456789', service: 'Industrial', date: '07 Dec 2026', status: 'Confirmed' },
  { id: 4, name: 'Lakshmi Devi', phone: '9988776655', service: 'Residential', date: '07 Dec 2026', status: 'New' },
  { id: 5, name: 'Naveen Kumar', phone: '8899776655', service: 'Commercial', date: '06 Dec 2026', status: 'Not Interested' },
];

const PROJECT_THUMBS = [
  'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=400&q=80',
];

export default function Admin() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chartRange, setChartRange] = useState('30D');
  const [searchQuery, setSearchQuery] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('All');
  const [enquiryServiceFilter, setEnquiryServiceFilter] = useState('All');

  const [projects, setProjects] = useState([]);
  const [enquiries, setEnquiries] = useState(() => {
    try {
      const saved = localStorage.getItem('moulya_admin_enquiries');
      return saved ? JSON.parse(saved) : SAMPLE_ENQUIRIES;
    } catch {
      return SAMPLE_ENQUIRIES;
    }
  });
  const [items, setItems] = useState([]);
  const [company, setCompany] = useState({});
  const [pagesContent, setPagesContent] = useState(DEFAULT_PAGES_CONTENT);
  const [selectedPageKey, setSelectedPageKey] = useState('home');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [uploadingImg, setUploadingImg] = useState(false);

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  const loadData = async (tab) => {
    setLoading(true);
    try {
      let projData = await getCollectionData('projects');
      if (projData.length === 0) {
        await seedDefaultData();
        projData = await getCollectionData('projects');
      }
      setProjects(projData);
      if (tab === 'pages') {
        const pages = await getPagesContent();
        setPagesContent(pages);
      } else if (tab === 'company') {
        const data = await getCompanyInfo();
        const waNum =
          data.whatsappNumber ||
          (data.whatsappHref?.match(/wa\.me\/(\d+)/)?.[1] ?? '919700045000');
        setCompany({
          ...data,
          phones: Array.isArray(data.phones) && data.phones.length ? data.phones : [data.phone || ''],
          emails: Array.isArray(data.emails) && data.emails.length ? data.emails : [data.email || ''],
          addresses: Array.isArray(data.addresses) && data.addresses.length ? data.addresses : [data.address || ''],
          whatsappNumber: waNum,
        });
      } else if (tab !== 'dashboard' && tab !== 'enquiries') {
        const data = await getCollectionData(tab);
        setItems(data);
      }
    } catch (err) {
      setStatusMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadData(activeTab);
    }
  }, [user, activeTab]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!isFirebaseConfigured || !auth) {
      if (email === 'admin@moulyasolar.com' && password === 'admin123') {
        setUser({ email: 'admin@moulyasolar.com', isDemo: true });
        return;
      }
      setAuthError('Invalid demo credentials. Use admin@moulyasolar.com / admin123.');
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleSeed = async () => {
    setLoading(true);
    setStatusMsg('');
    try {
      await seedDefaultData();
      setStatusMsg('Default website data seeded successfully.');
      await loadData(activeTab);
    } catch (err) {
      setStatusMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (docId) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await deleteCollectionItem(activeTab, docId);
      setItems((prev) => prev.filter((i) => i.docId !== docId));
      setStatusMsg('Item deleted.');
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    try {
      const targetCollection = activeTab === 'dashboard' ? 'projects' : activeTab;
      await saveCollectionItem(targetCollection, editingItem);
      setEditingItem(null);
      setStatusMsg('Saved successfully.');
      await loadData(activeTab);
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  const handleEnquiryStatusChange = (id, newStatus) => {
    setEnquiries((prev) => {
      const updated = prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e));
      try {
        localStorage.setItem('moulya_admin_enquiries', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
    setStatusMsg(`Enquiry #${id} status updated to "${newStatus}".`);
  };

  const handleSaveCompany = async (e) => {
    e.preventDefault();
    try {
      const cleanWa = String(company.whatsappNumber || '').replace(/\D/g, '');
      const phones = (company.phones || []).filter((p) => p.trim());
      const emails = (company.emails || []).filter((em) => em.trim());
      const addresses = (company.addresses || []).filter((a) => a.trim());
      const payload = {
        ...company,
        phones,
        emails,
        addresses,
        phone: phones[0] || company.phone || '',
        email: emails[0] || company.email || '',
        address: addresses[0] || company.address || '',
        whatsappNumber: cleanWa,
        whatsappHref: cleanWa
          ? `https://wa.me/${cleanWa}?text=Hello%20Moulya%20Solar%2C%20I%20would%20like%20a%20free%20solar%20site%20survey.`
          : company.whatsappHref || '',
      };
      await saveCompanyInfo(payload);
      setCompany(payload);
      setStatusMsg('Settings updated.');
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  const openNewProject = () => {
    setEditingItem({
      id: Date.now(),
      title: '',
      location: '',
      state: 'Telangana',
      category: 'Residential',
      capacity: '',
      systemType: 'On-Grid',
      savings: '',
      subsidy: '',
      imageUrl: '',
      description: '',
    });
  };

  const openNewItem = () => {
    if (activeTab === 'projects' || activeTab === 'dashboard') {
      openNewProject();
    } else if (activeTab === 'testimonials') {
      setEditingItem({ name: '', location: '', system: '', quote: '' });
    } else if (activeTab === 'faqs') {
      setEditingItem({ q: '', a: '' });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm text-slate-500">
        Loading Admin Panel...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center px-4 py-12">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-2xl space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-amber-400">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">Moulya Solar Admin</h1>
              <p className="text-xs text-slate-500">Sign in to manage website data</p>
            </div>
          </div>

          {!isFirebaseConfigured && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 space-y-1.5">
              <p className="font-bold">Demo Mode (Local Storage)</p>
              <p>
                Email: <code className="font-mono bg-white px-1 rounded">admin@moulyasolar.com</code>
                <br />
                Password: <code className="font-mono bg-white px-1 rounded">admin123</code>
              </p>
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@moulyasolar.com');
                  setPassword('admin123');
                }}
                className="text-emerald-800 font-bold underline cursor-pointer"
              >
                Fill Demo Credentials
              </button>
            </div>
          )}

          {authError && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              {authError}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
              placeholder="admin@moulyasolar.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-emerald-900 py-3 text-sm font-bold text-white hover:bg-emerald-800 transition-colors cursor-pointer"
          >
            Sign In
          </button>

          <div className="text-center">
            <Link to="/" className="text-xs font-medium text-slate-500 hover:text-emerald-800">
              ← Back to Website
            </Link>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-slate-100 flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Dark Emerald Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 h-screen overflow-y-auto shrink-0 bg-emerald-950 text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-emerald-900 shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-emerald-950">
            <Sun className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-base font-extrabold leading-none">Moulya Solar</span>
            <span className="block text-[10px] text-emerald-300 mt-1">
              MNRE &amp; PM Surya Ghar Approved
            </span>
          </div>
        </div>

        {/* Nav + Promo Card directly below Logout */}
        <nav className="px-3 py-4 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setEditingItem(null);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-amber-400 text-emerald-950 font-bold shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-900/70'
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => (auth ? signOut(auth) : setUser(null))}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-emerald-200 hover:bg-emerald-900/70 transition-colors cursor-pointer mt-2"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>

          {/* Promo Card directly below Logout */}
          <div className="pt-4">
            <div className="overflow-hidden rounded-2xl bg-emerald-900/80 border border-emerald-800 p-3.5 space-y-2">
              <p className="text-xs font-extrabold text-white leading-tight">
                Go Green...
                <span className="block text-amber-400">Go Solar...</span>
              </p>
              <img
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=400&q=75"
                alt="Solar Panels"
                className="h-20 w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </nav>
      </aside>

      {/* Main Content Area (independently scrollable) */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            {activeTab !== 'enquiries' && (
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search enquiries, projects..."
                  className="w-full rounded-full bg-slate-100 pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 pl-1.5 pr-3 py-1">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-900 text-xs font-bold text-white">
                A
              </span>
              <span className="text-xs font-semibold text-slate-800 hidden sm:inline">
                Admin
              </span>
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 p-4 sm:p-6 space-y-6">
          {statusMsg && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900 flex items-center justify-between">
              <span>{statusMsg}</span>
              <button type="button" onClick={() => setStatusMsg('')} className="cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {activeTab === 'dashboard' ? (
            <>
              {/* 3 KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Total Enquiries', val: '248', growth: '+12%', icon: Users, bg: 'bg-emerald-100 text-emerald-800' },
                  { label: 'Completed Projects', val: String(projects.length || 36), growth: '+8%', icon: Sun, bg: 'bg-amber-100 text-amber-800' },
                  { label: 'Website Visitors', val: '142', growth: '+20%', icon: Globe, bg: 'bg-indigo-100 text-indigo-800' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.bg}`}>
                        <stat.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-none">
                          {stat.val}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-600">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {stat.growth}
                    </span>
                  </div>
                ))}
              </div>

              {/* Middle Row: Enquiry Overview Chart + Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-emerald-700" />
                      <h2 className="text-base font-extrabold text-slate-900">
                        Enquiry Overview
                      </h2>
                    </div>
                    <div className="inline-flex rounded-full bg-slate-100 p-1 text-xs font-semibold">
                      {['7D', '30D', '90D'].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setChartRange(r)}
                          className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                            chartRange === r
                              ? 'bg-emerald-900 text-white'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* Clean SVG Area Chart */}
                  <div className="w-full overflow-hidden">
                    <svg viewBox="0 0 600 180" className="w-full h-44">
                      <defs>
                        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#065f46" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#065f46" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      <line x1="30" y1="30" x2="585" y2="30" stroke="#e2e8f0" strokeDasharray="3 3" />
                      <line x1="30" y1="85" x2="585" y2="85" stroke="#e2e8f0" strokeDasharray="3 3" />
                      <line x1="30" y1="140" x2="585" y2="140" stroke="#e2e8f0" strokeDasharray="3 3" />
                      <path
                        d="M35,125 C90,105 140,80 190,95 C240,110 290,55 340,70 C390,85 440,30 490,45 C530,60 560,35 585,25 L585,140 L35,140 Z"
                        fill="url(#areaGrad)"
                      />
                      <path
                        d="M35,125 C90,105 140,80 190,95 C240,110 290,55 340,70 C390,85 440,30 490,45 C530,60 560,35 585,25"
                        fill="none"
                        stroke="#065f46"
                        strokeWidth="2.5"
                      />
                      {[
                        [35, 125],
                        [115, 92],
                        [190, 95],
                        [265, 78],
                        [340, 70],
                        [415, 45],
                        [490, 45],
                        [585, 25],
                      ].map(([cx, cy], i) => (
                        <circle key={i} cx={cx} cy={cy} r="4" fill="#065f46" stroke="#fff" strokeWidth="1.5" />
                      ))}
                      <text x="30" y="165" fontSize="10" fill="#64748b">Nov 1</text>
                      <text x="165" y="165" fontSize="10" fill="#64748b">Nov 7</text>
                      <text x="300" y="165" fontSize="10" fill="#64748b">Nov 14</text>
                      <text x="435" y="165" fontSize="10" fill="#64748b">Nov 21</text>
                      <text x="550" y="165" fontSize="10" fill="#64748b">Nov 30</text>
                    </svg>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="h-5 w-5 text-amber-500" />
                    <h2 className="text-base font-extrabold text-slate-900">Quick Actions</h2>
                  </div>
                  <div className="grid grid-cols-2 gap-3 flex-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('projects');
                        openNewProject();
                      }}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left hover:border-emerald-600 hover:bg-emerald-50/40 transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900 text-amber-400">
                        <Plus className="h-4 w-4" />
                      </span>
                      <span className="mt-2 text-xs font-bold text-slate-800">Add New Project</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('testimonials')}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left hover:border-emerald-600 hover:bg-emerald-50/40 transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900 text-amber-400">
                        <Edit3 className="h-4 w-4" />
                      </span>
                      <span className="mt-2 text-xs font-bold text-slate-800">Testimonials</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('faqs')}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left hover:border-emerald-600 hover:bg-emerald-50/40 transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900 text-amber-400">
                        <HelpCircle className="h-4 w-4" />
                      </span>
                      <span className="mt-2 text-xs font-bold text-slate-800">Manage FAQs</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('enquiries')}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left hover:border-emerald-600 hover:bg-emerald-50/40 transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900 text-amber-400">
                        <ClipboardList className="h-4 w-4" />
                      </span>
                      <span className="mt-2 text-xs font-bold text-slate-800">View Enquiries</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Recent Enquiries + Projects Gallery + Website Stats */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Recent Enquiries */}
                <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-extrabold text-slate-900">Recent Enquiries</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('enquiries')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
                    >
                      View All <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="py-2 pr-2">#</th>
                          <th className="py-2 pr-2">Name</th>
                          <th className="py-2 pr-2">Service</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {enquiries
                          .filter((enq) => {
                            if (!searchQuery.trim()) return true;
                            const q = searchQuery.toLowerCase();
                            return (
                              enq.name.toLowerCase().includes(q) ||
                              enq.phone.toLowerCase().includes(q) ||
                              enq.service.toLowerCase().includes(q) ||
                              enq.status.toLowerCase().includes(q)
                            );
                          })
                          .map((enq) => (
                          <tr key={enq.id}>
                            <td className="py-2.5 pr-2 text-slate-400">{enq.id}</td>
                            <td className="py-2.5 pr-2 font-semibold text-slate-800">{enq.name}</td>
                            <td className="py-2.5 pr-2 text-slate-600">{enq.service}</td>
                            <td className="py-2.5">
                              <select
                                value={enq.status}
                                onChange={(e) => handleEnquiryStatusChange(enq.id, e.target.value)}
                                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold cursor-pointer focus:outline-none ${
                                  STATUS_BADGE_CLASSES[enq.status] || 'bg-slate-100 text-slate-800 border-slate-200'
                                }`}
                              >
                                {ENQUIRY_STATUSES.map((st) => (
                                  <option key={st} value={st} className="bg-white text-slate-900">
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Projects Gallery */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-extrabold text-slate-900">Projects Gallery</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('projects')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
                    >
                      View All <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {projects
                      .filter((proj) => {
                        if (!searchQuery.trim()) return true;
                        const q = searchQuery.toLowerCase();
                        return (
                          (proj.title || '').toLowerCase().includes(q) ||
                          (proj.location || '').toLowerCase().includes(q) ||
                          (proj.category || '').toLowerCase().includes(q) ||
                          (proj.capacity || '').toLowerCase().includes(q)
                        );
                      })
                      .slice(0, 3)
                      .map((proj, idx) => (
                      <div key={proj.docId || proj.id} className="space-y-1.5">
                        <img
                          src={proj.imageUrl || PROJECT_THUMBS[idx % PROJECT_THUMBS.length]}
                          alt={proj.title}
                          className="h-20 w-full rounded-xl object-cover"
                        />
                        <p className="text-[11px] font-bold text-slate-900 truncate">
                          {proj.capacity} {proj.category}
                        </p>
                        <p className="text-[10px] text-slate-500 truncate">{proj.location}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Website Stats */}
                <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                  <h2 className="text-base font-extrabold text-slate-900">Website Stats</h2>
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <Eye className="h-4 w-4 text-emerald-700" />
                        Total Page Views
                      </span>
                      <span className="font-extrabold text-slate-900">24.8K</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <Clock className="h-4 w-4 text-emerald-700" />
                        Avg. Time on Site
                      </span>
                      <span className="font-extrabold text-slate-900">2m 37s</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-600">
                        <BarChart3 className="h-4 w-4 text-emerald-700" />
                        Bounce Rate
                      </span>
                      <span className="font-extrabold text-slate-900">42%</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === 'enquiries' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold text-slate-900">Customer Enquiries</h2>
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={enquiryServiceFilter}
                    onChange={(e) => setEnquiryServiceFilter(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-700 focus:outline-none"
                  >
                    <option value="All">All Services</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </div>
              </div>

              {/* Status Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {['All', ...ENQUIRY_STATUSES].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnquiryStatusFilter(st)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      enquiryStatusFilter === st
                        ? 'bg-emerald-900 text-amber-400'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2.5 pr-3">#</th>
                      <th className="py-2.5 pr-3">Name</th>
                      <th className="py-2.5 pr-3">Phone</th>
                      <th className="py-2.5 pr-3">Service</th>
                      <th className="py-2.5 pr-3">Date</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enquiries
                      .filter((enq) => {
                        const matchStatus =
                          enquiryStatusFilter === 'All' || enq.status === enquiryStatusFilter;
                        const matchService =
                          enquiryServiceFilter === 'All' || enq.service === enquiryServiceFilter;
                        return matchStatus && matchService;
                      })
                      .map((enq) => (
                      <tr key={enq.id}>
                        <td className="py-3 pr-3 text-slate-400">{enq.id}</td>
                        <td className="py-3 pr-3 font-semibold text-slate-900">{enq.name}</td>
                        <td className="py-3 pr-3 text-slate-600">{enq.phone}</td>
                        <td className="py-3 pr-3 text-slate-600">{enq.service}</td>
                        <td className="py-3 pr-3 text-slate-500">{enq.date}</td>
                        <td className="py-3">
                          <select
                            value={enq.status}
                            onChange={(e) => handleEnquiryStatusChange(enq.id, e.target.value)}
                            className={`rounded-full border px-2.5 py-1 text-xs font-bold cursor-pointer focus:outline-none ${
                              STATUS_BADGE_CLASSES[enq.status] || 'bg-slate-100 text-slate-800 border-slate-200'
                            }`}
                          >
                            {ENQUIRY_STATUSES.map((st) => (
                              <option key={st} value={st} className="bg-white text-slate-900">
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : activeTab === 'pages' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6 max-w-4xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Manage Website Pages &amp; Hero Sections
                  </h2>
                  <p className="text-xs text-slate-500">
                    Select any page to update its hero image, heading, description, and CTA.
                  </p>
                </div>
              </div>

              {/* Page Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {Object.keys(DEFAULT_PAGES_CONTENT).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedPageKey(key)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      selectedPageKey === key
                        ? 'bg-emerald-900 text-amber-400'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {DEFAULT_PAGES_CONTENT[key].label}
                  </button>
                ))}
              </div>

              {(() => {
                const current = pagesContent[selectedPageKey] || DEFAULT_PAGES_CONTENT[selectedPageKey];
                const updateField = (field, val) => {
                  setPagesContent((prev) => ({
                    ...prev,
                    [selectedPageKey]: { ...current, [field]: val },
                  }));
                };
                return (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      try {
                        await savePageContent(selectedPageKey, current);
                        setStatusMsg(`${current.label} updated successfully.`);
                      } catch (err) {
                        setStatusMsg(err.message);
                      }
                    }}
                    className="space-y-4 border-t border-slate-100 pt-5"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Hero Background Image
                      </label>
                      {current.heroImage && (
                        <img
                          src={current.heroImage}
                          alt={current.label}
                          className="h-40 w-full rounded-xl object-cover border border-slate-200 mb-2"
                        />
                      )}
                      <label className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 px-4 py-2.5 text-xs font-bold text-emerald-900 hover:bg-emerald-50 cursor-pointer">
                        <Upload className="h-4 w-4 text-emerald-700" />
                        <span>{uploadingImg ? 'Uploading...' : 'Upload Hero Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImg}
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setUploadingImg(true);
                            try {
                              const url = await uploadProjectImage(file);
                              updateField('heroImage', url);
                            } catch (err) {
                              setStatusMsg(err.message);
                            } finally {
                              setUploadingImg(false);
                            }
                          }}
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Hero Heading
                      </label>
                      <input
                        type="text"
                        value={current.heroTitle || ''}
                        onChange={(e) => updateField('heroTitle', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Hero Subtitle / Description
                      </label>
                      <textarea
                        rows={3}
                        value={current.heroSubtitle || ''}
                        onChange={(e) => updateField('heroSubtitle', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Primary CTA Button Text
                      </label>
                      <input
                        type="text"
                        value={current.ctaText || ''}
                        onChange={(e) => updateField('ctaText', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer"
                    >
                      <Save className="h-4 w-4 text-amber-400" />
                      Save Page Content
                    </button>
                  </form>
                );
              })()}
            </div>
          ) : activeTab === 'company' ? (
            <form
              onSubmit={handleSaveCompany}
              className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6 shadow-sm max-w-3xl"
            >
              <h2 className="text-lg font-extrabold text-slate-900">Company &amp; Contact Settings</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={company.name || ''}
                    onChange={(e) => setCompany({ ...company, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Business Hours
                  </label>
                  <input
                    type="text"
                    value={company.hours || ''}
                    onChange={(e) => setCompany({ ...company, hours: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhatsApp Number (with country code, e.g. 919700045000)
                  </label>
                  <input
                    type="text"
                    value={company.whatsappNumber || ''}
                    onChange={(e) => setCompany({ ...company, whatsappNumber: e.target.value })}
                    placeholder="919700045000"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                  />
                </div>
              </div>

              {/* Multiple Phone Numbers */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Phone Numbers</label>
                  <button
                    type="button"
                    onClick={() =>
                      setCompany({ ...company, phones: [...(company.phones || []), ''] })
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Phone
                  </button>
                </div>
                {(company.phones || ['']).map((ph, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={ph}
                      onChange={(e) => {
                        const updated = [...(company.phones || [])];
                        updated[idx] = e.target.value;
                        setCompany({ ...company, phones: updated });
                      }}
                      placeholder="+91 97000 45000"
                      className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                    {(company.phones || []).length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setCompany({
                            ...company,
                            phones: company.phones.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100 cursor-pointer"
                        aria-label="Remove phone"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Multiple Emails */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Email Addresses</label>
                  <button
                    type="button"
                    onClick={() =>
                      setCompany({ ...company, emails: [...(company.emails || []), ''] })
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Email
                  </button>
                </div>
                {(company.emails || ['']).map((em, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="email"
                      value={em}
                      onChange={(e) => {
                        const updated = [...(company.emails || [])];
                        updated[idx] = e.target.value;
                        setCompany({ ...company, emails: updated });
                      }}
                      placeholder="info@moulyasolar.com"
                      className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                    {(company.emails || []).length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setCompany({
                            ...company,
                            emails: company.emails.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100 cursor-pointer"
                        aria-label="Remove email"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Multiple Addresses */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Office Addresses</label>
                  <button
                    type="button"
                    onClick={() =>
                      setCompany({ ...company, addresses: [...(company.addresses || []), ''] })
                    }
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Address
                  </button>
                </div>
                {(company.addresses || ['']).map((addr, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <textarea
                      rows={2}
                      value={addr}
                      onChange={(e) => {
                        const updated = [...(company.addresses || [])];
                        updated[idx] = e.target.value;
                        setCompany({ ...company, addresses: updated });
                      }}
                      placeholder="Office address..."
                      className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                    {(company.addresses || []).length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setCompany({
                            ...company,
                            addresses: company.addresses.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100 cursor-pointer"
                        aria-label="Remove address"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-400" />
                Save Settings
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-slate-900 capitalize">
                  Manage {activeTab}
                </h2>
                <button
                  type="button"
                  onClick={openNewItem}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs sm:text-sm font-bold text-emerald-950 hover:bg-amber-300 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Add {activeTab.slice(0, -1)}
                </button>
              </div>

              {loading ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                  Loading...
                </div>
              ) : (
                <div className="space-y-3">
                  {items
                    .filter((item) => {
                      if (!searchQuery.trim()) return true;
                      const text = `${item.title || ''} ${item.name || ''} ${item.q || ''} ${item.location || ''}`.toLowerCase();
                      return text.includes(searchQuery.toLowerCase());
                    })
                    .map((item) => (
                      <div
                        key={item.docId}
                        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                      >
                        <div className="space-y-1">
                          <h3 className="text-sm sm:text-base font-bold text-slate-900">
                            {item.title || item.name || item.q}
                          </h3>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            {item.location
                              ? `${item.capacity} • ${item.category} • ${item.location}`
                              : item.quote || item.a}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingItem(
                                activeTab === 'projects'
                                  ? { imageUrl: '', ...item }
                                  : item
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.docId)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Edit/Add Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveItem}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">
                {editingItem.docId ? 'Edit Item' : 'Add New Item'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {Object.keys(editingItem)
              .filter((k) => k !== 'docId' && k !== 'id')
              .map((key) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-slate-700 capitalize mb-1">
                    {key === 'imageUrl' ? 'Project Image' : key}
                  </label>
                  {key === 'imageUrl' ? (
                    <div className="space-y-2">
                      {editingItem.imageUrl && (
                        <img
                          src={editingItem.imageUrl}
                          alt="Preview"
                          className="h-32 w-full rounded-xl object-cover border border-slate-200"
                        />
                      )}
                      <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 px-4 py-3 text-xs font-bold text-emerald-900 hover:bg-emerald-50 cursor-pointer">
                        <Upload className="h-4 w-4 text-emerald-700" />
                        <span>
                          {uploadingImg ? 'Uploading...' : 'Upload Image'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingImg}
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setUploadingImg(true);
                            try {
                              const url = await uploadProjectImage(file);
                              setEditingItem((prev) => ({ ...prev, imageUrl: url }));
                            } catch (err) {
                              setStatusMsg(err.message);
                            } finally {
                              setUploadingImg(false);
                            }
                          }}
                        />
                      </label>
                    </div>
                  ) : key === 'description' || key === 'quote' || key === 'a' ? (
                    <textarea
                      rows={3}
                      value={editingItem[key] || ''}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, [key]: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={editingItem[key] || ''}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, [key]: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  )}
                </div>
              ))}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer"
              >
                <Save className="h-4 w-4 text-amber-400" />
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
