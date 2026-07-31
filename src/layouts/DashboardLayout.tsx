import { NavLink, Outlet } from 'react-router-dom';
import { Briefcase, ChartPie, Settings, Users } from 'lucide-react';
import NotificationMenu from '../components/NotificationMenu';

const navItems = [
  { label: 'Dashboard', path: '/app', icon: ChartPie },
  { label: 'Leads', path: '/app/leads', icon: Users },
  { label: 'Reports', path: '/app/reports', icon: Briefcase },
  { label: 'Settings', path: '/app/settings', icon: Settings },
];

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-bg text-white">
      <div className="grid min-h-screen grid-cols-1 xl:grid-cols-[280px_1fr]">
        <aside className="border-r border-white/10 bg-surface px-6 py-8">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.4em] text-primary">LeadSense AI</p>
            <h2 className="mt-3 text-3xl font-semibold">Dark Tech</h2>
            <p className="mt-2 text-sm text-muted">Intelligent lead scoring & assignment engine</p>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/app'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive ? 'bg-primary text-slate-950 shadow-glow' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <div className="mt-12 rounded-3xl border border-white/10 bg-surface2 p-5">
            <div className="flex items-center justify-between text-sm text-muted">
              <span>Status</span>
              <span className="text-success">Active</span>
            </div>
            <p className="mt-4 text-sm text-slate-300">Modern CRM workflow with AI scoring and SLA alerts.</p>
          </div>
        </aside>
        <main className="bg-[#060812] px-6 py-6 xl:px-10 xl:py-8">
          <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-muted">Welcome back</p>
              <h1 className="mt-3 text-3xl font-semibold">LeadSense AI Console</h1>
            </div>
            <div className="flex items-center gap-3">
              <NotificationMenu />
              <div className="rounded-2xl bg-surface2 px-4 py-3 text-sm text-slate-200">Admin</div>
            </div>
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
