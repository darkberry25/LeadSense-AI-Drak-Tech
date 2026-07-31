import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const DEMO_EMAIL = 'demo@leadsense.com';
const DEMO_PASSWORD = 'demo123';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      navigate('/app');
      return;
    }

    setError('Use the demo account: demo@leadsense.com / demo123');
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-primary">Sign in</p>
        <h2 className="mt-4 text-3xl font-semibold">Access your LeadSense AI account</h2>
        <p className="mt-3 text-sm text-muted">Use the demo account below to explore the platform instantly.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
        <div className="space-y-2">
          <label className="text-sm text-slate-300" htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="demo@leadsense.com"
            className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-slate-300" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="demo123"
            className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-slate-200">
          Demo credentials: <span className="font-semibold text-primary">demo@leadsense.com</span> / <span className="font-semibold text-primary">demo123</span>
        </div>
        {error ? <p className="text-sm text-rose-400">{error}</p> : null}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-surface2 text-primary focus:ring-primary" />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-sm text-primary hover:text-white">
            Forgot password?
          </Link>
        </div>
        <button type="submit" className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Sign in
        </button>
      </form>
      <p className="text-sm text-slate-400">
        Don&apos;t have an account?{' '}
        <Link className="text-primary hover:text-white" to="/register">
          Register
        </Link>
      </p>
    </div>
  );
}
