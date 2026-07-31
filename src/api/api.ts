const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export async function fetcher<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'API request failed');
  }

  return response.json();
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  type: string;
  username: string;
}

export interface LeadPayload {
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  source: string;
  industry: string;
  budget: number;
  companySize: number;
  decisionMaker: boolean;
  territory?: string;
}

export async function loginUser(payload: LoginRequest) {
  return fetcher<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function registerUser(payload: Record<string, unknown>) {
  return fetcher('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchLeads() {
  return fetcher('/leads');
}

export async function createLead(payload: LeadPayload) {
  return fetcher('/leads', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export interface NotificationPayload {
  id: number;
  title: string;
  message: string;
  type: string;
  createdAt: string;
  read: boolean;
}

export async function fetchNotifications() {
  return fetcher<NotificationPayload[]>('/notifications');
}
