import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { createLead } from '../../api/api';
import { addDemoLead } from '../../utils/demoStore';

type AddLeadForm = {
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  industry: string;
  annualRevenue: number;
  budget: number;
  companySize: number;
  source: string;
  expectedPurchaseDate: string;
  decisionMaker: string;
};

export default function AddLeadPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm<AddLeadForm>({
    defaultValues: {
      source: 'Website',
      decisionMaker: 'false',
    },
  });

  const onSubmit = async (data: AddLeadForm) => {
    const payload = {
      ...data,
      annualRevenue: Number(data.annualRevenue),
      budget: Number(data.budget),
      companySize: Number(data.companySize),
      decisionMaker: data.decisionMaker === 'true',
    };
    try {
      await createLead(payload);
      alert('Lead created successfully');
      reset();
      navigate('/app/leads');
    } catch {
      addDemoLead(payload);
      alert('Lead saved locally and added to the demo pipeline');
      reset();
      navigate('/app/leads');
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-white/10 bg-surface2 p-6 shadow-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-muted">New lead</p>
            <h2 className="mt-2 text-3xl font-semibold">Add lead details</h2>
          </div>
          <div className="rounded-2xl bg-surface px-4 py-3 text-sm text-slate-200">AI scoring enabled</div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>Customer name</span>
              <input {...register('customerName')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>Company name</span>
              <input {...register('companyName')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>Email</span>
              <input type="email" {...register('email')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>Phone</span>
              <input {...register('phone')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>Address</span>
              <input {...register('address')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>City</span>
              <input {...register('city')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>State</span>
              <input {...register('state')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>Country</span>
              <input {...register('country')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>Industry</span>
              <input {...register('industry')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>Annual revenue</span>
              <input type="number" {...register('annualRevenue')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>Budget</span>
              <input type="number" {...register('budget')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>Company size</span>
              <input type="number" {...register('companySize')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-200">
              <span>Lead source</span>
              <select {...register('source')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none">
                <option>Website</option>
                <option>Facebook</option>
                <option>Instagram</option>
                <option>LinkedIn</option>
                <option>Email</option>
                <option>Google Ads</option>
                <option>WhatsApp</option>
                <option>Referral</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-200">
              <span>Expected purchase date</span>
              <input type="date" {...register('expectedPurchaseDate')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none" />
            </label>
          </div>
          <label className="space-y-2 text-sm text-slate-200">
            <span>Decision maker</span>
            <select {...register('decisionMaker')} className="w-full rounded-2xl border border-white/10 bg-surface px-4 py-3 text-white outline-none">
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </label>
          <button type="submit" className="w-full rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
            Save lead
          </button>
        </form>
      </div>
    </div>
  );
}
