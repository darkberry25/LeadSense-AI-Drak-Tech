import { useState } from 'react';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState<Record<string, boolean>>({
    'New lead created': true,
    'Lead assigned': true,
    'Duplicate detection': false,
    'SLA alert': true,
  });

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Application settings</p>
            <h2 className="mt-2 text-3xl font-semibold">Theme & account</h2>
          </div>
          <div className="rounded-2xl border border-white/10 bg-surface px-4 py-3 text-sm text-slate-200">Updated just now</div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl bg-surface p-6">
            <h3 className="text-xl font-semibold text-white">Global theme</h3>
            <p className="mt-3 text-sm text-muted">Customize workspace appearance for your sales team.</p>
            <div className="mt-6 space-y-4">
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <input type="radio" name="theme" className="h-4 w-4 accent-primary" />
                <span>Dark theme</span>
              </label>
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <input type="radio" name="theme" className="h-4 w-4 accent-primary" />
                <span>Light theme</span>
              </label>
            </div>
          </section>
          <section className="rounded-3xl bg-surface p-6">
            <h3 className="text-xl font-semibold text-white">Account profile</h3>
            <p className="mt-3 text-sm text-muted">Manage your profile, role, and notifications.</p>
            <div className="mt-6 space-y-4">
              <label className="block text-sm text-slate-200">Name</label>
              <input className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none" defaultValue="Praveen K" />
              <label className="block text-sm text-slate-200">Email</label>
              <input className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none" defaultValue="admin@leadsense.com" />
              <label className="block text-sm text-slate-200">Language</label>
              <select className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </section>
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Notification and API</p>
            <h2 className="mt-2 text-3xl font-semibold">Security settings</h2>
          </div>
          <button onClick={handleSave} className="rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
            {saved ? 'Saved ✓' : 'Save changes'}
          </button>
        </div>
        <div className="mt-8 grid gap-6">
          <div className="rounded-3xl bg-surface p-6">
            <h3 className="text-lg font-semibold text-white">Notifications</h3>
            <p className="mt-3 text-sm text-muted">Get alerts for new leads, assignments, duplicates, and SLA warnings.</p>
            <div className="mt-6 grid gap-3">
              {(['New lead created', 'Lead assigned', 'Duplicate detection', 'SLA alert'] as const).map((item) => (
                <label key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <span>{item}</span>
                  <input
                    type="checkbox"
                    checked={notifications[item]}
                    onChange={() => setNotifications((current) => ({ ...current, [item]: !current[item] }))}
                    className="h-4 w-4 accent-primary"
                  />
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-surface p-6">
            <h3 className="text-lg font-semibold text-white">API keys</h3>
            <p className="mt-3 text-sm text-muted">Manage API access for integrations and lead source sync.</p>
            <div className="mt-6 rounded-3xl border border-white/10 bg-surface2 p-5">
              <p className="text-sm text-muted">Current key</p>
              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0f1720] px-4 py-4 text-sm">
                <span>•••••••••••••••••••••••</span>
                <button onClick={() => setSaved(true)} className="rounded-2xl bg-primary px-4 py-2 text-xs font-semibold text-slate-950">Regenerate</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
