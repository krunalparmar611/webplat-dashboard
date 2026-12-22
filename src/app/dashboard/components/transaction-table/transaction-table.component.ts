import { Component, Input } from '@angular/core';
import { Transaction, TransactionStatus } from '../../../core/models/dashboard.models';

@Component({
  selector: 'app-transaction-table',
  templateUrl: './transaction-table.component.html',
  styleUrls: ['./transaction-table.component.scss']
})
export class TransactionTableComponent {
  @Input() transactions: Transaction[] | null = [];

  private readonly statusClass: Record<TransactionStatus, string> = {
    'In Progress': 'st-progress',
    Complete: 'st-complete',
    Pending: 'st-pending',
    Approved: 'st-approved',
    Rejected: 'st-rejected'
  };

  badgeClass(status: TransactionStatus): string {
    return this.statusClass[status];
  }

  trackByName(_: number, t: Transaction): string {
    return t.name + t.date.getTime();
  }
}
