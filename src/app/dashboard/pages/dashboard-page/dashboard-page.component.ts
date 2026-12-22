import { Component } from '@angular/core';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';
import { DashboardDataService } from '../../../core/services/dashboard-data.service';
import { DashboardFilter } from '../../../core/models/dashboard.models';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
  animations: [
    // Cards rise in one after another on first load
    trigger('staggerIn', [
      transition(':enter', [
        query('.anim-item', [
          style({ opacity: 0, transform: 'translateY(16px)' }),
          stagger(80, [
            animate('450ms cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1, transform: 'none' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class DashboardPageComponent {
  readonly stats = this.data.stats;
  readonly categories = this.data.categories;
  readonly services = this.data.services;
  readonly analytics = this.data.analytics;
  readonly revenue = this.data.revenueByCategory;
  readonly transactions$ = this.data.filteredTransactions$;

  constructor(private readonly data: DashboardDataService) {}

  onFilter(filter: DashboardFilter): void {
    this.data.applyFilter(filter);
  }
}
