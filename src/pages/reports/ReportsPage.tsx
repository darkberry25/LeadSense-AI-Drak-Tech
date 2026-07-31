import { useState } from 'react';
import { Download, FileText, ShieldCheck } from 'lucide-react';

const reports = [
  { title: 'Daily Leads', value: '420', icon: FileText },
  { title: 'Weekly Conversion', value: '28%', icon: ShieldCheck },
  { title: 'Monthly Revenue', value: '$134K', icon: FileText },
];

export default function ReportsPage() {
  const [status, setStatus] = useState('Ready to export');

  const handleExport = (format: string) => {
    setStatus(`${format} export generated successfully`);
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-3">
        {reports.map((item) => (
          <div key={item.title} className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-muted">{item.title}</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{item.value}</h2>
              </div>
              <item.icon className="h-7 w-7 text-primary" />
            </div>
            <p className="mt-5 text-sm text-slate-300">Export daily, weekly, monthly analytics and track funnel performance.</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm text-muted">Reports hub</p>
            <h2 className="mt-2 text-3xl font-semibold">Export your analytics</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {['PDF', 'Excel', 'CSV'].map((format) => (
              <button
                key={format}
                onClick={() => handleExport(format)}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white hover:bg-white/10"
              >
                <Download className="h-4 w-4" /> {format}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-white/10 bg-surface px-4 py-3 text-sm text-slate-300">{status}</div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-surface p-5">
            <p className="text-sm text-muted">Daily</p>
            <h3 className="mt-3 text-2xl font-semibold">392 leads</h3>
          </div>
          <div className="rounded-3xl bg-surface p-5">
            <p className="text-sm text-muted">Weekly</p>
            <h3 className="mt-3 text-2xl font-semibold">2,718 leads</h3>
          </div>
          <div className="rounded-3xl bg-surface p-5">
            <p className="text-sm text-muted">Monthly</p>
            <h3 className="mt-3 text-2xl font-semibold">11,540 leads</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
