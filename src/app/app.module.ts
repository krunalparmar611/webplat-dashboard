import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

// Third-party UI
import { NgApexchartsModule } from 'ng-apexcharts';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';

import { AppComponent } from './app.component';
import { DotAmountPipe } from './core/pipes/dot-amount.pipe';

// Layout
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';

// Dashboard
import { DashboardPageComponent } from './dashboard/pages/dashboard-page/dashboard-page.component';
import { StatCardComponent } from './dashboard/components/stat-card/stat-card.component';
import { FilterBarComponent } from './dashboard/components/filter-bar/filter-bar.component';
import { AnalyticsChartComponent } from './dashboard/components/analytics-chart/analytics-chart.component';
import { RevenueChartComponent } from './dashboard/components/revenue-chart/revenue-chart.component';
import { TransactionTableComponent } from './dashboard/components/transaction-table/transaction-table.component';

@NgModule({
  declarations: [
    AppComponent,
    DotAmountPipe,
    SidebarComponent,
    HeaderComponent,
    DashboardPageComponent,
    StatCardComponent,
    FilterBarComponent,
    AnalyticsChartComponent,
    RevenueChartComponent,
    TransactionTableComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    NgApexchartsModule,
    CalendarModule,
    DropdownModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
