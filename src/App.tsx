import { useMemo, useState, type ReactNode } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  ClipboardList,
  Clock3,
  Download,
  Eye,
  FileStack,
  FileText,
  GitBranch,
  Gavel,
  Headphones,
  LayoutDashboard,
  LayoutList,
  LockKeyhole,
  LogOut,
  Menu,
  Moon,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  PieChart,
  Plus,
  Search,
  Send,
  Settings,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  TrendingDown,
  TrendingUp,
  UploadCloud,
  UserCheck,
  UserPlus,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { exportToCSV } from './utils/exportCSV';

const navItems: { label: string; icon: LucideIcon; badge?: number }[] = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Cases', icon: BriefcaseBusiness },
  { label: 'Clients', icon: Users },
  { label: 'Lawyers', icon: UserRound },
  { label: 'Hearing Calendar', icon: CalendarDays },
  { label: 'Documents', icon: FileStack },
  { label: 'Case Tracking', icon: GitBranch },
  { label: 'Reports', icon: BarChart3 },
  { label: 'Notifications', icon: Bell, badge: 3 },
  { label: 'Settings', icon: Settings },
];

const cases = [
  { id: 'LT-2026-CIV-0012', title: 'Civil Dispute', client: 'Aarav Mehta', type: 'Civil', status: 'Hearing Scheduled', lawyer: 'Rhea Kapoor', court: 'District Court', color: 'blue' },
  { id: 'LT-2026-PRO-0015', title: 'Property Dispute', client: 'Nisha Sharma', type: 'Property', status: 'Under Review', lawyer: 'Vikram Sen', court: 'High Court', color: 'amber' },
  { id: 'LT-2026-FAM-0020', title: 'Family Matter', client: 'Priya Sharma', type: 'Family', status: 'In Progress', lawyer: 'Rhea Kapoor', court: 'Family Court', color: 'rose' },
  { id: 'LT-2026-CRI-0018', title: 'Criminal Defense', client: 'Kabir Malhotra', type: 'Criminal', status: 'Filed', lawyer: 'Arjun Rao', court: 'Sessions Court', color: 'violet' },
  { id: 'LT-2026-COR-0009', title: 'Corporate Advisory', client: 'Northstar Labs', type: 'Corporate', status: 'Closed', lawyer: 'Meera Iyer', court: 'Commercial Court', color: 'teal' },
  { id: 'LT-2026-CIV-0024', title: 'Contract Recovery', client: 'Ishaan Verma', type: 'Civil', status: 'Registered', lawyer: 'Arjun Rao', court: 'District Court', color: 'blue' },
];

const hearings = [
  { day: '12', month: 'DEC', title: 'Civil Dispute', id: 'LT-2026-CIV-0012', court: 'District Court · Courtroom 1', time: '10:30 AM', type: 'Civil', tone: 'amber' },
  { day: '14', month: 'DEC', title: 'Property Case', id: 'LT-2026-PRO-0015', court: 'High Court · Courtroom 3', time: '11:00 AM', type: 'Property', tone: 'blue' },
  { day: '16', month: 'DEC', title: 'Family Matter', id: 'LT-2026-FAM-0020', court: 'Family Court · Courtroom 2', time: '02:00 PM', type: 'Family', tone: 'rose' },
];

const activities = [
  { icon: FileText, color: 'blue', title: 'New document uploaded in LT-2026-CIV-0012', meta: '2 hours ago' },
  { icon: CheckCircle2, color: 'green', title: 'Case status updated to Hearing Scheduled', meta: '3 hours ago' },
  { icon: UserPlus, color: 'amber', title: 'New client registration: Priya Sharma', meta: '4 hours ago' },
  { icon: CalendarDays, color: 'red', title: 'Hearing rescheduled for LT-2026-PRO-0015', meta: '5 hours ago' },
];

const stats = [
  { label: 'Total Cases', value: '248', change: '12%', icon: Gavel, tone: 'gold', up: true, points: '0,35 12,34 24,36 37,22 50,29 64,14 78,24 94,7 109,18 122,4' },
  { label: 'Active Cases', value: '156', change: '8%', icon: BriefcaseBusiness, tone: 'gold', up: true, points: '0,35 14,33 24,36 38,27 48,30 62,14 77,22 91,11 107,17 122,3' },
  { label: 'Total Clients', value: '184', change: '10%', icon: Users, tone: 'green', up: true, points: '0,35 14,33 26,36 42,26 56,30 67,24 79,28 93,12 106,16 122,2' },
  { label: 'Upcoming Hearings', value: '12', change: '20%', icon: CalendarDays, tone: 'blue', up: true, points: '0,35 15,35 27,31 39,33 51,19 64,28 77,23 88,7 102,16 122,3' },
  { label: 'Pending Approvals', value: '32', change: '5%', icon: ClipboardCheck, tone: 'gold', up: false, points: '0,34 12,35 24,29 38,31 49,20 62,26 77,15 91,21 105,9 122,17' },
];

const todayStamp = () => new Date().toISOString().split('T')[0];

