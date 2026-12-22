import { Component, Input, OnChanges } from '@angular/core';
import {
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexStroke,
  ApexTooltip
} from 'ng-apexcharts';

export interface RevenueData {
  labels: string[];
  series: number[];
}

@Component({
  selector: 'app-revenue-chart',
  templateUrl: './revenue-chart.component.html',
  styleUrls: ['./revenue-chart.component.scss']
})
export class RevenueChartComponent implements OnChanges {
  @Input() data!: RevenueData;

  readonly colors = ['#6D4EED', '#CABEFC', '#E7E1FF', '#F1EDFF'];

  series: ApexNonAxisChartSeries = [];
  labels: string[] = [];

  chart: ApexChart = {
    type: 'donut',
    height: 240,
    fontFamily: 'Poppins, sans-serif',
    animations: { enabled: true, speed: 800 }
  };

  plotOptions: ApexPlotOptions = {
    pie: {
      startAngle: 0,
      expandOnClick: true,
      donut: { size: '52%' }
    }
  };

  stroke: ApexStroke = { width: 3, colors: ['#ffffff'] };
  dataLabels: ApexDataLabels = { enabled: false };
  legend: ApexLegend = { show: false };
  tooltip: ApexTooltip = {
    y: { formatter: (v: number) => `${v}%` }
  };

  ngOnChanges(): void {
    if (this.data) {
      this.series = [...this.data.series];
      this.labels = [...this.data.labels];
    }
  }
}
