export type DemoLead = {
  id: string;
  name: string;
  company: string;
  score: number;
  priority: 'High' | 'Medium' | 'Low';
  status: string;
  email: string;
  phone: string;
  source: string;
  city: string;
  country: string;
  industry: string;
  budget: number;
  companySize: number;
  decisionMaker: boolean;
  createdAt: string;
};

const STORAGE_KEY = 'leadsense-demo-leads';

const initialLeads: DemoLead[] = [
  {
    id: 'LS001',
    name: 'Rahul Kumar',
    company: 'TCS',
    score: 92,
    priority: 'High',
    status: 'Assigned',
    email: 'rahul@tcs.com',
    phone: '+91 98765 43210',
    source: 'LinkedIn',
    city: 'Bengaluru',
    country: 'India',
    industry: 'IT Services',
    budget: 250000,
    companySize: 100000,
    decisionMaker: true,
    createdAt: '2025-01-10',
  },
  {
    id: 'LS002',
    name: 'Priya Sharma',
    company: 'Infosys',
    score: 76,
    priority: 'Medium',
    status: 'Pending',
    email: 'priya@infosys.com',
    phone: '+91 91234 56789',
    source: 'Website',
    city: 'Pune',
    country: 'India',
    industry: 'Software',
    budget: 120000,
    companySize: 50000,
    decisionMaker: false,
    createdAt: '2025-01-12',
  },
  {
    id: 'LS003',
    name: 'Vikram',
    company: 'Zoho',
    score: 45,
    priority: 'Low',
    status: 'Duplicate',
    email: 'vikram@zoho.com',
    phone: '+91 99887 76655',
    source: 'Email',
    city: 'Chennai',
    country: 'India',
    industry: 'SaaS',
    budget: 45000,
    companySize: 15000,
    decisionMaker: false,
    createdAt: '2025-01-14',
  },
];

export function loadDemoLeads(): DemoLead[] {
  if (typeof window === 'undefined') {
    return initialLeads;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialLeads));
      return initialLeads;
    }

    const parsed = JSON.parse(saved) as DemoLead[];
    return parsed.length > 0 ? parsed : initialLeads;
  } catch {
    return initialLeads;
  }
}

export function saveDemoLeads(leads: DemoLead[]) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  window.dispatchEvent(new Event('leads:updated'));
}

export function addDemoLead(input: {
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
  decisionMaker: boolean;
}) {
  const existing = loadDemoLeads();
  const score = Math.min(98, Math.max(58, 68 + Math.round(Math.random() * 20)));
  const priority: DemoLead['priority'] = score >= 85 ? 'High' : score >= 70 ? 'Medium' : 'Low';

  const lead: DemoLead = {
    id: `LS${String(existing.length + 1).padStart(3, '0')}`,
    name: input.customerName,
    company: input.companyName,
    score,
    priority,
    status: input.decisionMaker ? 'Assigned' : 'Pending',
    email: input.email,
    phone: input.phone,
    source: input.source,
    city: input.city,
    country: input.country,
    industry: input.industry,
    budget: input.budget,
    companySize: input.companySize,
    decisionMaker: input.decisionMaker,
    createdAt: input.expectedPurchaseDate || new Date().toISOString().slice(0, 10),
  };

  const nextLeads = [lead, ...existing];
  saveDemoLeads(nextLeads);
  return lead;
}
