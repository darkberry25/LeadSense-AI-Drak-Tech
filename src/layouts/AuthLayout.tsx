import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-bg text-white flex items-center justify-center px-4 py-12">
      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-surface/80 shadow-glow backdrop-blur-xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="p-10 lg:p-16">
            <div className="mb-10">
              <p className="text-sm uppercase tracking-[0.4em] text-primary">LeadSense AI</p>
              <h1 className="mt-4 text-4xl font-semibold text-white">Intelligent CRM for smarter sales teams</h1>
              <p className="mt-4 max-w-xl text-sm text-muted">
                Secure login, AI-powered lead scoring, role-based access, and a seamless onboarding experience for every salesperson.
              </p>
            </div>
            <Outlet />
          </div>
          <div className="hidden lg:block bg-gradient-to-br from-primary/10 via-surface to-surface2 p-10">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_80px_rgba(0,191,255,0.12)]">
              <p className="text-sm uppercase tracking-[0.4em] text-primary">Workflow Preview</p>
              <div className="mt-8 space-y-6 text-sm text-slate-200">
                <div className="rounded-3xl bg-surface2/80 p-5">
                  <h3 className="font-semibold text-white">AI Lead Scoring</h3>
                  <p className="mt-2 text-muted">Generate scores from verified contact data, revenue, source, and behavior.</p>
                </div>
                <div className="rounded-3xl bg-surface2/80 p-5">
                  <h3 className="font-semibold text-white">Duplicate Detection</h3>
                  <p className="mt-2 text-muted">Detect duplicates by email, phone, company, or customer name.</p>
                </div>
                <div className="rounded-3xl bg-surface2/80 p-5">
                  <h3 className="font-semibold text-white">Smart Assignment</h3>
                  <p className="mt-2 text-muted">Round robin and territory routing assign the right rep automatically.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