const casesRows = () => cases.map((c) => ({ 'Case ID': c.id, Title: c.title, Client: c.client, Type: c.type, Status: c.status, Lawyer: c.lawyer, Court: c.court }));
const hearingsRows = () => hearings.map((h) => ({ Date: `${h.day} ${h.month}`, Case: h.title, 'Case ID': h.id, Court: h.court, Time: h.time, Type: h.type }));
const statsRows = () => stats.map((s) => ({ Metric: s.label, Value: s.value, Change: `${s.up ? '+' : '-'}${s.change}`, Period: 'vs last month' }));

function exportPage(page: string) {
  const date = todayStamp();
  if (page === 'Cases') return exportToCSV([{ rows: casesRows() }], `legaltrack-cases-${date}.csv`);
  if (page === 'Hearing Calendar') return exportToCSV([{ rows: hearingsRows() }], `legaltrack-hearings-${date}.csv`);
  exportToCSV(
    [
      { title: 'Dashboard Summary', rows: statsRows() },
      { title: 'Recent Cases', rows: casesRows() },
      { title: 'Upcoming Hearings', rows: hearingsRows() },
    ],
    `legaltrack-dashboard-${date}.csv`,
  );
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [isDark, setIsDark] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');

  const pageSubtitle = useMemo(() => {
    const subtitles: Record<string, string> = {
      Dashboard: "Here's what's happening with your law firm today.",
      Cases: 'Review every active matter and its next action.',
      Clients: 'Keep every client relationship moving forward.',
      Lawyers: 'Your team, assignments, and current workload.',
      'Hearing Calendar': 'Stay ahead of every date that matters.',
      Documents: 'Secure, organized files for every matter.',
      'Case Tracking': 'Follow progress from registration to resolution.',
      Reports: 'Turn your practice data into clear decisions.',
      Notifications: 'Important updates, reminders, and approvals.',
      Settings: 'Shape LegalTrack around the way your firm works.',
    };
    return subtitles[activePage] ?? '';
  }, [activePage]);

  const openPage = (label: string) => {
    setActivePage(label);
    setIsSidebarOpen(false);
  };

  const askAssistant = (prompt: string) => {
    const question = prompt || aiPrompt;
    if (!question.trim()) return;
    setAiPrompt(question);
    setAiAnswer(question.toLowerCase().includes('document')
      ? 'I found 8 shared documents across your active matters. The most recently updated is the Reply Affidavit for LT-2026-CIV-0012.'
      : question.toLowerCase().includes('hearing')
        ? 'Your next hearing is Civil Dispute, LT-2026-CIV-0012 on 12 December at 10:30 AM in District Court, Courtroom 1.'
        : 'LT-2026-CIV-0012 is currently at the Hearing Scheduled stage. Its next hearing is on 12 December 2026.');
  };

  return (
    <div className={`app-shell ${isDark ? 'theme-dark' : ''}`}>
      <Sidebar activePage={activePage} onNavigate={openPage} collapsed={isSidebarCollapsed} onToggle={() => setIsSidebarCollapsed((value) => !value)} mobileOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="main-shell">
        <TopBar onMenu={() => setIsSidebarOpen(true)} onSearch={() => setIsSearchOpen(true)} onNotifications={() => setIsNotificationsOpen((value) => !value)} notificationsOpen={isNotificationsOpen} onProfile={() => setIsProfileOpen((value) => !value)} profileOpen={isProfileOpen} isDark={isDark} onThemeToggle={() => setIsDark((value) => !value)} />
        <main className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">Friday, December 11, 2026</p>
              <h1>{activePage === 'Dashboard' ? 'Good Morning, Admin!' : activePage}</h1>
              <p className="heading-subtitle">{pageSubtitle}</p>
            </div>
            <div className="heading-actions">
              <button className="button button-secondary" onClick={() => exportPage(activePage)}><Download size={16} /> Export</button>
              <button className="button button-primary" onClick={() => openPage('Cases')}><Plus size={17} /> New Case</button>
            </div>
          </div>
          {activePage === 'Dashboard' ? (
            <Dashboard onAsk={askAssistant} aiPrompt={aiPrompt} aiAnswer={aiAnswer} onPromptChange={setAiPrompt} />
          ) : (
            <ModulePage page={activePage} onNavigate={openPage} />
          )}
        </main>
      </div>
      {isSearchOpen && <CommandPalette onClose={() => setIsSearchOpen(false)} onNavigate={openPage} />}
    </div>
  );
}

