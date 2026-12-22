import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import {
  DashboardFilter,
  NavItem,
  SelectOption,
  StatCard,
  Transaction
} from '../models/dashboard.models';

/**
 * Mock data source for the dashboard. Swap the arrays below for HTTP calls
 * when a real API is available — components only depend on the observables.
 */
@Injectable({ providedIn: 'root' })
export class DashboardDataService {
  readonly primaryNav: NavItem[] = [
    { label: 'Dashboard', icon: 'pi pi-th-large' },
    { label: 'Analitycs', icon: 'pi pi-chart-bar' },
    { label: 'My Wallet', icon: 'pi pi-wallet' },
    { label: 'Account', icon: 'pi pi-user' },
    { label: 'Settings', icon: 'pi pi-cog' }
  ];

  readonly secondaryNav: NavItem[] = [
    { label: 'Security', icon: 'pi pi-shield' },
    { label: 'Help Center', icon: 'pi pi-info-circle' }
  ];

  readonly stats: StatCard[] = [
    { title: 'Total Balance', value: 632000, change: '+1,29%', trend: 'up', icon: 'pi pi-wallet', tone: 'orange' },
    { title: 'Total Income', value: 592000, change: '+1,29%', trend: 'down', icon: 'pi pi-arrow-down-left', tone: 'pink' },
    { title: 'Total Savings', value: 354000, change: '+1,29%', trend: 'up', icon: 'pi pi-credit-card', tone: 'green' },
    { title: 'Total Expenses', value: 238000, change: '+1,29%', trend: 'down', icon: 'pi pi-send', tone: 'red' }
  ];

  readonly categories: SelectOption[] = [
    { label: 'Shopping', value: 'shopping' },
    { label: 'Travel', value: 'travel' },
    { label: 'Utilities', value: 'utilities' },
    { label: 'Salary', value: 'salary' }
  ];

  readonly services: SelectOption[] = [
    { label: 'Service 1', value: 'service-1' },
    { label: 'Service 2', value: 'service-2' },
    { label: 'Service 3', value: 'service-3' },
    { label: 'Service 4', value: 'service-4' }
  ];

  readonly analytics = {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    income: [40, 32, 35, 33, 44, 31, 50, 30, 38, 42, 36, 45],
    outcome: [30, 37, 26, 48, 35, 24, 37, 34, 29, 33, 40, 31]
  };

  readonly revenueByCategory = {
    labels: ['Service 1', 'Service 2', 'Service 3', 'Service 4'],
    series: [28, 14, 8, 50]
  };

  private readonly transactions: Transaction[] = [
    { name: 'ByeWind', avatar: 'BW', date: new Date(2025, 5, 24), amount: 942, status: 'In Progress', category: 'shopping', service: 'service-1' },
    { name: 'Natali Craig', avatar: 'NC', date: new Date(2025, 2, 10), amount: 881, status: 'Complete', category: 'travel', service: 'service-2' },
    { name: 'Drew Cano', avatar: 'DC', date: new Date(2025, 10, 10), amount: 409, status: 'Pending', category: 'utilities', service: 'service-3' },
    { name: 'Orlando Diggs', avatar: 'OD', date: new Date(2025, 11, 20), amount: 953, status: 'Approved', category: 'salary', service: 'service-4' },
    { name: 'Andi Lane', avatar: 'AL', date: new Date(2025, 6, 25), amount: 907, status: 'Rejected', category: 'shopping', service: 'service-2' }
  ];

  private readonly filter$ = new BehaviorSubject<DashboardFilter>({
    from: null,
    to: null,
    category: null,
    service: null
  });

  /** Transactions after the filter bar's criteria are applied. */
  readonly filteredTransactions$: Observable<Transaction[]> = this.filter$.pipe(
    map(f =>
      this.transactions.filter(t => {
        if (f.from && t.date < this.startOfDay(f.from)) { return false; }
        if (f.to && t.date > this.endOfDay(f.to)) { return false; }
        if (f.category && t.category !== f.category) { return false; }
        if (f.service && t.service !== f.service) { return false; }
        return true;
      })
    )
  );

  applyFilter(filter: DashboardFilter): void {
    this.filter$.next({ ...filter });
  }

  private startOfDay(d: Date): Date {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0);
  }

  private endOfDay(d: Date): Date {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59);
  }
}
