import { useEffect, useMemo, useState } from 'react';
import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, LineElement, LinearScale, PointElement, Tooltip } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { ArrowUpRight, Clock3, Sparkles } from 'lucide-react';
import { loadDemoLeads } from '../../utils/demoStore';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip);

const lineData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Lead inflow',
      data: [72, 98, 85, 127, 112, 150, 168],
      borderColor: '#00BFFF',
      backgroundColor: 'rgba(0, 191, 255, 0.12)',
      tension: 0.4,
      fill: true,
      pointRadius: 3,
    },
  ],
};

const barData = {
  labels: ['Website', 'LinkedIn', 'Email', 'Google Ads', 'Referral', 'WhatsApp'],
  datasets: [
    {
      label: 'Lead source volume',
      data: [310, 220, 140, 98, 76, 64],
      backgroundColor: '#22C55E',
      borderRadius: 12,
    },
  ],
};

const pieData = {
  labels: ['High', 'Medium', 'Low'],
  datasets: [
    {
      data: [44, 32, 24],
      backgroundColor: ['#EF4444', '#F59E0B', '#22C55E'],
      hoverOffset: 10,
    },
  ],
};

export default function DashboardPage() {
  const [leadCount, setLeadCount] = useState(0);
  const [highPriorityCount, setHighPriorityCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    const refresh = () => {
      const leads = loadDemoLeads();
      setLeadCount(leads.length);
      setHighPriorityCount(leads.filter((lead) => lead.priority === 'High').length);
      setPendingCount(leads.filter((lead) => lead.status === 'Pending').length);
    };

    refresh();
    window.addEventListener('leads:updated', refresh);
    return () => window.removeEventListener('leads:updated', refresh);
  }, []);

  const summaryCards = useMemo(
    () => [
      { title: 'Total Leads', value: leadCount.toLocaleString(), tone: 'text-primary' },
      { title: "Today's Leads", value: '158', tone: 'text-success' },
      { title: 'High Priority', value: highPriorityCount.toString(), tone: 'text-danger' },
      { title: 'Pending Leads', value: pendingCount.toString(), tone: 'text-warning' },
    ],
    [leadCount, highPriorityCount, pendingCount],
  );

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
          {summaryCards.map((card) => (
            <div key={card.title} className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
              <p className="text-sm text-muted">{card.title}</p>
              <div className="mt-4 flex items-end justify-between gap-4">
                <h3 className={`text-3xl font-semibold ${card.tone}`}>{card.value}</h3>
                <span className="rounded-2xl bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.3em] text-muted">Live</span>
              </div>
            </div>
          ))}
          <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">SLA Success</p>
                <h3 className="mt-2 text-3xl font-semibold text-success">97%</h3>
              </div>
              <div className="rounded-3xl bg-surface px-4 py-3 text-primary">
                <Clock3 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-300">Response target tracking and SLA compliance summary.</p>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-muted">Performance</p>
              <h2 className="mt-3 text-2xl font-semibold">Weekly lead trends</h2>
            </div>
            <div className="rounded-2xl border border-white/10 bg-surface px-4 py-3 text-sm text-slate-200">Updated now</div>
          </div>
          <div className="mt-6 h-[280px]">
            <Line data={lineData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#94A3B8' } }, y: { grid: { color: '#1F2937' }, ticks: { color: '#94A3B8' } } } }} />
          </div>
        </div>
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted">Source breakdown</p>
              <h2 className="mt-3 text-2xl font-semibold">Lead acquisition</h2>
            </div>
            <button className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-white hover:bg-white/10">Export report</button>
          </div>
          <div className="mt-6 h-[300px]">
            <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#94A3B8' } }, y: { grid: { color: '#1F2937' }, ticks: { color: '#94A3B8' } } } }} />
          </div>
        </div>
        <div className="grid gap-6">
          <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Pipeline health</p>
                <h2 className="mt-3 text-2xl font-semibold">Priority split</h2>
              </div>
              <div className="rounded-2xl bg-surface px-4 py-3 text-sm text-slate-200">Live</div>
            </div>
            <div className="mt-8 h-[260px]">
              <Pie data={pieData} options={{ responsive: true, plugins: { legend: { position: 'bottom', labels: { color: '#94A3B8' } } } }} />
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted">Latest activity</p>
                <h2 className="mt-3 text-2xl font-semibold">Recent actions</h2>
              </div>
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-6 space-y-4">
              {[
                'New lead added from LinkedIn',
                'Duplicate leads review completed',
                'Lead score updated for Acme Corp',
                'SLA alert triggered for high priority lead',
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-surface px-4 py-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between">
                    <p>{item}</p>
                    <ArrowUpRight className="h-4 w-4 text-primary" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