function Sidebar({ activePage, onNavigate, collapsed, onToggle, mobileOpen, onClose }: { activePage: string; onNavigate: (label: string) => void; collapsed: boolean; onToggle: () => void; mobileOpen: boolean; onClose: () => void }) {
  return (
    <>
      {mobileOpen && <button aria-label="Close navigation" className="mobile-scrim" onClick={onClose} />}
      <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'sidebar-mobile-open' : ''}`}>
        <div className="sidebar-top">
          <div className="brand-lockup">
            <div className="brand-mark"><ScaleMark /></div>
            <div className="brand-copy"><strong>LegalTrack</strong><span>Law Firm Management</span></div>
          </div>
          <button className="sidebar-close mobile-only" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="sidebar-section-label">Workspace</div>
        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navItems.map(({ label, icon: Icon, badge }) => (
            <button key={label} className={`nav-item ${activePage === label ? 'nav-item-active' : ''}`} onClick={() => onNavigate(label)} title={collapsed ? label : undefined}>
              <Icon size={18} strokeWidth={activePage === label ? 2.3 : 1.8} />
              <span>{label}</span>
              {badge && <b className="nav-badge">{badge}</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><Headphones size={17} /></div>
            <div><strong>Need Help?</strong><span>Contact Support</span></div>
            <ChevronRight size={15} />
          </div>
          <div className="user-card">
            <div className="avatar avatar-gold">SS</div>
            <div className="user-card-copy"><strong>Sushmita Sudhakar</strong><span>Administrator</span></div>
            <ChevronDown size={15} />
          </div>
          <div className="sidebar-footer"><span>v2.0.0</span><button aria-label="Sign out"><LogOut size={15} /></button></div>
        </div>
        <button className="sidebar-toggle desktop-only" onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </aside>
    </>
  );
}

function TopBar({ onMenu, onSearch, onNotifications, notificationsOpen, onProfile, profileOpen, isDark, onThemeToggle }: { onMenu: () => void; onSearch: () => void; onNotifications: () => void; notificationsOpen: boolean; onProfile: () => void; profileOpen: boolean; isDark: boolean; onThemeToggle: () => void }) {
  return (
    <header className="topbar">
      <button className="mobile-menu mobile-only" onClick={onMenu} aria-label="Open navigation"><Menu size={22} /></button>
      <button className="search-trigger" onClick={onSearch}><Search size={18} /><span>Search cases, clients, lawyers...</span><kbd>Ctrl + K</kbd></button>
      <div className="topbar-actions">
        <div className="topbar-action-wrap">
          <button className="topbar-icon has-notification" aria-label="Notifications" onClick={onNotifications}><Bell size={19} /></button>
          {notificationsOpen && <div className="popover notification-popover"><div className="popover-heading"><strong>Notifications</strong><span>3 unread</span></div><Notice icon={CalendarDays} text="Hearing reminder: LT-2026-CIV-0012" time="10 min ago" /><Notice icon={UserPlus} text="Priya Sharma is awaiting approval" time="2 hr ago" /><Notice icon={FileText} text="New document in Property Dispute" time="4 hr ago" /><button className="popover-link">View all notifications <ChevronRight size={14} /></button></div>}
        </div>
        <button className="topbar-icon theme-toggle" aria-label="Toggle theme" onClick={onThemeToggle}>{isDark ? <Sun size={18} /> : <Moon size={18} />}</button>
        <div className="topbar-action-wrap">
          <button className="profile-trigger" onClick={onProfile}><span className="avatar avatar-photo">SS</span><ChevronDown size={14} /></button>
          {profileOpen && <div className="popover profile-popover"><strong>Sushmita Sudhakar</strong><span>Administrator</span><div className="popover-divider" /><button><Settings size={15} /> Account settings</button><button><LogOut size={15} /> Sign out</button></div>}
        </div>
      </div>
    </header>
  );
}

function Dashboard({ onAsk, aiPrompt, aiAnswer, onPromptChange }: { onAsk: (prompt: string) => void; aiPrompt: string; aiAnswer: string; onPromptChange: (value: string) => void }) {
  return (
    <>
      <section className="hero-banner">
        <div className="hero-copy"><p className="hero-kicker">Your practice at a glance</p><h2>Lead with clarity.<br /><em>Practice with purpose.</em></h2><p>Every case, client, and courtroom detail in one trusted place.</p><div className="hero-line" /></div>
        <div className="hero-quote">“Justice delayed is<br /> justice denied.”</div>
        <div className="courthouse-art" aria-hidden="true"><div className="sun-disc" /><div className="art-dome" /><div className="art-columns">{Array.from({ length: 7 }, (_, index) => <i key={index} />)}</div><div className="art-steps" /><div className="lady-justice"><div className="lj-head" /><div className="lj-body" /><div className="lj-arm" /><div className="lj-scales" /></div></div>
      </section>
      <section className="stats-grid">{stats.map((stat) => <StatCard key={stat.label} {...stat} />)}</section>
      <div className="dashboard-grid dashboard-grid-top">
        <ChartCard />
        <UpcomingHearings />
      </div>
      <div className="dashboard-grid dashboard-grid-mid">
        <ProgressCard />
        <AssistantCard onAsk={onAsk} prompt={aiPrompt} answer={aiAnswer} onPromptChange={onPromptChange} />
        <ActivityCard />
      </div>
      <div className="dashboard-grid dashboard-grid-bottom">
        <QuickActions />
        <DistributionCard />
        <PromoCard />
      </div>
    </>
  );
}

function StatCard({ label, value, change, icon: Icon, tone, up, points }: { label: string; value: string; change: string; icon: LucideIcon; tone: string; up: boolean; points: string }) {
  return <article className="stat-card"><div className={`stat-icon stat-icon-${tone}`}><Icon size={20} /></div><div className="stat-info"><span>{label}</span><strong>{value}</strong><small className={up ? 'trend-up' : 'trend-down'}>{up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />} {change} <em>vs last month</em></small></div><svg className={`sparkline sparkline-${tone}`} viewBox="0 0 122 42" preserveAspectRatio="none"><polyline points={points} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></article>;
}

function ChartCard() {
  return <article className="card chart-card"><div className="card-header"><div><span className="card-kicker">Performance overview</span><h3>Case Analytics</h3></div><button className="select-button">Last 6 Months <ChevronDown size={14} /></button></div><div className="chart-legend"><span><i className="legend-dot legend-dark" /> New Cases</span><span><i className="legend-dot legend-gold" /> Closed Cases</span></div><div className="line-chart"><div className="y-labels"><span>150</span><span>100</span><span>50</span><span>0</span></div><svg viewBox="0 0 640 178" preserveAspectRatio="none" role="img" aria-label="Case analytics chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e8b96a" stopOpacity=".35" /><stop offset="1" stopColor="#e8b96a" stopOpacity="0" /></linearGradient></defs>{[24, 67, 110, 153].map((y) => <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#eadfcf" strokeDasharray="3 4" />)}{[0, 106, 212, 318, 424, 530, 640].map((x) => <line key={x} x1={x} x2={x} y1="0" y2="178" stroke="#f0e8dc" />)}<path d="M0 112 C25 91, 43 102, 65 93 S107 110, 130 78 S172 71, 198 91 S241 86, 264 77 S308 72, 331 49 S370 62, 395 42 S439 56, 463 72 S505 87, 531 59 S575 35, 598 56 S620 45, 640 26 L640 178 L0 178 Z" fill="url(#chartFill)" /><path d="M0 112 C25 91, 43 102, 65 93 S107 110, 130 78 S172 71, 198 91 S241 86, 264 77 S308 72, 331 49 S370 62, 395 42 S439 56, 463 72 S505 87, 531 59 S575 35, 598 56 S620 45, 640 26" fill="none" stroke="#202c3c" strokeWidth="3" strokeLinecap="round" /><path d="M0 139 C25 127, 43 134, 65 126 S107 141, 130 119 S172 115, 198 126 S241 123, 264 112 S308 105, 331 88 S370 97, 395 78 S439 87, 463 102 S505 117, 531 97 S575 73, 598 93 S620 84, 640 72" fill="none" stroke="#e2a849" strokeWidth="2.5" strokeLinecap="round" /><circle cx="395" cy="42" r="5" fill="#202c3c" stroke="#fff8ef" strokeWidth="3" /></svg><div className="x-labels"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div></div><div className="success-ring-wrap"><div className="success-ring"><div><strong>78%</strong><span>Case Success<br />Rate</span></div></div><span className="ring-trend"><TrendingUp size={13} /> 5%</span></div></article>;
}

function UpcomingHearings() {
  return <article className="card hearings-card"><div className="card-header"><div><span className="card-kicker">Stay prepared</span><h3><CalendarDays size={19} /> Upcoming Hearings</h3></div><button className="text-button">View Calendar <ArrowUpRight size={15} /></button></div><div className="hearings-list">{hearings.map((hearing) => <div className="hearing-row" key={hearing.id}><div className={`date-block date-${hearing.tone}`}><strong>{hearing.day}</strong><span>{hearing.month}</span></div><div className="hearing-info"><strong>{hearing.title} <span>— {hearing.id}</span></strong><small><Building2 size={12} /> {hearing.court}</small></div><div className="hearing-time"><span><Clock3 size={13} /> {hearing.time}</span><b>Scheduled</b></div></div>)}</div></article>;
}

function ProgressCard() {
  const steps = [{ label: 'Registered', date: '10 Dec', done: true }, { label: 'Under Review', date: '14 Dec', done: true }, { label: 'Hearing Scheduled', date: '16 Dec', active: true }, { label: 'In Progress', date: '', done: false }, { label: 'Closed', date: '', done: false }];
  return <article className="card progress-card"><div className="card-header"><div><span className="card-kicker">LT-2026-CIV-0012</span><h3><GitBranch size={18} /> Case Progress Overview</h3></div><button className="text-button">View Details <ArrowUpRight size={15} /></button></div><div className="progress-stepper">{steps.map((step, index) => <div className={`progress-step ${step.active ? 'progress-step-active' : ''} ${step.done ? 'progress-step-done' : ''}`} key={step.label}><div className="step-node">{step.done ? <Check size={15} /> : step.active ? <Gavel size={15} /> : <span />}</div><strong>{step.label}</strong><small>{step.date || 'Upcoming'}</small>{index < steps.length - 1 && <div className="step-line" />}</div>)}</div></article>;
}

function AssistantCard({ onAsk, prompt, answer, onPromptChange }: { onAsk: (prompt: string) => void; prompt: string; answer: string; onPromptChange: (value: string) => void }) {
  return <article className="assistant-card"><div className="assistant-top"><div className="assistant-icon"><Sparkles size={18} /></div><div><h3>LegalTrack AI Assistant <span>Beta</span></h3><p>{answer || 'Ask me anything about your cases, documents or hearings...'}</p></div></div><div className="assistant-form"><div className="bot-avatar"><div className="bot-face"><i /><i /></div></div><div className="assistant-input-wrap"><input value={prompt} onChange={(event) => onPromptChange(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && onAsk(prompt)} placeholder="Type your query..." aria-label="Ask LegalTrack AI" /><button aria-label="Send question" onClick={() => onAsk(prompt)}><Send size={17} /></button></div></div><div className="assistant-chips"><button onClick={() => onAsk('Summarize case')}>Summarize case</button><button onClick={() => onAsk('Find documents')}>Find documents</button><button onClick={() => onAsk('Next hearing?')}>Next hearing?</button></div><small className="ai-notice">AI-generated, verify before relying on it.</small></article>;
}

function ActivityCard() {
  return <article className="card activity-card"><div className="card-header"><div><span className="card-kicker">The latest from your firm</span><h3><Activity size={18} /> Recent Activity</h3></div><button className="text-button">View All <ArrowUpRight size={15} /></button></div><div className="activity-list">{activities.map(({ icon: Icon, color, title, meta }) => <div className="activity-row" key={title}><div className={`activity-icon activity-${color}`}><Icon size={14} /></div><div><strong>{title}</strong><small>{meta}</small></div></div>)}</div></article>;
}

function QuickActions() {
  const actions = [{ icon: BriefcaseBusiness, label: 'Create Case' }, { icon: UserPlus, label: 'Register Client' }, { icon: CalendarPlus, label: 'Schedule Hearing' }, { icon: UploadCloud, label: 'Upload Document' }, { icon: BarChart3, label: 'Generate Report' }, { icon: CalendarDays, label: 'View Calendar' }];
  return <article className="card quick-card"><div className="card-header"><div><span className="card-kicker">Move work forward</span><h3><Sparkles size={17} /> Quick Actions</h3></div></div><div className="quick-grid">{actions.map(({ icon: Icon, label }) => <button key={label}><Icon size={18} /><span>{label}</span></button>)}</div></article>;
}

function DistributionCard() {
  return <article className="card distribution-card"><div className="card-header"><div><span className="card-kicker">Portfolio mix</span><h3><PieChart size={17} /> Case Distribution</h3></div><button className="icon-button"><MoreHorizontal size={17} /></button></div><div className="distribution-content"><div className="donut donut-large"><div><strong>248</strong><span>Total Cases</span></div></div><div className="distribution-legend"><span><i className="legend-civil" /> Civil <b>40%</b></span><span><i className="legend-criminal" /> Criminal <b>30%</b></span><span><i className="legend-family" /> Family <b>20%</b></span><span><i className="legend-other" /> Others <b>10%</b></span></div><div className="map-dots" aria-hidden="true"><span /><span /><span /><span /><span /><small>Across 3 Courts</small></div></div></article>;
}

function PromoCard() {
  return <article className="promo-card"><div className="promo-content"><span className="promo-kicker">LegalTrack 2.0</span><h3>Smarter Legal<br />Management</h3><p>Streamline your workflow with a calmer, clearer practice.</p><button>Explore Features <ArrowUpRight size={15} /></button></div><div className="gavel-art"><div className="gavel-handle" /><div className="gavel-head" /></div><div className="promo-dots"><i className="active" /><i /><i /></div></article>;
}

function ModulePage({ page, onNavigate }: { page: string; onNavigate: (label: string) => void }) {
  if (page === 'Cases') return <CasesPage />;
  if (page === 'Clients') return <ClientsPage />;
  if (page === 'Lawyers') return <LawyersPage />;
  if (page === 'Hearing Calendar') return <CalendarPage />;
  if (page === 'Documents') return <DocumentsPage />;
  if (page === 'Case Tracking') return <TrackingPage />;
  if (page === 'Reports') return <ReportsPage />;
  if (page === 'Notifications') return <NotificationsPage />;
  if (page === 'Settings') return <SettingsPage />;
  return <EmptyModule title={page} onNavigate={onNavigate} />;
}

function ModuleHeader({ label, count, action }: { label: string; count: string; action: string }) {
  return <div className="module-header"><div><span className="card-kicker">Workspace</span><h2>{label} <span>{count}</span></h2></div><button className="button button-primary"><Plus size={17} /> {action}</button></div>;
}

function FilterBar({ search = 'Search by name, case number...' }: { search?: string }) {
  return <div className="filter-bar"><div className="field-search"><Search size={16} /><input placeholder={search} /></div><button className="filter-button"><SlidersHorizontal size={15} /> Filters <span>2</span></button><button className="filter-button">All statuses <ChevronDown size={14} /></button><button className="filter-button view-switch"><LayoutList size={15} /><span>List</span><ChevronDown size={14} /></button></div>;
}

function CasesPage() {
  return <><ModuleHeader label="All Cases" count="248" action="Create Case" /><div className="card table-card"><FilterBar search="Search cases, clients or case numbers..." /><div className="table-wrap"><table><thead><tr><th>Case number</th><th>Case details</th><th>Client</th><th>Lead lawyer</th><th>Status</th><th>Next hearing</th><th /></tr></thead><tbody>{cases.map((item) => <tr key={item.id}><td><span className="case-number">{item.id}</span></td><td><strong>{item.title}</strong><small>{item.type} matter · {item.court}</small></td><td>{item.client}</td><td>{item.lawyer}</td><td><StatusPill status={item.status} /></td><td><span className="date-cell"><CalendarDays size={14} /> 16 Dec 2026</span></td><td><button className="row-menu"><MoreHorizontal size={18} /></button></td></tr>)}</tbody></table></div><div className="table-footer"><span>Showing 1–6 of 248 cases</span><div><button className="pagination-button" disabled>Previous</button><button className="pagination-button active">1</button><button className="pagination-button">2</button><button className="pagination-button">3</button><button className="pagination-button">Next</button></div></div></div></>;
}

function ClientsPage() {
  const clients = [{ name: 'Aarav Mehta', type: 'Individual', cases: 3, contact: 'aarav.mehta@email.com', status: 'Active', initials: 'AM' }, { name: 'Priya Sharma', type: 'Individual', cases: 1, contact: 'priya.sharma@email.com', status: 'Pending', initials: 'PS' }, { name: 'Northstar Labs', type: 'Organization', cases: 4, contact: 'legal@northstarlabs.com', status: 'Active', initials: 'NL' }, { name: 'Kabir Malhotra', type: 'Individual', cases: 2, contact: 'kabir.m@email.com', status: 'Active', initials: 'KM' }, { name: 'Nisha Sharma', type: 'Individual', cases: 2, contact: 'nisha.sharma@email.com', status: 'Active', initials: 'NS' }];
  return <><ModuleHeader label="Clients" count="184" action="Register Client" /><div className="card table-card"><FilterBar search="Search clients..." /><div className="client-grid">{clients.map((client) => <div className="client-card" key={client.name}><div className="client-card-top"><div className="avatar avatar-soft">{client.initials}</div><button className="row-menu"><MoreHorizontal size={18} /></button></div><h3>{client.name}</h3><span className="client-type">{client.type}</span><div className="client-detail"><span><BriefcaseBusiness size={14} /> {client.cases} active {client.cases === 1 ? 'case' : 'cases'}</span><span><FileText size={14} /> {client.contact}</span></div><div className="client-card-footer"><StatusPill status={client.status} /><button className="text-button">View profile <ChevronRight size={14} /></button></div></div>)}</div></div></>;
}

function LawyersPage() {
  const lawyers = [{ name: 'Rhea Kapoor', role: 'Senior Partner', matters: 28, initials: 'RK', color: 'blue' }, { name: 'Arjun Rao', role: 'Criminal Law', matters: 22, initials: 'AR', color: 'green' }, { name: 'Meera Iyer', role: 'Corporate Law', matters: 18, initials: 'MI', color: 'rose' }, { name: 'Vikram Sen', role: 'Property Law', matters: 25, initials: 'VS', color: 'gold' }];
  return <><ModuleHeader label="Legal Team" count="6 lawyers" action="Add Lawyer" /><div className="team-summary"><div><UserCheck size={18} /><span>Active lawyers</span><strong>6</strong></div><div><BriefcaseBusiness size={18} /><span>Assigned matters</span><strong>93</strong></div><div><Activity size={18} /><span>Avg. workload</span><strong>78%</strong></div></div><div className="lawyer-grid">{lawyers.map((lawyer) => <div className="card lawyer-card" key={lawyer.name}><div className="lawyer-head"><div className={`avatar avatar-${lawyer.color}`}>{lawyer.initials}</div><span className="online-dot" /><button className="row-menu"><MoreHorizontal size={18} /></button></div><h3>{lawyer.name}</h3><p>{lawyer.role}</p><div className="workload-bar"><span style={{ width: `${Math.min(92, lawyer.matters * 3)}%` }} /></div><div className="lawyer-foot"><span>{lawyer.matters} assigned matters</span><button className="text-button">View <ChevronRight size={14} /></button></div></div>)}</div></>;
}

function CalendarPage() {
  const calendarDays = Array.from({ length: 35 }, (_, index) => index < 4 ? '' : String(index - 3));
  return <><ModuleHeader label="Hearing Calendar" count="December 2026" action="Schedule Hearing" /><div className="card calendar-card"><div className="calendar-toolbar"><div className="calendar-month"><button className="icon-button"><ChevronRight className="flip-icon" size={17} /></button><h3>December 2026</h3><button className="icon-button"><ChevronRight size={17} /></button><button className="today-button">Today</button></div><div className="calendar-views"><button className="active">Month</button><button>Week</button><button>Day</button><button>List</button></div></div><div className="calendar-weekdays">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day}>{day}</span>)}</div><div className="calendar-grid">{calendarDays.map((day, index) => <div className={`calendar-cell ${day === '11' ? 'calendar-today' : ''}`} key={`${day}-${index}`}><span className="calendar-day-number">{day}</span>{day === '12' && <div className="calendar-event event-civil"><b>10:30 AM</b> Civil Dispute</div>}{day === '14' && <div className="calendar-event event-property"><b>11:00 AM</b> Property Case</div>}{day === '16' && <div className="calendar-event event-family"><b>02:00 PM</b> Family Matter</div>}{day === '22' && <div className="calendar-event event-criminal"><b>09:30 AM</b> Criminal Defense</div>}</div>)}</div></div></>;
}

function DocumentsPage() {
  const docs = [{ name: 'Reply Affidavit.pdf', case: 'LT-2026-CIV-0012', category: 'Pleadings', visibility: 'Shared', size: '2.4 MB', date: 'Dec 10, 2026' }, { name: 'Property Deed - Original.pdf', case: 'LT-2026-PRO-0015', category: 'Evidence', visibility: 'Internal', size: '8.1 MB', date: 'Dec 09, 2026' }, { name: 'Client Consultation Notes.docx', case: 'LT-2026-FAM-0020', category: 'Notes', visibility: 'Internal', size: '340 KB', date: 'Dec 08, 2026' }, { name: 'Court Order - Hearing 2.pdf', case: 'LT-2026-CRI-0018', category: 'Court Orders', visibility: 'Shared', size: '1.8 MB', date: 'Dec 06, 2026' }];
  return <><ModuleHeader label="Documents" count="486 files" action="Upload Document" /><div className="card upload-card"><div className="upload-icon"><UploadCloud size={25} /></div><div><h3>Drop files here to upload</h3><p>PDF, DOC, DOCX, JPG or PNG · Maximum 10 MB per file</p></div><button className="button button-secondary">Browse files</button></div><div className="card table-card"><FilterBar search="Search documents..." /><div className="table-wrap"><table><thead><tr><th>Document</th><th>Case</th><th>Category</th><th>Visibility</th><th>Uploaded</th><th>Size</th><th /></tr></thead><tbody>{docs.map((doc) => <tr key={doc.name}><td><div className="document-name"><div className="file-icon"><FileText size={16} /></div><strong>{doc.name}</strong></div></td><td><span className="case-number">{doc.case}</span></td><td>{doc.category}</td><td><span className={`visibility-pill ${doc.visibility === 'Shared' ? 'shared' : 'internal'}`}>{doc.visibility === 'Shared' ? <Users size={12} /> : <LockKeyhole size={12} />} {doc.visibility}</span></td><td>{doc.date}</td><td>{doc.size}</td><td><button className="row-menu"><Download size={16} /></button></td></tr>)}</tbody></table></div></div></>;
}

function TrackingPage() {
  return <><ModuleHeader label="Case Tracking" count="32 active workflows" action="View Cases" /><div className="tracking-layout"><div className="card tracking-card"><div className="card-header"><div><span className="card-kicker">Active workflow</span><h3>LT-2026-CIV-0012</h3></div><StatusPill status="Hearing Scheduled" /></div><p className="tracking-title">Civil Dispute · Aarav Mehta</p><div className="large-stepper">{['Registered', 'Under Review', 'Filed', 'Hearing Stage', 'Judgment', 'Closed'].map((step, index) => <div className={`large-step ${index === 3 ? 'current' : index < 3 ? 'done' : ''}`} key={step}><div>{index < 3 ? <Check size={15} /> : index === 3 ? <Gavel size={15} /> : <span>{index + 1}</span>}</div><strong>{step}</strong><small>{index < 3 ? 'Completed' : index === 3 ? 'Current stage' : 'Upcoming'}</small></div>)}</div><div className="tracking-note"><ClipboardList size={17} /><span><strong>Latest update:</strong> Hearing scheduled for 16 December 2026 by Rhea Kapoor.</span></div></div><div className="card status-summary"><span className="card-kicker">At a glance</span><h3>Case health</h3><div className="health-score"><strong>On track</strong><span>87%</span></div><div className="health-bar"><span /></div><div className="health-row"><span>Last update</span><b>3 hours ago</b></div><div className="health-row"><span>Next action</span><b>Prepare for hearing</b></div><div className="health-row"><span>Client visibility</span><b className="green-text">Enabled</b></div></div></div><div className="card timeline-card"><div className="card-header"><div><span className="card-kicker">A clear record of progress</span><h3>Case Timeline</h3></div><button className="button button-secondary"><Plus size={15} /> Add update</button></div>{['Hearing scheduled', 'Reply affidavit uploaded', 'Case filed at District Court', 'Matter registered'].map((event, index) => <div className="timeline-row" key={event}><div className={`timeline-marker marker-${index}`}><CheckCircle2 size={15} /></div><div><strong>{event}</strong><p>{['The next hearing is set for 16 December 2026 at 10:30 AM.', 'Document shared with the client for review.', 'Filing fee receipt and case number confirmed.', 'Case created by Sushmita Sudhakar.'][index]}</p></div><span>{['Today, 10:30 AM', 'Yesterday', 'Dec 08, 2026', 'Dec 05, 2026'][index]}</span></div>)}</div></>;
}

function ReportsPage() {
  return <><ModuleHeader label="Reports & Insights" count="December 2026" action="Create Report" /><div className="report-cards"><div className="card report-highlight"><span className="card-kicker">Case success rate</span><strong>78.4%</strong><small><TrendingUp size={14} /> 5.2% from last month</small><div className="mini-bars">{[42, 52, 48, 67, 58, 77, 70, 88, 79, 92].map((height, index) => <i style={{ height: `${height}%` }} key={index} />)}</div></div><div className="card report-highlight"><span className="card-kicker">Avg. resolution time</span><strong>84 days</strong><small className="trend-down"><TrendingDown size={14} /> 12 days faster</small><div className="resolution-line"><span style={{ width: '72%' }} /></div><em>Target: 90 days</em></div><div className="card report-highlight"><span className="card-kicker">Client satisfaction</span><strong>4.8 <small>/ 5</small></strong><small><StarRating /> Based on 126 responses</small><div className="satisfaction-dots"><i /><i /><i /><i /><i /></div></div></div><div className="card report-table"><div className="card-header"><div><span className="card-kicker">Ready-to-use exports</span><h3>Saved Reports</h3></div><button className="button button-secondary" onClick={() => exportPage('Dashboard')}><Download size={15} /> Export CSV</button></div>{['Monthly Case Performance', 'Lawyer Workload Summary', 'Court-wise Case Distribution', 'Client Activity Report'].map((report, index) => <div className="report-row" key={report}><div className="report-file"><div className="file-icon"><BarChart3 size={16} /></div><div><strong>{report}</strong><span>Updated {index + 1} day{index ? 's' : ''} ago · CSV</span></div></div><button className="text-button"><Download size={14} /> Download</button></div>)}</div></>;
}

function NotificationsPage() {
  return <><ModuleHeader label="Notifications" count="3 unread" action="Mark all as read" /><div className="notification-layout"><div className="card notification-list"><div className="notification-group"><h3>Today <span>3</span></h3><Notice icon={CalendarDays} text="Hearing reminder for Civil Dispute · LT-2026-CIV-0012" time="10 minutes ago" unread /><Notice icon={UserPlus} text="New client registration from Priya Sharma" time="2 hours ago" unread /><Notice icon={FileText} text="New document uploaded in Property Dispute" time="4 hours ago" unread /></div><div className="notification-group"><h3>Earlier</h3><Notice icon={CheckCircle2} text="Case status updated to Hearing Scheduled" time="Yesterday" /><Notice icon={Bell} text="Weekly practice summary is ready" time="Dec 08, 2026" /></div></div><div className="card reminder-card"><div className="reminder-icon"><Bell size={20} /></div><h3>Never miss an important date</h3><p>Hearing reminders are sent 24 hours before each scheduled date.</p><button className="button button-secondary">Manage reminders</button></div></div></>;
}

function SettingsPage() {
  return <><ModuleHeader label="Settings" count="Firm preferences" action="Save changes" /><div className="settings-layout"><div className="card settings-nav"><button className="active"><Building2 size={16} /> Firm profile</button><button><Bell size={16} /> Notifications</button><button><Shield size={16} /> Security & access</button><button><SlidersHorizontal size={16} /> Preferences</button></div><div className="card settings-form"><div className="settings-section"><span className="card-kicker">Firm profile</span><h3>Your firm details</h3><p>This information appears on reports and client-facing documents.</p><div className="form-grid"><label>Firm name<input value="LegalTrack Law Associates" readOnly /></label><label>Firm email<input value="hello@legaltrack.law" readOnly /></label><label>Phone number<input value="+91 11 4567 8900" readOnly /></label><label>Default court<input value="District Court, New Delhi" readOnly /></label></div></div><div className="settings-divider" /><div className="settings-section"><span className="card-kicker">Workspace defaults</span><h3>How LegalTrack works for you</h3><p>Choose sensible defaults for new matters and reminders.</p><label className="setting-toggle"><span><strong>Hearing reminders</strong><small>Notify the assigned lawyer 24 hours before a hearing.</small></span><i className="toggle-on"><b /></i></label><label className="setting-toggle"><span><strong>Client activity updates</strong><small>Share client-visible timeline updates automatically.</small></span><i className="toggle-on"><b /></i></label></div></div></div></>;
}

function EmptyModule({ title, onNavigate }: { title: string; onNavigate: (label: string) => void }) {
  return <div className="card empty-state"><div className="empty-icon"><ClipboardList size={28} /></div><h2>{title} is ready for your team</h2><p>Use the navigation to explore your practice workspace, or return to the dashboard for a complete overview.</p><button className="button button-primary" onClick={() => onNavigate('Dashboard')}><LayoutDashboard size={16} /> Back to Dashboard</button></div>;
}

function StatusPill({ status }: { status: string }) {
  const tone = status.toLowerCase().includes('pending') ? 'pending' : status.toLowerCase().includes('closed') || status.toLowerCase().includes('active') ? 'success' : status.toLowerCase().includes('review') ? 'review' : status.toLowerCase().includes('scheduled') ? 'scheduled' : 'neutral';
  return <span className={`status-pill ${tone}`}><i />{status}</span>;
}

function Notice({ icon: Icon, text, time, unread = false }: { icon: LucideIcon; text: string; time: string; unread?: boolean }) {
  return <div className={`notice-row ${unread ? 'notice-unread' : ''}`}><div className="notice-icon"><Icon size={15} /></div><div><strong>{text}</strong><span>{time}</span></div>{unread && <i className="unread-dot" />}</div>;
}

function CommandPalette({ onClose, onNavigate }: { onClose: () => void; onNavigate: (label: string) => void }) {
  return <div className="command-overlay" onClick={onClose}><div className="command-palette" onClick={(event) => event.stopPropagation()}><div className="command-search"><Search size={18} /><input autoFocus placeholder="Search anything..." /><kbd>ESC</kbd></div><div className="command-section"><span>Quick navigation</span>{navItems.slice(0, 7).map(({ label, icon: Icon }) => <button key={label} onClick={() => { onNavigate(label); onClose(); }}><Icon size={16} /><span>{label}</span><ChevronRight size={14} /></button>)}</div><div className="command-footer"><span>Navigate with <kbd>↑</kbd><kbd>↓</kbd></span><span><kbd>↵</kbd> Select</span></div></div></div>;
}

function StarRating() {
  return <span className="star-rating">★★★★★</span>;
}

function ScaleMark() {
  return <svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 8v25M12 34h20M16 8h12M22 4v4M9 13h26M9 13l-5 9h10l-5-9Zm26 0-5 9h10l-5-9Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="22" cy="6" r="2" fill="currentColor" /></svg>;
}

export default App;