import { Component, Input, OnChanges } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexFill,
  ApexGrid,
  ApexLegend,
  ApexPlotOptions,
  ApexStates,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis
} from 'ng-apexcharts';
import { SelectOption } from '../../../core/models/dashboard.models';

export interface AnalyticsData {
  months: string[];
  income: number[];
  outcome: number[];
}

@Component({
  selector: 'app-analytics-chart',
  templateUrl: './analytics-chart.component.html',
  styleUrls: ['./analytics-chart.component.scss']
})
export class AnalyticsChartComponent implements OnChanges {
  @Input() data!: AnalyticsData;

  readonly incomeColor = '#5031CB';
  readonly outcomeColor = '#E3DEFB';

  periods: SelectOption[] = [
    { label: 'This Year', value: 'this' },
    { label: 'Last Year', value: 'last' }
  ];
  selectedPeriod = 'this';

  series: ApexAxisChartSeries = [];

  chart: ApexChart = {
    type: 'bar',
    height: 320,
    toolbar: { show: false },
    zoom: { enabled: false },
    fontFamily: 'Poppins, sans-serif',
    animations: { enabled: true, easing: 'easeinout', speed: 700 }
  };

  plotOptions: ApexPlotOptions = {
    bar: { columnWidth: '58%', borderRadius: 0 }
  };

  dataLabels: ApexDataLabels = { enabled: false };
  legend: ApexLegend = { show: false };
  fill: ApexFill = { opacity: 1 };
  states: ApexStates = { hover: { filter: { type: 'darken', value: 0.9 } } };

  grid: ApexGrid = {
    borderColor: '#BDBDBD',
    strokeDashArray: 5,
    xaxis: { lines: { show: false } },
    yaxis: { lines: { show: true } },
    padding: { left: 6, right: 6 }
  };

  xaxis: ApexXAxis = {
    categories: [],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: '#77797C', fontSize: '13px' } }
  };

  yaxis: ApexYAxis = {
    min: 10,
    max: 50,
    tickAmount: 4,
    labels: {
      formatter: (v: number) => `${v}K`,
      style: { colors: ['#77797C'], fontSize: '13px' }
    }
  };

  tooltip: ApexTooltip = {
    shared: false,
    custom: ({ series, seriesIndex, dataPointIndex }) => {
      const month = this.data.months[dataPointIndex];
      const year = this.selectedPeriod === 'this' ? new Date().getFullYear() : new Date().getFullYear() - 1;
      const value = (series[seriesIndex][dataPointIndex] * 1000).toLocaleString('de-DE');
      return `<div class="chart-tip"><span>${month} ${year}</span><strong>$${value}</strong></div>`;
    }
  };

  ngOnChanges(): void {
    this.updateSeries();
  }

  onPeriodChange(): void {
    this.updateSeries();
  }

  /** Chart width grows with number of months so the card scrolls horizontally like the design. */
  get chartMinWidth(): number {
    return Math.max(this.data?.months.length ?? 0, 8) * 82;
  }

  private updateSeries(): void {
    if (!this.data) {
      return;
    }
    const shift = this.selectedPeriod === 'last';
    const income = shift ? [...this.data.income].reverse() : this.data.income;
    const outcome = shift ? [...this.data.outcome].reverse() : this.data.outcome;

    this.xaxis = { ...this.xaxis, categories: this.data.months };
    // Outcome first so it renders on the left of each pair (as in Figma)
    this.series = [
      { name: 'Outcome', data: outcome, color: this.outcomeColor },
      { name: 'Income', data: income, color: this.incomeColor }
    ];
  }
}
