import { Link } from 'react-router-dom';

export default function RegisterPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-primary">Create Account</p>
        <h2 className="mt-4 text-3xl font-semibold">Join LeadSense AI</h2>
        <p className="mt-3 text-sm text-muted">Register your team to start managing leads with AI scoring and smart assignment.</p>
      </div>
      <form className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>First name</span>
            <input className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Last name</span>
            <input className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </label>
        </div>
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Email address</label>
          <input className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            <span>Password</span>
            <input type="password" className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            <span>Confirm password</span>
            <input type="password" className="w-full rounded-2xl border border-white/10 bg-surface2 px-4 py-3 text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
          </label>
        </div>
        <button className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Create account
        </button>
      </form>
      <p className="text-sm text-slate-400">
        Already registered?{' '}
        <Link className="text-primary hover:text-white" to="/">
          Sign in
        </Link>
      </p>
    </div>
  );
}
