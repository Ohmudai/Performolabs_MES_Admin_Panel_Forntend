// angular import
import { Component, OnInit, effect, inject, input } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { ThemeService } from 'src/app/theme/shared/service/customs-theme.service';

// apexChart
import {
  NgApexchartsModule,
  ApexStroke,
  ApexGrid,
  ApexChart,
  ApexDataLabels,
  ApexXAxis,
  ApexFill,
  ApexTooltip,
  ApexPlotOptions,
  ApexYAxis,
  ApexAxisChartSeries,
  ApexOptions
} from 'ng-apexcharts';

export type ChartOptions = {
  chart: ApexChart;
  fill: ApexFill;
  plotOptions: ApexPlotOptions;
  dataLabels: ApexDataLabels;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  yaxis: ApexYAxis;
  grid: ApexGrid;
  tooltip: ApexTooltip;
  series: ApexAxisChartSeries;
  colors: string[];
};

@Component({
  selector: 'app-invoice-list-chart',
  imports: [SharedModule, NgApexchartsModule],
  templateUrl: './invoice-list-chart.component.html',
  styleUrl: './invoice-list-chart.component.scss'
})
export class InvoiceListChartComponent implements OnInit {
  private themeService = inject(ThemeService);

  // public props
  chartOptions!: ApexOptions;
  seriesData = input.required<[]>();
  colors = input.required<string[]>();

  // constructor
  constructor() {
    effect(() => {
      this.ApplyTheme(this.themeService.isDarkTheme());
    });
  }

  // life cycle hook
  ngOnInit(): void {
    this.chartOptions = {
      chart: {
        type: 'area',
        height: 55,
        sparkline: {
          enabled: true
        }
      },
      series: [
        {
          data: this.seriesData()
        }
      ],
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          type: 'vertical',
          inverseColors: false,
          opacityFrom: 0.5,
          opacityTo: 0
        }
      },
      stroke: {
        curve: 'smooth',
        width: 2
      },
      grid: {
        show: false
      },
      tooltip: {
        fixed: {
          enabled: false
        },
        x: {
          show: false
        },
        marker: {
          show: false
        }
      },
      colors: this.colors()
    };
  }

  // private methods
  private ApplyTheme(isDark: string) {
    const tooltip = { ...this.chartOptions.tooltip };
    tooltip.theme = isDark === 'dark' ? 'dark' : 'light';
    this.chartOptions = { ...this.chartOptions, tooltip };
  }
}
