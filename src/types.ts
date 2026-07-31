export interface LeadSummary {
  id: string;
  name: string;
  company: string;
  score: number;
  priority: 'High' | 'Medium' | 'Low';
  status: string;
}

export interface ReportSummary {
  title: string;
  value: string;
}

export interface DashboardMetric {
  title: string;
  value: string;
  tone: 'primary' | 'success' | 'warning' | 'danger';
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  type: string;
  createdAt: string;
  read: boolean;
}
