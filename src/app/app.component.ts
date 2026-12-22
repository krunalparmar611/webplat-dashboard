import { Component } from '@angular/core';
import { LayoutService } from './core/services/layout.service';
import { DashboardDataService } from './core/services/dashboard-data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  readonly sidebarOpen$ = this.layout.sidebarOpen$;
  readonly darkMode$ = this.layout.darkMode$;
  readonly primaryNav = this.data.primaryNav;
  readonly secondaryNav = this.data.secondaryNav;

  constructor(
    private readonly layout: LayoutService,
    private readonly data: DashboardDataService
  ) {}

  toggleSidebar(): void {
    this.layout.toggleSidebar();
    // Let ApexCharts recompute their width once the sidebar transition ends.
    setTimeout(() => window.dispatchEvent(new Event('resize')), 320);
  }

  setDarkMode(enabled: boolean): void {
    this.layout.toggleDarkMode(enabled);
  }
}
