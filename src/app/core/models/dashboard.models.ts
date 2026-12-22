export interface NavItem {
  label: string;
  icon: string;
  route?: string;
}

export type Trend = 'up' | 'down';

export interface StatCard {
  title: string;
  value: number;
  change: string;
  trend: Trend;
  icon: string;
  /** Theme key used for the icon circle colours (see _variables.scss). */
  tone: 'orange' | 'pink' | 'green' | 'red';
}

export type TransactionStatus = 'In Progress' | 'Complete' | 'Pending' | 'Approved' | 'Rejected';

export interface Transaction {
  name: string;
  avatar: string;
  date: Date;
  amount: number;
  status: TransactionStatus;
  category: string;
  service: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface DashboardFilter {
  from: Date | null;
  to: Date | null;
  category: string | null;
  service: string | null;
}
