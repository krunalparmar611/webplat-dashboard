import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DashboardFilter, SelectOption } from '../../../core/models/dashboard.models';

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
  styleUrls: ['./filter-bar.component.scss']
})
export class FilterBarComponent {
  @Input() categories: SelectOption[] = [];
  @Input() services: SelectOption[] = [];
  @Output() search = new EventEmitter<DashboardFilter>();

  // Defaults mirror the Figma screen (27/5/2024)
  fromDate: Date | null = new Date(2024, 4, 27);
  toDate: Date | null = new Date(2026, 4, 27);
  selectedCategory: string | null = null;
  selectedService: string | null = null;

  onSearch(): void {
    this.search.emit({
      from: this.fromDate,
      to: this.toDate,
      category: this.selectedCategory,
      service: this.selectedService
    });
  }

  reset(): void {
    this.fromDate = null;
    this.toDate = null;
    this.selectedCategory = null;
    this.selectedService = null;
    this.onSearch();
  }
}
