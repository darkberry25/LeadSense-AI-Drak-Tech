import { useEffect, useMemo, useState } from 'react';
import { FileSearch, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DemoLead, loadDemoLeads } from '../../utils/demoStore';

const priorityStyles: Record<string, string> = {
  High: 'bg-danger/10 text-danger',
  Medium: 'bg-warning/10 text-warning',
  Low: 'bg-success/10 text-success',
};

export default function LeadsPage() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [leads, setLeads] = useState<DemoLead[]>([]);

  useEffect(() => {
    const refresh = () => setLeads(loadDemoLeads());
    refresh();
    window.addEventListener('leads:updated', refresh);
    return () => window.removeEventListener('leads:updated', refresh);
  }, []);

  const filteredLeads = useMemo(
    () =>
      leads.filter((lead) => {
        const matchesQuery = [lead.id, lead.name, lead.company].some((value) =>
          value.toLowerCase().includes(query.toLowerCase()),
        );
        const matchesFilter = filter === 'All' || lead.priority === filter;
        return matchesQuery && matchesFilter;
      }),
    [filter, query, leads],
  );

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-muted">Lead Management</p>
            <h2 className="mt-2 text-3xl font-semibold">Leads pipeline</h2>
          </div>
          <Link
            to="/app/leads/new"
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            <Plus className="h-4 w-4" /> Add lead
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-[1.5fr_1fr]">
          <label className="relative block rounded-3xl border border-white/10 bg-surface px-4 py-3">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="Search by name, company, or id"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent pl-10 text-sm text-white outline-none placeholder:text-slate-500"
            />
          </label>
          <label className="block rounded-3xl border border-white/10 bg-surface px-4 py-3">
            <div className="mb-2 flex items-center gap-2 text-sm text-muted">
              <SlidersHorizontal className="h-4 w-4" /> Priority
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none"
            >
              <option value="All">All</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </label>
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted">Lead table</p>
            <h2 className="mt-2 text-2xl font-semibold">All leads</h2>
          </div>
          <button
            onClick={() => {
              const csv = ['id,name,company,score,priority,status', ...leads.map((lead) => `${lead.id},${lead.name},${lead.company},${lead.score},${lead.priority},${lead.status}`)].join('\n');
              const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
              const url = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = 'leads-export.csv';
              link.click();
              URL.revokeObjectURL(url);
            }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
          >
            <FileSearch className="h-4 w-4" /> Export
          </button>
        </div>
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <table className="min-w-full text-left">
            <thead className="bg-surface">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Lead ID</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Lead</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Company</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Score</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Priority</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Status</th>
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[#05070f]">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-200">{lead.id}</td>
                  <td className="px-6 py-4 text-sm text-white">{lead.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-300">{lead.company}</td>
                  <td className="px-6 py-4 text-sm text-white">{lead.score}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[lead.priority]}`}>
                      {lead.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{lead.status}</td>
                  <td className="px-6 py-4 text-right text-sm text-primary">View</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
