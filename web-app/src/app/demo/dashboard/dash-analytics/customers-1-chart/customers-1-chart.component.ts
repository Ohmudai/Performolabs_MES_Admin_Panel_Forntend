// angular import
import { Component, effect, OnInit, inject } from '@angular/core';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { ThemeService } from 'src/app/theme/shared/service/customs-theme.service';

// third party import
import { NgApexchartsModule, ApexOptions } from 'ng-apexcharts';

@Component({
  selector: 'app-customers-1-chart',
  imports: [SharedModule, NgApexchartsModule],
  templateUrl: './customers-1-chart.component.html',
  styleUrl: './customers-1-chart.component.scss'
})
export class Customers1ChartComponent implements OnInit {
  private themeService = inject(ThemeService);

  chartOptions!: ApexOptions;

  constructor() {
    effect(() => {
      this.rerenderChartOnContainerResize(this.themeService.isBoxTheme());
      this.ApplyTheme(this.themeService.isDarkTheme());
    });
  }

  ngOnInit(): void {
    this.chartOptions = {
      chart: {
        height: 150,
        type: 'donut',
        background: 'transparent'
      },
      dataLabels: {
        enabled: false
      },
      plotOptions: {
        pie: {
          donut: {
            size: '75%'
          }
        }
      },
      colors: ['#4680ff', '#2ed8b6'],
      labels: ['New', 'Return'],
      series: [39, 10],
      legend: {
        show: false
      },
      tooltip: {
        theme: 'light'
      },
      grid: {
        padding: {
          top: 20,
          right: 0,
          bottom: 0,
          left: 0
        }
      },
      fill: {
        opacity: [1, 1]
      },
      stroke: {
        width: 0
      }
    };
  }

  private rerenderChartOnContainerResize(isContainer: boolean) {
    const chart = { ...this.chartOptions.chart };
    chart!.redrawOnParentResize = !isContainer;
    this.chartOptions = { ...this.chartOptions, chart } as ApexOptions;
  }

  private ApplyTheme(isDark: string) {
    const tooltip = { ...this.chartOptions.tooltip };
    tooltip.theme = isDark === 'dark' ? 'dark' : 'light';
    this.chartOptions = { ...this.chartOptions, tooltip } as ApexOptions;
  }
}
